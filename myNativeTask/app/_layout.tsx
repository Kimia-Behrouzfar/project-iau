import React from "react";
import CartProvider from "../components/CartContext";
import TabsLayout from "../components/TabsLayout";

const Layout = () => {
  return (
    <CartProvider>
      <TabsLayout />
    </CartProvider>
  );
};
export default Layout;
