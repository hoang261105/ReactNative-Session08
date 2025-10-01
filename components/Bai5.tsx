import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react'
import { Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import { TextInput } from 'react-native'
import { Text, View } from 'react-native'

interface Todo {
    id: number;
    name: string;
    completed: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  const handleAddTodo = async () => {
    const newTodo = {
        id: Math.ceil(Math.random() * 1000000),
        name: inputValue,
        completed: false,
    }

    const newTodos = [...todos, newTodo];

    await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
    setTodos(newTodos);
    setInputValue("");
    Alert.alert("Thành công", "Thêm công việc thành công");
  }

  const handleDeleteTodo = async (id: number) => {
    Alert.alert(
        "Xác nhận",
        "Bạn có chắc chắn muốn xóa công việc này không?",
        [
          {
            text: "Hủy",
            style: "cancel",
          },
          {
            text: "Có",
            onPress: async () => {
              const newTodos = todos.filter((todo) => todo.id !== id);
              await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
              setTodos(newTodos);
              Alert.alert("Thành công", "Xóa công việc thành công");
            },
            style: "destructive",
          },
        ],
        { cancelable: true }
      );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Trang chủ</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Thêm công việc mới..."
          onChangeText={(value) => setInputValue(value)}
          value={inputValue}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTodo}>
          <Text style={styles.addButtonText}>THÊM</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        renderItem={({item}) => (
            <View style={styles.todoItem}>
                <Text style={styles.todoText}>{item.name}</Text>
                <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTodo(item.id)}>
                    <Text style={styles.deleteButtonText}>×</Text>
                </TouchableOpacity>
            </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        style={styles.todoList}
        ListEmptyComponent={<Text style={styles.emptyText}>Không có công việc</Text>}
      />

      
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
    },
    header: {
      backgroundColor: '#fff',
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
    },
    headerText: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    inputContainer: {
      flexDirection: 'row',
      padding: 10,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
    },
    input: {
      flex: 1,
      height: 40,
      borderColor: '#ccc',
      borderWidth: 1,
      paddingHorizontal: 10,
      borderRadius: 5,
    },
    addButton: {
      backgroundColor: '#1e90ff',
      padding: 10,
      marginLeft: 10,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    addButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    todoList: {
      flex: 1,
    },
    todoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      padding: 15,
      marginVertical: 5,
      marginHorizontal: 10,
      borderRadius: 5,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    todoText: {
      fontSize: 16,
      flex: 1,
    },
    deleteButton: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: 'transparent',
      justifyContent: 'center',
      alignItems: 'center',
    },
    deleteButtonText: {
      color: 'red',
      fontSize: 24,
      fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#888',
    }
  });