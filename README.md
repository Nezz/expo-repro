# ExperimentalStack: popping a screen on Android animates an empty screen

On Android, popping a screen of expo-router's `ExperimentalStack` (react-native-screens Stack v5) removes the screen's
content at the start of the pop. The exit animation then plays on an empty screen, so a blank panel leaves in place of
the screen. It happens with `router.back()` and with the Android back button.

## Versions

- expo 58.1.0, expo-router 58.0.33
- react-native 0.88.1 (New Architecture), react 19.3.0
- react-native-screens 5.0.0-beta.2 (npm tag `next`)
- Android 16 emulator (Pixel 7, API 36), release build

## Steps

1. `npm ci && npx expo prebuild -p android && cd android && ./gradlew assembleRelease`, then install the APK.
2. Tap **Push**. The second screen (red, with text and a button) slides in.
3. Tap **router.back()**, or press the Android back button.

To see it clearly, slow the animations down: `adb shell settings put global animator_duration_scale 10`
(`ExperimentalStack` has no `animation` option, so the screen uses Stack v5's default transition).
`./record.sh <adb-serial> <button|back> <out.mp4> [seconds] [wait]` records one push and pop.

## Expected

The red screen, with its text and button, animates out while the first screen comes in.

## Actual

The red screen's content is gone from the first frame of the pop. An empty grey screen animates out instead.

## Cause

`ExperimentalStackView` pops by dropping the route from the navigation state, so the route's `Stack.Screen` unmounts
while it is still `activityMode="attached"`. Stack v5 expects a JS pop to set `activityMode="detached"` and to remove
the screen in `onDismiss`. For an attached screen that unmounts, `StackHost.addPopOperationIfNeeded` still schedules a
pop ("This shouldn't happen in typical scenarios but it can happen with fast-refresh"), and it animates a screen whose
children are already gone. The Android back button takes the same path, because expo-router handles it in JS
(`BackHandler` → `goBack()`).

`fix/detach-on-pop.patch` keeps a popped route rendered with `activityMode="detached"` until `onDismiss`. With it
applied (`patch -p1 -d node_modules/expo-router < fix/detach-on-pop.patch`, then rebuild), both `router.back()` and the
Android back button animate the red screen out with its content.
