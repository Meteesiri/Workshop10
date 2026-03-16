import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { addTodo, removeTodo, toggleTodo } from '../redux/todoSlice';

const TodoScreen = () => {
  const [taskText, setTaskText] = useState('');

  const todos = useSelector((state: RootState) => state.todo.todos);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddTodo = () => {
    if (taskText.trim().length > 0) {
      dispatch(addTodo({
        id: Math.random().toString(),
        text: taskText,
        completed: false
      }));
      setTaskText(''); 
    }
  };

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input} 
        placeholder="เพิ่มงาน" 
        value={taskText} 
        onChangeText={setTaskText} 
      />
      <Button title="เพิ่มงาน" onPress={handleAddTodo} />
      
      <Text style={styles.countText}>จำนวนงานทั้งหมด: {todos.length}</Text>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
          
            <TouchableOpacity onPress={() => dispatch(toggleTodo(item.id))} style={styles.taskTextContainer}>
              <Text style={{ 
                textDecorationLine: item.completed ? 'line-through' : 'none', 
                color: item.completed ? 'gray' : 'black',
                fontSize: 16
              }}>
                {item.text}
              </Text>
            </TouchableOpacity>
            
        
            <Button title="ลบ" color="red" onPress={() => dispatch(removeTodo(item.id))} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10, borderRadius: 5 },
  countText: { marginVertical: 10, fontSize: 16, fontWeight: 'bold' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  taskTextContainer: { flex: 1 }
});

export default TodoScreen;