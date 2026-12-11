#!/usr/bin/env bash
# Build a signed, installable APK without Gradle.
# Needs: JDK 17 (JAVA_HOME or java on PATH) and Android SDK with
# platforms;android-34 and build-tools;34.0.0 (ANDROID_HOME or ANDROID_SDK_ROOT).
# Local defaults point at ~/workspace/tools/{jdk,android-sdk} if present.
set -euo pipefail
cd "$(dirname "$0")"

if [ -z "${JAVA_HOME:-}" ] && [ -x "$HOME/workspace/tools/jdk/bin/java" ]; then
  JAVA_HOME="$HOME/workspace/tools/jdk"
fi
if [ -z "${ANDROID_HOME:-}" ]; then
  ANDROID_HOME="${ANDROID_SDK_ROOT:-$HOME/workspace/tools/android-sdk}"
fi
if [ -n "${JAVA_HOME:-}" ]; then export PATH="$JAVA_HOME/bin:$PATH"; fi
JAVA="${JAVA_HOME:+$JAVA_HOME/bin/}java"
JAVAC="${JAVA_HOME:+$JAVA_HOME/bin/}javac"
KEYTOOL="${JAVA_HOME:+$JAVA_HOME/bin/}keytool"
BT="$(ls -d "$ANDROID_HOME"/build-tools/* 2>/dev/null | sort -V | tail -1)"
ANDROID_JAR="$ANDROID_HOME/platforms/android-34/android.jar"
[ -n "$BT" ] && [ -f "$ANDROID_JAR" ] || { echo "Android SDK platform 34 / build-tools not found under $ANDROID_HOME"; exit 1; }
echo "Java: $($JAVA -version 2>&1 | head -1)"
echo "Build tools: $BT"

# Regenerate course data (validates exactly 100 stories)
python3 tools/generate_content.py

rm -rf build && mkdir -p build/compiled build/classes build/apk
"$BT/aapt2" compile --dir app/src/main/res -o build/compiled/res.zip
"$BT/aapt2" link -o build/apk/app-unsigned.apk \
  -I "$ANDROID_JAR" \
  --manifest app/src/main/AndroidManifest.xml \
  -A app/src/main/assets \
  --min-sdk-version 26 --target-sdk-version 34 \
  build/compiled/res.zip
"$JAVAC" -source 17 -target 17 -cp "$ANDROID_JAR" -d build/classes \
  app/src/main/java/com/youssef/a1english/MainActivity.java
"$BT/d8" --lib "$ANDROID_JAR" --min-api 26 --output build/apk \
  $(find build/classes -name '*.class')
(cd build/apk && zip -q app-unsigned.apk classes.dex)
"$BT/zipalign" -f 4 build/apk/app-unsigned.apk build/apk/app-aligned.apk

# Debug signing key (generated locally / in CI, never committed)
KEYSTORE="${KEYSTORE:-build/debug.keystore}"
if [ ! -f "$KEYSTORE" ]; then
  "$KEYTOOL" -genkeypair -keystore "$KEYSTORE" -storepass android -keypass android \
    -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
fi
mkdir -p dist
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass pass:android --key-pass pass:android \
  --out dist/A1-English-Stories.apk build/apk/app-aligned.apk
"$BT/apksigner" verify --verbose dist/A1-English-Stories.apk | head -5
"$BT/aapt2" dump badging dist/A1-English-Stories.apk | head -6
ls -lh dist/A1-English-Stories.apk
echo "APK ready: dist/A1-English-Stories.apk"
