import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import ProductsListFlat from "./Components/Productlist";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ProductsListFlat />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});