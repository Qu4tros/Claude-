#!/bin/bash
# APK derleme: T değişkeni dx.jar ve apksig.jar (Maven Central) içeren klasör
set -e; cd "$(dirname "$0")"; T=${T:-tools}
X="--add-exports java.base/sun.security.x509=ALL-UNNAMED --add-exports java.base/sun.security.pkcs=ALL-UNNAMED --add-exports java.base/sun.security.util=ALL-UNNAMED"
rm -rf cls stubcls && mkdir cls stubcls
javac -nowarn -source 8 -target 8 -d stubcls $(find stubs -name '*.java')
javac -nowarn -source 8 -target 8 -cp stubcls -d cls ../app/java/com/lojistik/imparatorluk/MainActivity.java
java -cp $T/dx.jar com.android.dx.command.Main --dex --min-sdk-version=21 --output=classes.dex cls
[ -f release.p12 ] || keytool -genkeypair -keystore release.p12 -storetype PKCS12 -alias key -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Lojistik Imparatorlugu" -storepass lojistik123 -keypass lojistik123
javac -nowarn -cp $T/apksig.jar -d . Sign.java Verify.java
python3 mkapk.py unsigned.apk
rm -f ../LojistikImparatorlugu.apk
java $X -cp $T/apksig.jar:. Sign unsigned.apk ../LojistikImparatorlugu.apk lojistik123 release.p12
java $X -cp $T/apksig.jar:. Verify ../LojistikImparatorlugu.apk
