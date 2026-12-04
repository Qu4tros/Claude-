package com.lojistik.imparatorluk;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.webkit.JavascriptInterface;

public class Bridge {
    private final Context ctx;

    public Bridge(Context c) { ctx = c; }

    private PendingIntent pi(int id, String t, String x) {
        Intent i = new Intent(ctx, NotifReceiver.class);
        i.putExtra("t", t);
        i.putExtra("x", x);
        i.putExtra("id", id);
        return PendingIntent.getBroadcast(ctx, id, i, 0x04000000 | 0x08000000);
    }

    @JavascriptInterface
    public void schedule(int sec, String t, String x, int id) {
        try {
            AlarmManager am = (AlarmManager) ctx.getSystemService("alarm");
            am.set(0, System.currentTimeMillis() + sec * 1000L, pi(id, t, x));
        } catch (Throwable e) { }
    }

    @JavascriptInterface
    public void share(String text) {
        try {
            Intent i = new Intent("android.intent.action.SEND");
            i.setType("text/plain");
            i.putExtra("android.intent.extra.TEXT", text);
            Intent ch = Intent.createChooser(i, "Paylaş");
            ch.addFlags(0x10000000);
            ctx.startActivity(ch);
        } catch (Throwable e) { }
    }

    @JavascriptInterface
    public void cancelAll() {
        try {
            AlarmManager am = (AlarmManager) ctx.getSystemService("alarm");
            for (int id = 1; id <= 2; id++) am.cancel(pi(id, "", ""));
        } catch (Throwable e) { }
    }
}
