import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Button,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface UserDataV1 {
  name: string;
}

interface UserDataV2 {
  user: {
    firstName: string;
    lastName: string;
  };
  version: number;
}

const USER_DATA_KEY = "@user_profile";
const CURRENT_DATA_VERSION = 2;

const useDataMigration = () => {
  const [userData, setUserData] = useState<UserDataV2 | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLog((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] ${message}`,
    ]);
  };

  const runMigration = async () => {
    addLog("Bắt đầu kiểm tra dữ liệu...");
    try {
      const rawData = await AsyncStorage.getItem(USER_DATA_KEY);

      if (rawData === null) {
        // Trường hợp 1: Chưa có dữ liệu, khởi tạo V2 mặc định
        addLog("Không tìm thấy dữ liệu cũ. Khởi tạo cấu trúc V2 mặc định.");
        const defaultV2: UserDataV2 = {
          user: { firstName: "Phanh", lastName: "Dâu" },
          version: CURRENT_DATA_VERSION,
        };
        await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(defaultV2));
        setUserData(defaultV2);
      } else {
        const data = JSON.parse(rawData);

        // Kiểm tra dựa trên trường 'version' hoặc cấu trúc
        if (data.version === CURRENT_DATA_VERSION) {
          // Trường hợp 2: Đã là V2, không cần di chuyển
          addLog(`Dữ liệu đã ở phiên bản V${CURRENT_DATA_VERSION}.`);
          setUserData(data as UserDataV2);
        } else if (data.name !== undefined && data.version === undefined) {
          // Trường hợp 3: Phát hiện cấu trúc V1 (có 'name' nhưng không có 'version')
          addLog("--- PHÁT HIỆN DỮ LIỆU V1 ---");

          const oldV1 = data as UserDataV1;
          const fullName = oldV1.name.trim();
          const parts = fullName.split(/\s+/);

          let firstName = fullName;
          let lastName = "";

          // Logic di chuyển: Tách Tên và Họ
          if (parts.length > 1) {
            firstName = parts[parts.length - 1]; // Giả sử tên là từ cuối cùng
            lastName = parts.slice(0, parts.length - 1).join(" "); // Họ/Tên đệm là phần còn lại
          }

          const newV2: UserDataV2 = {
            user: {
              firstName: firstName,
              lastName: lastName,
            },
            version: CURRENT_DATA_VERSION,
          };

          addLog(
            `Tên cũ: '${oldV1.name}' -> Tên mới: ${firstName}, Họ mới: ${lastName}`
          );

          // Lưu cấu trúc mới
          await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(newV2));

          addLog(`Di chuyển thành công sang V${CURRENT_DATA_VERSION}.`);
          setUserData(newV2);
        } else {
          // Trường hợp 4: Cấu trúc không xác định hoặc bị hỏng
          addLog("Cấu trúc dữ liệu không xác định. Sử dụng mặc định V2.");
          const defaultV2: UserDataV2 = {
            user: { firstName: "Lỗi", lastName: "Dữ liệu" },
            version: CURRENT_DATA_VERSION,
          };
          setUserData(defaultV2);
        }
      }
    } catch (e) {
      addLog(`LỖI ĐỌC/PHÂN TÍCH DỮ LIỆU: ${e}`);
      setUserData({
        user: { firstName: "Lỗi", lastName: "Hệ thống" },
        version: 0,
      });
    } finally {
      setIsReady(true);
    }
  };

  useEffect(() => {
    runMigration();
  }, []);

  return { userData, isReady, log, addLog };
};

export default function DataMigrationScreen() {
  const { userData, isReady, log, addLog } = useDataMigration();

  // Hàm giả lập dữ liệu V1 (dùng để test migration)
  const setMockV1Data = async () => {
    const mockDataV1: UserDataV1 = { name: "Nguyễn Văn An" };
    await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(mockDataV1));
    Alert.alert(
      "Thiết lập Mock V1",
      "Đã đặt dữ liệu người dùng thành V1 ('Nguyễn Văn An'). Hãy Reload App để xem quá trình Migration."
    );
    addLog("THIẾT LẬP DỮ LIỆU MOCK V1");
  };

  const clearAll = async () => {
    await AsyncStorage.removeItem(USER_DATA_KEY);
    Alert.alert(
      "Xóa Dữ liệu",
      "Đã xóa AsyncStorage. Hãy Reload App để xem khởi tạo mặc định."
    );
    addLog("ĐÃ XÓA TẤT CẢ DỮ LIỆU");
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerText}>Kiểm tra và Di chuyển Dữ liệu</Text>

        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>TRẠNG THÁI HIỆN TẠI:</Text>
          {isReady ? (
            <>
              <Text style={styles.dataText}>
                **Phiên bản:** V{userData?.version}
              </Text>
              <Text style={styles.dataText}>
                **Tên:** {userData?.user.lastName}
              </Text>
              <Text style={styles.dataText}>
                **Họ & Tên đệm:** {userData?.user.firstName}
              </Text>
            </>
          ) : (
            <ActivityIndicator size="large" color="#1e90ff" />
          )}
        </View>

        <View style={styles.buttonRow}>
          <Button
            title="1. THIẾT LẬP V1 (Test)"
            onPress={setMockV1Data}
            color="#ff8c00"
          />
          <Button
            title="2. XÓA TẤT CẢ (Test)"
            onPress={clearAll}
            color="#dc143c"
          />
        </View>

        <Text style={styles.logTitle}>LOG QUÁ TRÌNH DI CHUYỂN:</Text>
        <View style={styles.logContainer}>
          {log.map((entry, index) => (
            <Text key={index} style={styles.logText}>
              {entry}
            </Text>
          ))}
        </View>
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
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#1e90ff",
  },
  statusBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: "#1e90ff",
    minHeight: 120,
    justifyContent: "center",
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  dataText: {
    fontSize: 15,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  logTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  logContainer: {
    flex: 1,
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 8,
  },
  logText: {
    color: "#00ff00",
    fontSize: 12,
    fontFamily: "monospace",
    lineHeight: 18,
  },
});
