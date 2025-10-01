import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function MyFormUI() {
  const [name, setName] = useState("");
  const [storedName, setStoredName] = useState("");

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("name", name);
      setStoredName(name); 
      Alert.alert("Thành công", "Lưu thành công");
      setName("");
    } catch (error) {
      Alert.alert("Thất bại", "Lưu thất bại");
    }
  };

  const loadName = async () => {
    try {
      const value = await AsyncStorage.getItem("name");
      if (value !== null) {
        setStoredName(value);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadName();
  }, []); 

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.label}>Nhập tên của bạn:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ví dụ: An Nguyễn"
          onChangeText={(text) => setName(text)}
          value={name}
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.buttonText}>LƯU</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>Chào mừng trở lại: {storedName}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  saveButton: {
    width: "100%",
    backgroundColor: "#1e90ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    height: 56,
    backgroundColor: "gray",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
});