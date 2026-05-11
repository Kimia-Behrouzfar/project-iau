// import { View, Text, StyleSheet } from "react-native";
// import React from "react";
// export default function Cart() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>Cart Screen</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   text: {
//     color: "white",
//     fontSize: 28,
//   },
// });
////////////////
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { useContext } from "react";

import { CartContext } from "../data/CartContext";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

export default function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeItem } =
    useContext(CartContext);

  const subtotal = cartItems.reduce(
    (total: number, item: any) => total + item.price * item.quantity,
    0
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cart</Text>

      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Total:</Text>

        <Text style={styles.totalPrice}>€{subtotal}</Text>
      </View>

      {cartItems.map((item: any) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />

          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.price}>€{item.price}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => decreaseQuantity(item.id)}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.quantity}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => increaseQuantity(item.id)}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeItem(item.id)}
            >
              <Text style={styles.deleteText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 60,
    paddingHorizontal: 15,
  },

  title: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
  },

  totalBox: {
    backgroundColor: "#041B45",
    padding: 25,
    borderRadius: 25,
    marginBottom: 20,
  },

  totalText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  totalPrice: {
    color: "#3B82F6",
    fontSize: 40,
    fontWeight: "bold",
    marginTop: 10,
  },

  card: {
    backgroundColor: "#1B1F2C",
    padding: 15,
    borderRadius: 25,
    marginBottom: 20,
    flexDirection: "row",
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 20,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  price: {
    color: "#3B82F6",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
  },

  qtyBtn: {
    backgroundColor: "#3B82F6",
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  quantity: {
    color: "white",
    fontSize: 22,
    marginHorizontal: 20,
  },

  deleteBtn: {
    marginTop: 15,
    backgroundColor: "#DC2626",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});
