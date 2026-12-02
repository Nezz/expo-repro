import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Link href="/second" style={styles.button}>
        Push
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  button: { padding: 16, fontSize: 20, backgroundColor: '#ddd' },
});
