// import { View, Text, StyleSheet } from "react-native";
// import React from "react";
// export default function About() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>About Screen</Text>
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
///////////////////////
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import React from "react";
export default function About() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>About Us</Text>

      <Image
        source={{
          uri: "https://randomuser.me/api/portraits/men/32.jpg",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Alex Turner</Text>

      <Text style={styles.role}>Lead Developer</Text>

      <View style={styles.infoBox}>
        <Text style={styles.info}>alex.turner@example.com</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.info}>linkedin.com/in/alex-turner</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.info}>github.com/alex-turner-dev</Text>
      </View>

      <View style={styles.aboutBox}>
        <Text style={styles.aboutTitle}>About Mobile Store</Text>

        <Text style={styles.aboutText}>
          This application provides a comprehensive and modern mobile store
          management system.
        </Text>
      </View>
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
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignSelf: "center",
  },

  name: {
    color: "#3B82F6",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
  },

  role: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  infoBox: {
    backgroundColor: "#1B1F2C",
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
  },

  info: {
    color: "white",
    fontSize: 18,
  },

  aboutBox: {
    backgroundColor: "#1B1F2C",
    padding: 25,
    borderRadius: 25,
    marginTop: 25,
    marginBottom: 50,
  },

  aboutTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  aboutText: {
    color: "#ccc",
    fontSize: 20,
    lineHeight: 35,
    marginTop: 20,
  },
});
