import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Button,
} from "react-native";

export default function Bai4() {
  const [name, setName] = useState("");
  const [storedName, setStoredName] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("name", name);
      setStoredName(name);
      Alert.alert("Thành công", "Lưu thành công");
      setName("");
      setIsSaved(true);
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

  const handleForget = async () => {
    try {
        Alert.alert(
          "Xác nhận",
          "Bạn có chắc chắn muốn quên tôi không?",
          [
            {
              text: "Hủy bỏ",
              style: "cancel",
            },
            {
              text: "Quên tôi",
              onPress: async () => {
                await AsyncStorage.removeItem("name");
                setStoredName("");
                setIsSaved(false);
                Alert.alert("Thông báo", "Đã quên bạn thành công.");
              },
              style: "destructive",
            },
          ],
          { cancelable: true }
        );
      } catch (error) {
        console.error("Lỗi khi xóa dữ liệu:", error);
      }
  }

  return (
    <View style={styles.safeArea}>
      {isSaved ? (
        <View style={styles.container}>
            <Text style={styles.greetingText}>
                Chào mừng trở lại, {storedName}!
            </Text>
            <TouchableOpacity style={styles.forgetButton} onPress={handleForget}>
                <Text style={styles.forgetButtonText}>QUÊN TÔI</Text>
            </TouchableOpacity>
        </View>
      ) : (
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
      )}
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
  greetingText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  content: {
    backgroundColor: "gray",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  forgetButton: {
    width: "50%",
    backgroundColor: "#ff4d4d",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  forgetButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
