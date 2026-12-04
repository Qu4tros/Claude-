package com.lojistik.imparatorluk;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(1024, 1024);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(this), "Android");
        web.setBackgroundColor(0xFF0C1A21);
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        hideBars();
        try {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != 0)
                requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1);
        } catch (Throwable e) { }
    }

    private void hideBars() {
        web.setSystemUiVisibility(0x1000 | 0x4 | 0x2 | 0x200 | 0x400 | 0x100);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    @Override
    protected void onPause() {
        web.loadUrl("javascript:window.onAppPause&&onAppPause()");
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.loadUrl("javascript:window.onAppResume&&onAppResume()");
    }

    @Override
    public void onBackPressed() {
        if ("root".equals(web.getTitle())) super.onBackPressed();
        else web.loadUrl("javascript:onBack()");
    }
}
