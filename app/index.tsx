import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Modal, Text, View } from 'react-native';

export default function Index() {
  const [isModalVisible, setModalVisible] = useState(false);
  const [taps, setTaps] = useState(0);
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Text>Taps: {taps}</Text>
      <Button title="Tap me" onPress={() => setTaps(taps + 1)} />
      <Button title="Open modal" onPress={() => setModalVisible(true)} />
      <Modal visible={isModalVisible} transparent>
        <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 100 }}>
          <Button title="Open full-screen page" onPress={() => router.push('/linked')} />
          <Button title="Close modal" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}
