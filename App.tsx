import { useEffect, useState } from 'react';
import { Button, View } from 'react-native';
import Svg, { Path, Text } from 'react-native-svg';

export default function App() {
  const [count, setCount] = useState(0);
  const [isText, setIsText] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCount((n) => n + 1), 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Svg key={count} width={48} height={48}>
        {isText ? <Text y={24}>3</Text> : <Path d="M0 24H48" stroke="black" />}
      </Svg>
      <Button title={isText ? 'Draw a line' : 'Draw text'} onPress={() => setIsText(!isText)} />
    </View>
  );
}
