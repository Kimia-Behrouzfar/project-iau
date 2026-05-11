// import { View, Text, StyleSheet } from "react-native";
// import React from "react";
// export default function Reports() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>Reports Screen</Text>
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
/////////////////////
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
} from "react-native";

import { BarChart } from "react-native-chart-kit";

import products from "../data/products";
import React from "react";

const screenWidth = Dimensions.get("window").width;

export default function Reports() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

    datasets: [
      {
        data: [1000000, 2000000, 3000000, 2500000, 3500000, 4000000],
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Reports</Text>

      <View style={styles.chartBox}>
        <Text style={styles.chartTitle}>Monthly Sales & Product Metrics</Text>

        <BarChart
          data={data}
          width={screenWidth - 60}
          height={280}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={{
            backgroundGradientFrom: "#1B1F2C",
            backgroundGradientTo: "#1B1F2C",

            decimalPlaces: 0,

            color: (opacity = 1) => "rgba(59,130,246,${opacity})",

            labelColor: () => "#fff",

            propsForBackgroundLines: {
              stroke: "#333",
            },
          }}
          style={{
            borderRadius: 20,
            marginTop: 20,
          }}
          fromZero
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Revenue</Text>

        <Text style={styles.blue}>€12.5M</Text>

        <Text style={styles.gray}>+12% from last month</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Customer Satisfaction</Text>

        <Text style={styles.purple}>9.2/10</Text>

        <Text style={styles.gray}>Based on 1200 reviews</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Top Performing Products</Text>

        {products.map((item) => (
          <View key={item.id} style={styles.productRow}>
            <Image source={{ uri: item.image }} style={styles.productImage} />

            <View>
              <Text style={styles.productName}>{item.name}</Text>

              <Text style={styles.productPrice}>€{item.price}</Text>

              <Text style={styles.units}>{item.sold} units</Text>
            </View>
          </View>
        ))}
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
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
  },

  chartBox: {
    backgroundColor: "#1B1F2C",
    padding: 20,
    borderRadius: 30,
  },

  chartTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#1B1F2C",
    padding: 25,
    borderRadius: 25,
    marginTop: 20,
  },

  cardTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  blue: {
    color: "#3B82F6",
    fontSize: 40,
    fontWeight: "bold",
    marginTop: 10,
  },

  purple: {
    color: "#A855F7",
    fontSize: 40,
    fontWeight: "bold",
    marginTop: 10,
  },

  gray: {
    color: "#aaa",
    fontSize: 18,
    marginTop: 10,
  },

  productRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    paddingBottom: 15,
  },

  productImage: {
    width: 80,
    height: 80,
    borderRadius: 15,
    marginRight: 15,
  },

  productName: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  productPrice: {
    color: "#3B82F6",
    fontSize: 20,
    marginTop: 5,
  },

  units: {
    color: "#aaa",
    marginTop: 5,
  },
});
