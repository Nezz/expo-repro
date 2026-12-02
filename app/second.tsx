import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Second() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Second screen</Text>
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.label}>router.back()</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24, backgroundColor: 'tomato' },
  text: { fontSize: 32, color: 'white' },
  button: { padding: 16, backgroundColor: 'white' },
  label: { fontSize: 20 },
});
