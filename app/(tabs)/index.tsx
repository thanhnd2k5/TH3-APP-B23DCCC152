import * as React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';


export default function HomeScreen() {
  const [text, setText] = React.useState('');

  return (
    <View style={styles.container}>
      <TextInput style={styles.textInput} value={text} placeholder="hiện text" onChangeText={(newText) => setText(newText)} />
      <Text>{text.trim() ? text : "Vui lòng nhập text ở trên"}</Text>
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
  textInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '100%',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  button: {
    width: '100%',
  },
});
