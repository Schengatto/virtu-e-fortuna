#!/bin/bash
# installa la versione di prova, gioca, chiude e riapre: controlla che parta e che i salvataggi restino
P=com.schengatto.virtuefortuna; O=out
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell settings put system accelerometer_rotation 0
adb shell wm size 720x1600; adb shell wm density 280
adb shell settings put secure immersive_mode_confirmations confirmed
adb logcat -c
adb shell am start -W -n $P/.MainActivity | tee $O/avvio.txt
sleep 45
adb exec-out screencap -p > $O/1-titolo.png
cdp(){ adb forward tcp:9222 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r') >/dev/null; timeout 50 node android/cdp.js "$1"; }
{
cdp '({VER,LANG,gl:rend.getContext().getParameter(rend.getContext().VERSION),w:innerWidth,h:innerHeight,dpr:devicePixelRatio,apk:window.APK,ponte:typeof VF.salva,font:document.fonts.check("16px Alegreya Sans"),sw:!!navigator.serviceWorker?.controller,ua:navigator.userAgent})'
cdp '(async()=>{$("tgo").click();await new Promise(r=>setTimeout(r,1500));return [...$("tform").classList].join()})()'
adb exec-out screencap -p > $O/2-nuova.png
cdp '(async()=>{$("tnew").click();await new Promise(r=>setTimeout(r,25000));window.TUT=Tut.i;Tut.fine();return {tutorial:TUT,PLAY,mappa:W.map,oro:S.gold,tempo:S.time}})()'
adb exec-out screencap -p > $O/3-gioco.png
chi(){ adb shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity" | tr -d '\r'; }
tocca(){ timeout 30 adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb exec-out cat /sdcard/u.xml | python3 -c "
import re,sys
m=re.search(r'text=\"(?i:$1)\"[^>]*bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"',sys.stdin.read())
print((int(m[1])+int(m[3]))//2,(int(m[2])+int(m[4]))//2) if m else print('')" > /tmp/xy; [ -s /tmp/xy ] && read x y < /tmp/xy && [ -n "$x" ] && adb shell input tap $x $y && echo "toccato $1"; }
echo "-- indietro: chiude la scheda della nave, poi apre il menu, poi lo chiude"
for i in 1 2 3; do adb shell input keyevent KEYCODE_BACK; sleep 3; cdp '({scheda:!!(UI.panel||UI.ship),menu:!$("modal").classList.contains("hid")})'; [ $i = 2 ] && adb exec-out screencap -p > $O/4-indietro.png; done
echo "-- esporta"; cdp '(async()=>{saveGame();UI.saves();svAct("exp","now");return 1})()'; sleep 6; chi; adb exec-out screencap -p > $O/7-esporta.png; tocca SAVE; sleep 5; chi
cdp '({nota:UI.svNote})'; adb shell 'ls -la /sdcard/Download /sdcard/Documents 2>/dev/null'
echo "-- importa"; cdp '(async()=>{$("impf").click();return 1})()'; sleep 6; chi; tocca '[^"]*Fortuna[^"]*json'; sleep 5; chi; cdp '({nota:UI.svNote,chiavi:Object.keys(localStorage)})'
cdp '(async()=>{UI.closeM();return 1})()'
adb shell input keyevent KEYCODE_HOME; sleep 5
adb shell am force-stop $P; sleep 2
adb shell am start -W -n $P/.MainActivity; sleep 35
cdp '({salvataggio:!!autoRec(),chiavi:Object.keys(localStorage)})'
adb exec-out screencap -p > $O/5-riaperto.png
adb shell settings put system user_rotation 1; sleep 8
cdp '(async()=>{$("tcont").click();await new Promise(r=>setTimeout(r,20000));return {PLAY,oro:S.gold,w:innerWidth,h:innerHeight}})()'
adb exec-out screencap -p > $O/6-orizzontale.png
adb shell settings put system user_rotation 0; sleep 4
echo "-- dal titolo Indietro lascia l'app"; cdp '(async()=>{UI.closeM();saveGame();showTitle();return PLAY})()'; sleep 6; adb shell input keyevent KEYCODE_BACK; sleep 3; chi
adb shell dumpsys meminfo $P | grep -E "TOTAL PSS|TOTAL "

} > $O/prova.txt 2>&1; cat $O/prova.txt
adb logcat -d | grep -iE "chromium|AndroidRuntime|$P|FATAL" | tail -150 > $O/logcat.txt
exit 0
