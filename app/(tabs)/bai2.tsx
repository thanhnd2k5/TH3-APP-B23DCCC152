import { Button } from '@react-navigation/elements';
import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function TabTwoScreen() {
  const [add, setAdd] = React.useState(0);

  const onPress = () => { setAdd(add + 1); };

  return (
    <View style={styles.container}>
      <Button style={styles.button} onPress={onPress}> Press me </Button>
      <Text>Bạn đã nhấn {add} lần</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  button: {
    marginBottom: 12,
  },
});