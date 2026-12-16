import { useVideoPlayer, VideoView } from 'expo-video';
import { useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const SOURCE = 'https://devstreaming-cdn.apple.com/videos/streaming/examples/bipbop_4x3/bipbop_4x3_variant.m3u8';

export default function App() {
  const ref = useRef<VideoView>(null);
  const [enters, setEnters] = useState(0);
  const [exits, setExits] = useState(0);
  const player = useVideoPlayer(SOURCE, (p) => {
    p.muted = true;
    p.play();
  });

  return (
    <View style={styles.screen}>
      <VideoView
        ref={ref}
        player={player}
        style={styles.video}
        fullscreenOptions={{ enable: true, orientation: 'landscape' }}
        onFullscreenEnter={() => {
          setEnters((n) => n + 1);
          setTimeout(() => void ref.current?.exitFullscreen(), 3000);
        }}
        onFullscreenExit={() => setExits((n) => n + 1)}
      />
      <Button title="Enter fullscreen" onPress={() => void ref.current?.enterFullscreen()} />
      <Text testID="counts">{`enters ${enters} exits ${exits}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  video: { width: 320, height: 180 },
});
