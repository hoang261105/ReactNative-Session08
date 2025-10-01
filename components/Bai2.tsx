import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';

export default function DarkMModeSwitch() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const backgroundColor = isDarkMode ? "#121212" : "#f5f5f5";
  const textColor = isDarkMode ? "#ffffff" : "#000000";

  const saveMode = async (value: boolean) => {
    try {
        await AsyncStorage.setItem("isDarkMode", JSON.stringify(value));
        console.log("Lưu chế độ thành công!", value);
    } catch (error) {
        Alert.alert("Lỗi", "Không thể lưu chế độ ban đêm.");
        console.log("Lưu chế độ thất bại!", error);
    }
  }

  const loadMode = async () => {
    try {
        const storedMode = await AsyncStorage.getItem("isDarkMode");
        if (storedMode !== null) {
            setIsDarkMode(JSON.parse(storedMode));
        }
    } catch (error) {
        Alert.alert("Lỗi", "Không thể đọc chế độ đã lưu.");
        console.error("Lỗi đọc dữ liệu: ", error);
    }
  }

  useEffect(() => {
    loadMode();
  }, [])

  const handleSwitchChange = (value: boolean) => {
    setIsDarkMode(value);
    saveMode(value);
  }

  return (
    <View style={[styles.safeArea, { backgroundColor: backgroundColor }]}>
      <View style={styles.container}>
        <Text style={[styles.text, { color: textColor }]}>Chế độ ban đêm</Text>
        <Switch
          value={isDarkMode}
          onValueChange={handleSwitchChange}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isDarkMode ? "#1e90ff" : "#f4f3f4"}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    container: {
      flex: 1,
      padding: 20,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
    },
    text: {
      fontSize: 20,
      fontWeight: "bold",
    },
  });