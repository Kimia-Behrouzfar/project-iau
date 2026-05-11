// import { View, Text, StyleSheet } from "react-native";
// import React from "react";

// export default function ProductCard({ title, value }: any) {
//   return (
//     <View style={styles.card}>
//       <Text style={styles.value}>{value}</Text>
//       <Text style={styles.title}>{title}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: "#0A0A0A",
//     borderWidth: 1,
//     borderColor: "#1E293B",
//     width: "47%",
//     padding: 25,
//     borderRadius: 20,
//     alignItems: "center",
//   },

//   value: {
//     color: "white",
//     fontSize: 34,
//     fontWeight: "bold",
//   },

//   title: {
//     color: "#aaa",
//     marginTop: 10,
//     fontSize: 16,
//   },
// });
////////////////////////
import { View, Text, StyleSheet } from "react-native";
import React from "react";
export default function ProductCard({ title, value }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0A0A0A",
    borderWidth: 1,
    borderColor: "#1E293B",
    width: "47%",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
  },

  value: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
  },

  title: {
    color: "#aaa",
    marginTop: 10,
    fontSize: 16,
  },
});
