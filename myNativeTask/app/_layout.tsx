// import { Tabs } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import React from "react";

// export default function Layout() {
//   return (
//     <Tabs
//       screenOptions={{
//         headerShown: false,
//         tabBarStyle: {
//           backgroundColor: "#000",
//           height: 70,
//         },
//         tabBarActiveTintColor: "#3B82F6",
//         tabBarInactiveTintColor: "#aaa",
//       }}
//     >
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: "Home",
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="home-outline" size={size} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="products"
//         options={{
//           title: "Products",
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="bag-outline" size={size} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="reports"
//         options={{
//           title: "Reports",
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="stats-chart-outline" size={size} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="cart"
//         options={{
//           title: "Cart",
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="cart-outline" size={size} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="about"
//         options={{
//           title: "About",
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="person-outline" size={size} color={color} />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }
/////////////////////////////////
//////////////////////////////
////////////////////////////
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import CartProvider from "@/data/CartContext";
// import { useContext } from "react";
// import { CartContext } from "@/data/CartContext";
import React from "react";

export default function Layout() {
  // const { totalItems } = useContext(CartContext);
  return (
    <CartProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#000",
            height: 70,
          },
          tabBarActiveTintColor: "#3B82F6",
          tabBarInactiveTintColor: "#aaa",
        }}
      >
        {/* <Tabs.Screen
          name="cart"
          options={{
            title: totalItems ? `Cart (${totalItems})` : "Cart",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart-outline" size={size} color={color} />
            ),
          }}
        /> */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="products"
          options={{
            title: "Products",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="bag-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="reports"
          options={{
            title: "Reports",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="stats-chart-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="cart"
          options={{
            title: "Cart",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="about"
          options={{
            title: "About",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </CartProvider>
  );
}
