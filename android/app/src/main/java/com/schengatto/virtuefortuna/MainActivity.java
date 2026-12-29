package com.schengatto.virtuefortuna;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.Map;

/** Il gioco gira in una WebView e viene letto dagli asset dell'app: nessuna connessione, nessun permesso. */
public class MainActivity extends Activity {
    // dominio riservato da Google ai contenuti locali: dà al gioco un'origine sicura e salvataggi stabili
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final int APRI = 1, SALVA = 2;

    private FrameLayout root;
    private WebView web;
    private ValueCallback<Uri[]> scelta;
    private String daSalvare;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        WindowManager.LayoutParams lp = getWindow().getAttributes();
        if (Build.VERSION.SDK_INT >= 28) {
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#1D1209"));
        // il gioco non finisce sotto la fotocamera, né sotto la tastiera quando si scrive
        root.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets c = in.getInsets(WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(c.left, c.top, c.right, c.bottom);
            } else if (Build.VERSION.SDK_INT >= 28 && in.getDisplayCutout() != null) {
                v.setPadding(in.getDisplayCutout().getSafeInsetLeft(), in.getDisplayCutout().getSafeInsetTop(),
                        in.getDisplayCutout().getSafeInsetRight(), in.getDisplayCutout().getSafeInsetBottom());
            }
            return in;
        });
        setContentView(root);
        creaWeb();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::indietro);
        }
        schermoIntero();
    }

    private void creaWeb() {
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#1D1209"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setLongClickable(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Ponte(), "VF");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new Finestre());
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(HOME);
    }

    @SuppressWarnings("deprecation")
    private void schermoIntero() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) schermoIntero();
    }

    /** Indietro: prima chiude pannelli e finestre del gioco, dal titolo mette l'app in secondo piano. */
    private void indietro() {
        web.evaluateJavascript("window.appBack?appBack():0", r -> {
            if ("0".equals(r) || "null".equals(r)) moveTaskToBack(true);
        });
    }

    /** Solo fino ad Android 12: dal 13 in poi c'è il callback registrato in onCreate. */
    @Override
    @SuppressLint("GestureBackNavigation")
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        indietro();
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.appPausa&&appPausa(1)", r -> { });
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.appPausa&&appPausa(0)", r -> { });
        schermoIntero();
    }

    @Override
    protected void onDestroy() {
        root.removeAllViews();
        web.destroy();
        super.onDestroy();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        Uri uri = res == RESULT_OK && data != null ? data.getData() : null;
        if (req == APRI) {
            if (scelta != null) scelta.onReceiveValue(uri == null ? null : new Uri[]{uri});
            scelta = null;
        } else if (req == SALVA) {
            boolean ok = false;
            if (uri != null && daSalvare != null) {
                try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) {
                    if (o != null) {
                        o.write(daSalvare.getBytes(StandardCharsets.UTF_8));
                        ok = true;
                    }
                } catch (IOException | SecurityException ignored) {
                    ok = false;
                }
            }
            daSalvare = null;
            web.evaluateJavascript("window.appSalvato&&appSalvato(" + (ok ? 1 : 0) + ")", null);
        }
    }

    /** Funzioni che il gioco chiede all'app. */
    private class Ponte {
        @JavascriptInterface
        public void salva(String nome, String testo) {
            runOnUiThread(() -> {
                daSalvare = testo;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE, nome);
                try {
                    startActivityForResult(i, SALVA);
                } catch (ActivityNotFoundException e) {
                    daSalvare = null;
                    web.evaluateJavascript("window.appSalvato&&appSalvato(0)", null);
                }
            });
        }
    }

    private class Finestre extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (scelta != null) scelta.onReceiveValue(null);
            scelta = cb;
            Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                    .putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/plain", "application/octet-stream"});
            try {
                startActivityForResult(i, APRI);
            } catch (ActivityNotFoundException e) {
                scelta = null;
                return false;
            }
            return true;
        }
    }

    private class Cliente extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return vuota(403);
            String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
            if (p.contains("..")) return vuota(404);
            try {
                return new WebResourceResponse(tipo(p), "UTF-8", getAssets().open("www" + p, AssetManager.ACCESS_STREAMING));
            } catch (IOException e) {
                return vuota(404);
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            if ("mailto".equals(u.getScheme())) {
                try {
                    startActivity(new Intent(Intent.ACTION_SENDTO, u));
                } catch (ActivityNotFoundException ignored) {
                    return true;
                }
                return true;
            }
            if (r.hasGesture() && ("https".equals(u.getScheme()) || "http".equals(u.getScheme()))) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (ActivityNotFoundException ignored) {
                    return true;
                }
            }
            return true;
        }

        /** Se il sistema chiude il motore grafico per mancanza di memoria si riparte dal titolo: la partita è salvata. */
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            root.removeAllViews();
            v.destroy();
            creaWeb();
            return true;
        }
    }

    private static WebResourceResponse vuota(int code) {
        Map<String, String> h = Collections.emptyMap();
        return new WebResourceResponse("text/plain", "UTF-8", code, code == 404 ? "Not Found" : "Forbidden", h, new ByteArrayInputStream(new byte[0]));
    }

    private static String tipo(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }
}
