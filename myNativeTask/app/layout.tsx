import CartProvider from "../data/CartContext";
import React from "react";
import TabsLayout from "../components/TabsLayout";

const Layout = () => {
  return (
    <CartProvider>
      <TabsLayout />
    </CartProvider>
  );
};
export default Layout;
