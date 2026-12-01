import { useEffect, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenStack, ScreenStackItem, Stack } from 'react-native-screens';

type Variant = 'v5 default' | 'v5 slide 1 s' | 'v4';
type SecondState = 'attached' | 'detached' | null;

const variants: Variant[] = ['v5 default', 'v5 slide 1 s', 'v4'];

export default function App() {
  const [variant, setVariant] = useState<Variant>('v5 slide 1 s');
  const [second, setSecond] = useState<SecondState>(null);
  const remove = () => setSecond(null);

  // The v4 ScreenStack leaves the hardware back to JS, as react-navigation does.
  useEffect(() => {
    if (variant !== 'v4' || !second) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setSecond(null);
      return true;
    });
    return () => sub.remove();
  }, [variant, second]);

  const home = <Home variant={variant} onVariant={setVariant} onPush={() => setSecond('attached')} />;

  if (variant === 'v4') {
    return (
      <ScreenStack style={styles.fill}>
        <ScreenStackItem screenId="home" activityState={2} headerConfig={{ hidden: true }} style={StyleSheet.absoluteFill}>
          {home}
        </ScreenStackItem>
        {second && (
          <ScreenStackItem
            screenId="second"
            activityState={2}
            headerConfig={{ hidden: true }}
            onDismissed={remove}
            style={StyleSheet.absoluteFill}
          >
            <Second onPop={remove} />
          </ScreenStackItem>
        )}
      </ScreenStack>
    );
  }

  return (
    <Stack.Host>
      <Stack.Screen screenKey="home" activityMode="attached">
        {home}
      </Stack.Screen>
      {second && (
        <Stack.Screen
          screenKey="second"
          activityMode={second}
          animation={variant === 'v5 slide 1 s' ? { type: 'preset', name: 'slideFromRight', duration: 1000 } : undefined}
          onDismiss={remove}
          onNativeDismiss={remove}
        >
          <Second onPop={() => setSecond('detached')} onUnmount={remove} />
        </Stack.Screen>
      )}
    </Stack.Host>
  );
}

function Home({ variant, onVariant, onPush }: { variant: Variant; onVariant: (v: Variant) => void; onPush: () => void }) {
  return (
    <View style={[styles.fill, styles.home]}>
      <Text style={styles.homeTitle}>Screen 1</Text>
      <View style={styles.row}>
        {variants.map((v) => (
          <Pressable key={v} style={[styles.chip, v === variant && styles.chipOn]} onPress={() => onVariant(v)}>
            <Text style={styles.chipLabel}>{v}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.button} onPress={onPush}>
        <Text style={styles.label}>Push screen 2</Text>
      </Pressable>
    </View>
  );
}

function Second({ onPop, onUnmount }: { onPop: () => void; onUnmount?: () => void }) {
  return (
    <View style={[styles.fill, styles.second]}>
      <Text style={styles.secondTitle}>SCREEN 2</Text>
      <View style={styles.block} />
      <Pressable style={styles.button} onPress={onPop}>
        <Text style={styles.label}>{onUnmount ? 'Pop (activityMode detached)' : 'Pop'}</Text>
      </Pressable>
      {onUnmount && (
        <Pressable style={styles.button} onPress={onUnmount}>
          <Text style={styles.label}>Pop (unmount the screen)</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  home: { backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', gap: 32 },
  homeTitle: { fontSize: 40 },
  row: { flexDirection: 'row', gap: 8 },
  chip: { padding: 12, borderRadius: 8, backgroundColor: '#eee' },
  chipOn: { backgroundColor: '#9cf' },
  chipLabel: { fontSize: 16 },
  second: { backgroundColor: 'tomato', alignItems: 'center', justifyContent: 'center', gap: 24 },
  secondTitle: { fontSize: 64, fontWeight: 'bold', color: 'white' },
  block: { width: 240, height: 240, backgroundColor: 'navy' },
  button: { padding: 16, backgroundColor: 'white', borderRadius: 8 },
  label: { fontSize: 20 },
});
