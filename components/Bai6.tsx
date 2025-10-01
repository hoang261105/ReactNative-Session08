import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react'
import { View, Text, TextInput, Switch, StyleSheet, Alert } from 'react-native';

interface Guest{
    userName: string,
    email: string,
    notificationsEnabled: boolean
}

// Khóa lưu trữ cho object cấu hình
const CONFIG_KEY = "@user_settings";

// Cấu hình mặc định
const DEFAULT_CONFIG: Guest = {
    userName: 'Guest',
    email: 'guest@gmail.com',
    notificationsEnabled: true
};

export default function SettingUI() {
    const [settings, setSettings] = useState<Guest>(DEFAULT_CONFIG);
    const [isLoading, setIsLoading] = useState(true);

    const saveSettings = async (newSettings: Guest) => {
        try {
            await AsyncStorage.setItem(CONFIG_KEY, JSON.stringify(settings));
            console.log("Đã lưu cấu hình mới: ", newSettings);
        } catch (error) {
            Alert.alert("Lỗi lưu dữ liệu", "Không thể lưu cấu hình.");
            console.error("Lỗi lưu AsyncStorage: ", error);
        }
    }

    const loadSettings = async () => {
        try {
            const storedSettings = await AsyncStorage.getItem(CONFIG_KEY);
            if (storedSettings !== null) {
                setSettings(JSON.parse(storedSettings));
            }
        } catch (error) {
            Alert.alert("Lỗi đọc dữ liệu", "Không thể đọc cấu hình.");
            console.error("Lỗi đọc AsyncStorage: ", error);
        } finally {
            setIsLoading(false);
        }
    }

    const handleSettingChange = (key: keyof Guest, value: string) => {
        setSettings({ 
            ...settings, 
            [key]: value }
        );
    }

    // 1. useEffect: Tải dữ liệu ban đầu
    useEffect(() => {
        loadSettings();
    }, []); // Chỉ chạy 1 lần khi component mount

    // 2. useEffect: Theo dõi và lưu dữ liệu mỗi khi state 'settings' thay đổi
    useEffect(() => {
        // Chỉ lưu khi ứng dụng đã tải xong (để tránh ghi đè dữ liệu)
        if (!isLoading) {
            saveSettings(settings);
        }
    }, [settings, isLoading]);

  return (
    <View style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Cài đặt</Text>
      </View>
      <View style={styles.container}>
        <Text style={styles.label}>Tên hiển thị</Text>
        <TextInput
          style={styles.input}
          placeholder="Guest"
          value={settings.userName}
          onChangeText={(value) => handleSettingChange("userName", value)}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="guest@gmail.com"
          value={settings.email}
          onChangeText={(value) => handleSettingChange("email", value)}
        />

        <View style={styles.optionContainer}>
          <Text style={styles.label}>Nhận thông báo</Text>
          <Switch
            value={true}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor="#1e90ff"
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    safeArea: {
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
    container: {
      flex: 1,
      padding: 20,
    },
    label: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
      marginTop: 15,
    },
    input: {
      width: '100%',
      height: 50,
      borderColor: '#ccc',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 15,
      backgroundColor: '#fff',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    optionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 15,
    },
  });