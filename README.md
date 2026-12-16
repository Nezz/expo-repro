# expo-video (iOS): blank screen on enterFullscreen() after exitFullscreen()

A blank `create-expo-app` (expo 58.1.4, expo-video 58.0.14) with one `VideoView` that calls `exitFullscreen()` 3 s after `onFullscreenEnter`, and a counter of `onFullscreenEnter` / `onFullscreenExit`.

1. `bun install`, then `npx expo run:ios`.
2. Tap **Enter fullscreen**. After 3 s the app calls `exitFullscreen()`: the player closes, but the counter reads `enters 1 exits 0` (`onFullscreenExit` never fires).
3. Tap **Enter fullscreen** again.

Expected: `enters 1 exits 1` after step 2, and the video fullscreen again in step 3.

Actual: step 3 shows a blank black screen with no player, and `onFullscreenEnter` doesn't fire.

`.maestro/repro.yaml` runs the steps. Same result with expo 59.0.3 and expo-video 59.0.1.
