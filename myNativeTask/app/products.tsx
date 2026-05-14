import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { useContext, useState } from "react";

import { CartContext } from "../components/CartContext";

import products from "../data/products";
import React from "react";

const Products = () => {
  const { addToCart } = useContext(CartContext);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Products</Text>

      <TextInput
        value={search}
        onChangeText={(text) => setSearch(text)}
        placeholder="Search..."
        placeholderTextColor="#aaa"
        style={styles.search}
      />

      {filteredProducts.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />

          <Text style={styles.name}>{item.name}</Text>

          <Text style={styles.price}>€{item.price}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.buttonText}>Add To Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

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
  search: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#1B1F2C",
    padding: 20,

    marginBottom: 80,
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 20,
  },

  name: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  price: {
    color: "#3B82F6",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#3B82F6",
    padding: 18,
    borderRadius: 18,
    marginTop: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
export default Products;
