import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";

interface Cart {
  id: number;
  productId: string;
  quantity: number;
}

const productList = [
  { id: "p1", name: "Laptop Pro" },
  { id: "p2", name: "Chuột không dây" },
  { id: "p3", name: "Bàn phím cơ" },
];

const findProductName = (productId: string) => {
  return productList.find((product) => product.id === productId)?.name;
};

export default function ShoppingCart() {
  const [cartItems, setCartItems] = useState<Cart[]>([]);

  const handleAddToCart = async (productId: string) => {
    const existingCartItem = cartItems.find(
      (item) => item.productId === productId
    );
    if (existingCartItem) {
      const updatedCart = cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCartItems(updatedCart);
      await AsyncStorage.setItem("cartItems", JSON.stringify(updatedCart));
    } else {
      const newCartItem = {
        id: Math.ceil(Math.random() * 1000000),
        productId,
        quantity: 1,
      };
      setCartItems([...cartItems, newCartItem]);
      await AsyncStorage.setItem(
        "cartItems",
        JSON.stringify([...cartItems, newCartItem])
      );
      Alert.alert("Thành công", "Thêm sản phẩm vào giỏ hàng thành công");
    }
  };

  // Component cho mục trong danh sách sản phẩm
  const ProductItem = ({
    name,
    productId,
  }: {
    name: string;
    productId: string;
  }) => (
    <View style={styles.productCard}>
      <Text style={styles.productName}>{name}</Text>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => handleAddToCart(productId)}
      >
        <Text style={styles.addButtonText}>THÊM VÀO GIỎ</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {/* Khu vực Giỏ hàng */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Giỏ hàng của bạn</Text>
          <FlatList
            data={cartItems}
            renderItem={({ item }) => <Text style={styles.cartText}>
              - {findProductName(item.productId)} (Số lượng: {item.quantity})
            </Text>}
            keyExtractor={(item) => item.id.toString()}
            ListEmptyComponent={() => <Text style={styles.cartText}>Giỏ hàng trống</Text>}
          />
        </View>

        {/* Dòng phân cách */}
        <View style={styles.divider} />

        {/* Khu vực Danh sách sản phẩm */}
        <Text style={styles.sectionTitle}>Danh sách sản phẩm</Text>

        <FlatList
          data={productList}
          renderItem={({ item }) => <ProductItem name={item.name} productId={item.id} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.productListContainer}
        />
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  cartText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginBottom: 20,
  },
  productListContainer: {
    paddingBottom: 10, // Đảm bảo có khoảng trống ở cuối danh sách
  },
  productCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 3, // Shadow cho Android
    shadowColor: "#000", // Shadow cho iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: "#1e90ff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});
