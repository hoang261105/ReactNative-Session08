import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function CountApp() {
  const [count, setCount] = useState(0);

  const saveCount = async (value: number) => {
    try {
        await AsyncStorage.setItem("count", JSON.stringify(value));
        console.log("Lưu số đếm thành công!", value);
    } catch (error) {
        Alert.alert("Lỗi", "Không thể lưu số đếm.");
        console.log("Lưu số đếm thất bại!", error);
    }
  }

  const loadCount = async () => {
    try {
        const storedCount = await AsyncStorage.getItem("count");
        if (storedCount !== null) {
            setCount(JSON.parse(storedCount));
        }
    } catch (error) {
        Alert.alert("Lỗi", "Không thể đọc số đếm.");
        console.log("Lỗi đọc số đếm: ", error);
    }
  }

  useEffect(() => {
    loadCount();
  }, [])

  useEffect(() => {
    saveCount(count);
  }, [count])

  return (
      <View style={styles.container}>
        <Text style={styles.number}>{count}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.button, 
              styles.decreaseBtn,
              count < 0 && styles.disabledButton
            ]}
            onPress={() => setCount(count - 1)}
            disabled={count == 0}
          >
            <Text style={[
              styles.buttonText,
              count < 0 && styles.disabledText
            ]}>GIẢM</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.increaseBtn]}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.buttonText}>TĂNG</Text>
          </TouchableOpacity>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  number: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#222222",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 20,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  decreaseBtn: {
    backgroundColor: "blue",
  },
  increaseBtn: {
    backgroundColor: "blue",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  disabledButton: {
    backgroundColor: "#CCCCCC",
    borderColor: "#CCCCCC",
  },
  disabledText: {
    color: "#999999",
  },
});
