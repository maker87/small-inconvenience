# Runs on the virtual phone: install, start with no internet, play a little, take pictures.
set -eux
P=com.smallinconvenience.app
adb install -r test.apk
adb shell cmd connectivity airplane-mode enable || true
adb shell settings put secure immersive_mode_confirmations confirmed
adb logcat -c
adb shell am start -W -n $P/.GameActivity
sleep 18; adb exec-out screencap -p > shots/1.png
S=$(adb shell wm size | grep -o '[0-9]*x[0-9]*' | tail -1); W=${S%x*}; H=${S#*x}
adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1 || true; adb pull /sdcard/u.xml shots/u.xml || true
B=$(python3 -c "
import re;s=open('shots/u.xml').read();m=re.search(r'(?:text|content-desc)=\"Find a home\"[^>]*bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"',s);print((int(m[1])+int(m[3]))//2,(int(m[2])+int(m[4]))//2) if m else print($W//5,$H*7//10)")
adb shell input tap $B; sleep 15; adb exec-out screencap -p > shots/2.png
adb shell input keyevent BACK; sleep 3; adb shell am start -W -n $P/.GameActivity; sleep 6; adb exec-out screencap -p > shots/3.png
adb shell input swipe 250 1950 250 1700 3000; sleep 1; adb exec-out screencap -p > shots/4.png
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; sleep 6; adb exec-out screencap -p > shots/5.png
adb shell settings put system user_rotation 0; sleep 2; adb shell am force-stop $P; adb shell am start -W -n $P/.GameActivity; sleep 15; adb exec-out screencap -p > shots/6.png
adb logcat -d | grep -E "chromium|AndroidRuntime|$P" | tail -120 > shots/log.txt || true
adb shell pidof $P
! grep -E "FATAL EXCEPTION|Uncaught" shots/log.txt
