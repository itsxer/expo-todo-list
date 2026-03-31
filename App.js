import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish homework', completed: false },
    { key: '2', description: 'Go to gym', completed: true },
    { key: '3', description: 'Dinner with friends @ 7:30 PM', completed: false },
  ]);

  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim() === '') return;

    const newTask = {
      key: Date.now().toString(),
      description: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput('');
  };

  const toggleTask = (key) => {
    setTasks(
      tasks.map((task) =>
        task.key === key ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (key) => {
    setTasks(tasks.filter((task) => task.key !== key));
  };

  const clearAllTasks = () => setTasks([]);

  const renderItem = ({ item }) => (
    <View style={styles.taskCard}>
      <Pressable
        style={[styles.checkbox, item.completed && styles.checkedBox]}
        onPress={() => toggleTask(item.key)}
      />
      <Text style={item.completed ? styles.completedText : styles.text}>
        {item.description}
      </Text>
      <Pressable
        style={styles.deleteButton}
        onPress={() => deleteTask(item.key)}
      >
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Add a new task"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTask}
          style={styles.input}
        />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.addText}>＋</Text>
        </Pressable>
      </View>

      {tasks.length > 0 && (
        <Pressable style={styles.clearButton} onPress={clearAllTasks}>
          <Text style={styles.clearText}>Clear All Tasks</Text>
        </Pressable>
      )}

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#4a90e2',
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    borderRadius: 10,
  },
  addText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#ff6b6b',
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  clearText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4a90e2',
    borderRadius: 6,
    marginRight: 15,
  },
  checkedBox: {
    backgroundColor: '#4a90e2',
  },
  text: {
    fontSize: 18,
    flex: 1,
    color: '#333',
  },
  completedText: {
    fontSize: 18,
    flex: 1,
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  deleteButton: {
    padding: 5,
  },
  deleteText: {
    fontSize: 18,
    color: '#ff6b6b',
    fontWeight: 'bold',
  },
});