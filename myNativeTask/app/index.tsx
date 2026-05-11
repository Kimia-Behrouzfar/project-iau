// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";

// import { Ionicons } from "@expo/vector-icons";
// import ProductCard from "../components/ProductCard";
// import React from "react";

// export default function HomeScreen() {
//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.header}>
//         <Ionicons name="notifications-outline" size={28} color="white" />
//       </View>

//       <View style={styles.hero}>
//         <View style={styles.iconBox}>
//           <Ionicons name="bag-handle-outline" size={60} color="black" />
//         </View>

//         <Text style={styles.title}>Your gateway to cutting-edge tech.</Text>

//         <View style={styles.buttonContainer}>
//           <TouchableOpacity style={styles.primaryButton}>
//             <Text style={styles.primaryButtonText}>Explore Products</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.secondaryButton}>
//             <Text style={styles.secondaryButtonText}>Contact</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Store Overview</Text>

//         <View style={styles.cardsContainer}>
//           <ProductCard title="Total Profit" value="$1.2M" />

//           <ProductCard title="Active Orders" value="245" />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//   },

//   header: {
//     paddingTop: 60,
//     paddingHorizontal: 20,
//     alignItems: "flex-end",
//   },

//   hero: {
//     marginTop: 20,
//     marginHorizontal: 15,
//     padding: 25,
//     borderRadius: 30,
//     backgroundColor: "#050816",
//     borderWidth: 1,
//     borderColor: "#1E3A8A",
//     alignItems: "center",
//   },

//   iconBox: {
//     width: 110,
//     height: 110,
//     backgroundColor: "white",
//     borderRadius: 25,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     color: "white",
//     fontSize: 30,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginTop: 25,
//     lineHeight: 40,
//   },

//   buttonContainer: {
//     flexDirection: "row",
//     marginTop: 30,
//     gap: 10,
//   },

//   primaryButton: {
//     backgroundColor: "#3B82F6",
//     paddingVertical: 15,
//     paddingHorizontal: 20,
//     borderRadius: 20,
//   },

//   primaryButtonText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   secondaryButton: {
//     borderWidth: 2,
//     borderColor: "#9333EA",
//     paddingVertical: 15,
//     paddingHorizontal: 25,
//     borderRadius: 20,
//   },

//   secondaryButtonText: {
//     color: "#C084FC",
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   section: {
//     marginTop: 25,
//     paddingHorizontal: 15,
//   },

//   sectionTitle: {
//     color: "white",
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },

//   cardsContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
// });
////////////////////////////////
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import ProductCard from "../components/ProductCard";
import React from "react";
export default function HomeScreen() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="notifications-outline" size={28} color="white" />
      </View>

      <View style={styles.hero}>
        <View style={styles.iconBox}>
          <Ionicons name="bag-handle-outline" size={60} color="black" />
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
          <ProductCard title="Total Profit" value="$1.2M" />

          <ProductCard title="Active Orders" value="245" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: "flex-end",
  },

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

  iconBox: {
    width: 110,
    height: 110,
    backgroundColor: "white",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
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
});
