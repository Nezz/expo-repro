# Stack v5 (Android): popping by unmounting the screen leaves an empty exit

`App.tsx` renders react-native-screens' own Stack v5 (`Stack.Host` / `Stack.Screen`), with no navigation library.
Screen 2 is a red screen with large text and a navy block. It has two JS pop buttons:

- **Pop (activityMode detached)** sets `activityMode="detached"`, then removes the screen in `onDismiss`. The
  content animates out.
- **Pop (unmount the screen)** removes the attached `Stack.Screen` from `Stack.Host`'s children. This is what
  expo-router's `ExperimentalStack` does when it pops a route. The screen's content is gone from the first frame
  of the exit:
  - With the 1 s `slideFromRight`, an empty panel slides out.
  - With the default animation, Screen 1 shows at once, with an empty strip at the edge for a frame.

The Android back button (`onNativeDismiss`) animates the content out. The legacy v4 control (`ScreenStack` /
`ScreenStackItem`) pops by unmounting too, and it animates the content out.

## Steps

1. `npm ci && npx expo prebuild -p android && cd android && ./gradlew assembleRelease`, then install
   `app/build/outputs/apk/release/app-release.apk`. Window, transition and animator scales are at 1.
2. On Screen 1, pick a variant:
   - **v5 default**: `Stack.Screen` with no `animation`.
   - **v5 slide 1 s**: `animation={{ type: 'preset', name: 'slideFromRight', duration: 1000 }}` on Screen 2.
   - **v4**: `ScreenStack` / `ScreenStackItem`, with the default animation.
3. Tap **Push screen 2**. The push animates the content in for every variant.
4. Pop with either button, or with the Android back button.

## Versions

expo 58.0.23, react-native 0.88.1 (New Architecture), react-native-screens 5.0.0-beta.2, React 19.3. Checked on
an Android 16 (API 36) emulator and a Samsung SM-A176B (Android 16, One UI 8.5), with release builds.

_Written by AI_
