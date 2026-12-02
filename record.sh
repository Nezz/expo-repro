#!/bin/sh
# ./record.sh <adb-serial> <button|back> <out.mp4> [seconds] [wait]: push the second screen, wait (2 s by default), pop it with router.back() or Android back, record it all (6 s by default).
set -eu
serial=$1 pop=$2 out=$3 seconds=${4:-6} wait=${5:-2}
adb -s "$serial" shell am force-stop com.example.blankpop
adb -s "$serial" shell am start -W -n com.example.blankpop/.MainActivity >/dev/null
adb -s "$serial" shell sleep 2
adb -s "$serial" shell screenrecord --time-limit "$seconds" /sdcard/repro.mp4 &
rec=$!
adb -s "$serial" shell sleep 1
adb -s "$serial" shell input tap 540 1350
adb -s "$serial" shell sleep "$wait"
if [ "$pop" = button ]; then
  adb -s "$serial" shell input tap 540 1440
else
  adb -s "$serial" shell input keyevent KEYCODE_BACK
fi
wait "$rec"
adb -s "$serial" pull /sdcard/repro.mp4 "$out" >/dev/null
