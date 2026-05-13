import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import React from "react";

const HomeScreen = () => {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <View className="pt-20 px-5 items-end">nativwind</View>

      <View style={styles.hero}>
        <View style={styles.heroIconBox}>
          <Ionicons name="bag-handle-outline" size={60} color="white" />
        </View>

        <Text style={styles.title}>Your gateway to cutting-edge tech.</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push("/products")}
          >
            <Text style={styles.primaryButtonText}>Explore Products</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push("/about")}
          >
            <Text style={styles.secondaryButtonText}>Contact</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Store Overview</Text>

        <View style={styles.cardsContainer}>
          <View style={styles.infoCard}>
            <View style={styles.cardIconBox}>
              <Ionicons name="trending-up" size={30} color="#3B82F6" />
            </View>

            <Text style={styles.cardTitle}>Total Profit</Text>

            <Text style={styles.cardValue}>$1.2M</Text>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.iconBox}>
              <Ionicons name="cube-outline" size={30} color="#A855F7" />
            </View>

            <Text style={styles.cardTitle}>Active Orders</Text>

            <Text style={styles.cardValue}>245</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  // header: {
  //   paddingTop: 80,
  //   paddingHorizontal: 20,
  //   alignItems: "flex-end",
  // },

  hero: {
    marginTop: 20,
    marginHorizontal: 15,
    padding: 25,
    borderRadius: 30,
    backgroundColor: "#050816",
    borderWidth: 1,
    borderColor: "#1E3A8A",
    alignItems: "center",
  },

  heroIconBox: {
    width: 110,
    height: 110,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  cardIconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 25,
    lineHeight: 40,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 30,
    gap: 10,
  },

  primaryButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  primaryButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  secondaryButton: {
    borderWidth: 2,
    borderColor: "#9333EA",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 20,
  },

  secondaryButtonText: {
    color: "#C084FC",
    fontSize: 18,
    fontWeight: "bold",
  },

  section: {
    marginTop: 25,
    paddingHorizontal: 15,
  },

  sectionTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  infoCard: {
    backgroundColor: "#1B1F2C",
    width: "48%",
    borderRadius: 25,
    padding: 20,
  },

  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  cardTitle: {
    color: "#aaa",
    fontSize: 16,
    marginBottom: 10,
  },

  cardValue: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
});
export default HomeScreen;
