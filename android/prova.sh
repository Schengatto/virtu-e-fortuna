#!/bin/bash
# installa la versione di prova, gioca, chiude e riapre: controlla che parta e che i salvataggi restino
P=com.schengatto.virtuefortuna; O=out
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell settings put system accelerometer_rotation 0
adb logcat -c
adb shell am start -W -n $P/.MainActivity | tee $O/avvio.txt
sleep 45
adb exec-out screencap -p > $O/1-titolo.png
cdp(){ adb forward tcp:9222 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r') >/dev/null; node android/cdp.js "$1"; }
{
cdp '({VER,LANG,gl:rend.getContext().getParameter(rend.getContext().VERSION),w:innerWidth,h:innerHeight,dpr:devicePixelRatio,apk:window.APK,ponte:typeof VF.salva,font:document.fonts.check("16px Alegreya Sans"),sw:!!navigator.serviceWorker?.controller,ua:navigator.userAgent})'
cdp '(async()=>{$("tgo").click();await new Promise(r=>setTimeout(r,1500));return [...$("tform").classList].join()})()'
adb exec-out screencap -p > $O/2-nuova.png
cdp '(async()=>{$("tnew").click();await new Promise(r=>setTimeout(r,25000));return {PLAY,mappa:W.map,oro:S.gold,tempo:S.time}})()'
adb exec-out screencap -p > $O/3-gioco.png
adb shell input keyevent KEYCODE_BACK; sleep 4
cdp '({menu:!$("modal").classList.contains("hid")})'
adb exec-out screencap -p > $O/4-indietro.png
adb shell input keyevent KEYCODE_BACK; sleep 3
cdp '({chiuso:$("modal").classList.contains("hid"),t:S.time})'
adb shell input keyevent KEYCODE_HOME; sleep 5
adb shell am force-stop $P; sleep 2
adb shell am start -W -n $P/.MainActivity; sleep 35
cdp '({salvataggio:!!autoRec(),chiavi:Object.keys(localStorage)})'
adb exec-out screencap -p > $O/5-riaperto.png
adb shell settings put system user_rotation 1; sleep 8
cdp '(async()=>{$("tcont").click();await new Promise(r=>setTimeout(r,20000));return {PLAY,oro:S.gold,w:innerWidth,h:innerHeight}})()'
adb exec-out screencap -p > $O/6-orizzontale.png
adb shell dumpsys meminfo $P | head -40
} 2>&1 | tee $O/prova.txt
adb logcat -d | grep -iE "chromium|AndroidRuntime|$P|FATAL" | tail -150 > $O/logcat.txt
exit 0
