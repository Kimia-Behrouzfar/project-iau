import {
  View,
  Text,
  Button,
  StyleSheet,
  TextInput,
  FlatList,
} from "react-native";
import { useState } from "react";
import React from "react";

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const data = ["React", "Native", "Expo", "Typescript"];

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World!</Text>
      <Text style={styles.text}>Count: {count}</Text>
      <Button title="Increase" onPress={() => setCount(count + 1)} />
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />
      <Text style={{ fontSize: 20, color: "red", marginBottom: 40 }}>
        {name}
      </Text>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 20, color: "#8e44ad" }}>{item}</Text>
        )}
        keyExtractor={(item) => item}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  text: { fontSize: 24, marginBottom: 30 },
  input: {
    width: 100,
    height: 45,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    marginTop: 40,
  },
});
