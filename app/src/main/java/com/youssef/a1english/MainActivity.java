package com.youssef.a1english;

import android.app.Activity;
import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.HashMap;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {
    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        boolean dark = (getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        getWindow().setStatusBarColor(Color.parseColor(dark ? "#191817" : "#FAF8F4"));
        getWindow().setNavigationBarColor(Color.parseColor(dark ? "#211F1E" : "#FFFEFB"));
        if (!dark) {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                            | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);

        tts = new TextToSpeech(this, this);
        web.loadUrl("file:///android_asset/www/index.html");
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) return;
        int r = tts.setLanguage(Locale.US);
        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
            tts.setLanguage(Locale.ENGLISH);
        }
        // Pick the best available English voice: highest quality, prefer
        // offline (not network) so it works without internet.
        try {
            Set<Voice> voices = tts.getVoices();
            Voice best = null;
            if (voices != null) {
                for (Voice v : voices) {
                    if (v.getLocale() == null || !"en".equals(v.getLocale().getLanguage())) continue;
                    if (best == null
                            || v.getQuality() > best.getQuality()
                            || (v.getQuality() == best.getQuality() && best.isNetworkConnectionRequired() && !v.isNetworkConnectionRequired())) {
                        best = v;
                    }
                }
            }
            if (best != null) tts.setVoice(best);
        } catch (Exception ignored) { }
        tts.setPitch(1.0f);
        tts.setSpeechRate(0.82f);
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { callJs("window.onTtsDone&&window.onTtsDone('" + id + "')"); }
            @Override public void onError(String id) { callJs("window.onTtsDone&&window.onTtsDone('" + id + "')"); }
            @Override
            public void onRangeStart(String id, int start, int end, int frame) {
                // API 26+: word-range events for karaoke highlighting.
                callJs("window.onTtsRange&&window.onTtsRange('" + id + "'," + start + "," + end + ")");
            }
        });
        ttsReady = true;
    }

    private void callJs(final String js) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(js, null); });
    }

    public class Bridge {
        @JavascriptInterface
        public void speak(final String text, final String id, final float rate) {
            runOnUiThread(() -> {
                if (tts == null) { callJs("window.onTtsDone&&window.onTtsDone('" + id + "')"); return; }
                tts.setSpeechRate(Math.max(0.4f, Math.min(1.4f, rate)));
                HashMap<String, String> params = new HashMap<>();
                params.put(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, id);
                int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params);
                if (res == TextToSpeech.ERROR) {
                    callJs("window.onTtsDone&&window.onTtsDone('" + id + "')");
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(() -> { if (tts != null) tts.stop(); });
        }

        @JavascriptInterface
        public boolean isReady() { return ttsReady; }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.appBack&&window.appBack())?1:0", value -> {
            if (!"1".equals(value)) finish();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
