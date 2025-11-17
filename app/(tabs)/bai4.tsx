import React from 'react';
import {
    Button,
    FlatList,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function TodoScreen() {
  const [text, setText] = React.useState('');
  const [todos, setTodos] = React.useState([]); // { id: string, title: string }
  const [error, setError] = React.useState('');

  const addTodo = () => {
    const title = text.trim();
    if (!title) {
      setError('Vui lòng nhập tên công việc.');
      return;
    }

    // Tạo id đơn giản bằng timestamp + random
    const id = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    setTodos(prev => [{ id, title }, ...prev]);
    setText('');
    setError('');
    Keyboard.dismiss();
  };

  const removeTodo = (id: string) => {
    setTodos(prev => prev.filter(item => item.id !== id));
  };

  const renderItem = ({ item }: { item: { id: string; title: string } }) => (
    <TouchableOpacity
      onPress={() => removeTodo(item.id)}
      style={styles.item}
    >
      <Text style={styles.itemText}>{item.title}</Text>
      <Text style={styles.itemHint}>Nhấn để xoá</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App To-Do</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc..."
          value={text}
          onChangeText={(t) => {
            setText(t);
            if (error) setError('');
          }}
          returnKeyType="done"
          onSubmitEditing={addTodo}
        />
        <View style={styles.addButton}>
          <Button title="Thêm" onPress={addTodo} />
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={todos.length === 0 && styles.emptyContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Chưa có công việc nào.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  input: {
    flex: 1,
    height: 44,
    borderColor: '#bbb',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
  },
  addButton: {
    marginLeft: 8,
    justifyContent: 'center',
  },
  error: {
    color: '#b00020',
    marginBottom: 8,
  },
  item: {
    padding: 12,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
  },
  itemHint: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
  },
});
