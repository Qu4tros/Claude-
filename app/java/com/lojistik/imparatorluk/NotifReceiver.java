package com.lojistik.imparatorluk;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class NotifReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService("notification");
            Notification.Builder b;
            if (Build.VERSION.SDK_INT >= 26) {
                nm.createNotificationChannel(new NotificationChannel("main", "Lojistik", 3));
                b = new Notification.Builder(c, "main");
            } else {
                b = new Notification.Builder(c);
            }
            PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), 0x04000000);
            b.setSmallIcon(0x7f010001).setContentTitle(in.getStringExtra("t")).setContentText(in.getStringExtra("x"))
             .setAutoCancel(true).setContentIntent(open);
            nm.notify(in.getIntExtra("id", 1), b.build());
        } catch (Throwable e) { }
    }
}
