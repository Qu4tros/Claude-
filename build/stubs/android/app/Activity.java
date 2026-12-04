package android.app; import android.os.Bundle; import android.view.*;
public class Activity extends android.content.Context { protected void onCreate(Bundle b){} protected void onPause(){} protected void onResume(){} public void onBackPressed(){} public void onWindowFocusChanged(boolean f){}
 public final boolean requestWindowFeature(int f){return true;} public Window getWindow(){return null;} public void setContentView(View v){} public final void requestPermissions(String[] p,int c){} }
