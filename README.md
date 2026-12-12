# A1 English Stories 📚

An A1 English course for Android, made for Youssef. Reading, listening and writing in one calm app.

## What is inside

- **Grammar** — one screen per rule: the explanation in Egyptian Arabic, when to use it, the form, translated examples you can tap to hear, and the common mistakes.
- **Word bank** — words organised by topic and by level, with the Arabic meaning and one translated example sentence per word. Tap a word to hear it; mark it when it stays in your head.
- **Stories** — a reader with the level shown, sentence-by-sentence play with the word highlighting in sync, key words, and a comprehension question.
- **Writing** — three exercise types built from the same sentences as the rest of the app:
  - **Dictation**: the sentence is read aloud, he types it.
  - **Translate**: an Arabic sentence, he writes the English.
  - **Word order**: scrambled words he puts back into a sentence.

  Every answer is compared word by word. A wrong answer shows the correct sentence, then exactly which words were missing, which were extra, and which were spelled wrong. Mistakes are kept on the phone and come back more often than sentences he already knows.
- Progress for each section is stored on the device (grammar rules learned, words known, stories finished, writing practice).

## The content files

The app has no content in its code. Everything lives in three plain data files:

```
app/src/main/assets/www/data/grammar.js   → window.A1_GRAMMAR = { rules: [...] }
app/src/main/assets/www/data/words.js     → window.A1_WORDS   = { topics: [...] }
app/src/main/assets/www/data/stories.js   → window.A1_STORIES = { stories: [...] }
```

Each file is one assignment whose value is plain JSON, so content can be written by a script. Add an object to the array and it appears in the app; no code change, no rebuild of anything else.

The header of each file documents every field. In short:

| File | Item | Required fields |
| --- | --- | --- |
| `grammar.js` | rule | `id`, `title`, `titleAr`, `level`, `explanationAr`, `whenAr`, `form[]`, `examples[]`, `mistakes[]` |
| `words.js` | topic → word | topic: `id`, `title`, `titleAr`, `level`, `words[]`; word: `en`, `ar`, `level`, `example{en,ar}` |
| `stories.js` | story | `id`, `number`, `level`, `title`, `titleAr`, `sentences[{en,ar}]`, `keyWords[]`, `question` |

`python3 tools/check_data.py` checks all three files (valid JSON, required fields, answer indexes, `grammarIds` pointing at real rules). The build runs it, so a content mistake fails the build instead of shipping a broken app.

The current content is a **sample**: three grammar rules, four word topics (twenty words) and two stories, marked `"sample": true` and labelled "sample" in the app. Replacing them with the full A1 set needs no app change.

## Voice

Reading, examples, words and dictation all use the phone's English text-to-speech through a small Android bridge, with word-range highlighting while a story plays. Nothing is downloaded and the app works offline.

If there is no sound, install English voice data: **Settings → General management / Accessibility → Text-to-speech → install English (US) voice data**, then reopen the app.

## Install on your Android phone

1. Download **A1-English-Stories.apk** (GitHub Release `latest-apk`).
2. Tap the downloaded file to install.
3. If Android asks, allow installing from your browser / files app, then tap **Install**.

<div dir="rtl" align="right">

## التثبيت على موبايلك الأندرويد

١. حمّل ملف **A1-English-Stories.apk** من الـ Release.
٢. دوس على الملف بعد ما يتحمّل عشان تثبّته.
٣. لو أندرويد طلب إذن، وافق على التثبيت من المتصفح أو تطبيق الملفات، وبعدين دوس **تثبيت**.

التطبيق بيستخدم صوت الإنجليزية الموجود في موبايلك. لو مفيش صوت، نزّل بيانات الصوت الإنجليزي من إعدادات الموبايل: **الإعدادات ← إمكانية الوصول / الإدارة العامة ← تحويل النص إلى كلام ← تثبيت صوت English (US)**.

</div>

## Build it yourself

Needs JDK 17 and Android SDK (`platforms;android-34`, `build-tools;34.0.0`). No Gradle:

```bash
./build.sh
# → dist/A1-English-Stories.apk (signed, installable)
```

Pushing to `main` also builds the APK in GitHub Actions and publishes it to the `latest-apk` release:

```
https://github.com/<owner>/<repo>/releases/download/latest-apk/A1-English-Stories.apk
```

## Code layout

```
app/src/main/assets/www/index.html   shell, app bar, player, bottom navigation
app/src/main/assets/www/app.js       home, grammar, words, stories screens
app/src/main/assets/www/writing.js   dictation, translation, word order, mistake memory
app/src/main/assets/www/style.css    the calm interface (one accent colour, warm paper)
app/src/main/assets/www/data/*.js    the three content files
app/src/main/java/.../MainActivity   WebView host + TextToSpeech bridge
tools/check_data.py                  content validation, run by the build
```
