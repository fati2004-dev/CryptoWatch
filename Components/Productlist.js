import React, { useState } from 'react';
import { FlatList, View, Text, StyleSheet, ScrollView } from "react-native";
import ProductCard from "./productCard";

export default function ProductsListFlat() {
  const [total, setTotal] = useState(0);

  const products = [
    {
      id: 1,
      title: "Baskets Vintage",
      price: "89,99 €",
      image:"https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Des baskets vintage classiques.",
    },
    {
      id: 2,
      title: "Chaussures Vintage",
      price: "120,00 €",
      image:"https://images.pexels.com/photos/298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Des chaussures en cuir rétro pour un look élégant.",
    },
    {
      id: 3,
      title: "Montre Vintage",
      price: "199,99 €",
      image:"https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Montre classique avec bracelet cuir marron.",
    },
    {
      id: 4,
      title: "Lunettes Rétro",
      price: "59,99 €",
      image:"https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Lunettes de soleil style rétro des années 70.",
    },
    {
      id: 5,
      title: "Veste Denim Vintage",
      price: "89,50 €",
      image:"https://images.pexels.com/photos/28996338/pexels-photo-28996338.jpeg?auto=compress&cs=tinysrgb&w=600",
      description: "Veste en jean rétro pour un style casual.",
    },
    {
      id: 6,
      title: "Casque avec Fil/Bluetooth",
      price: "49,99 €",
      image:"https://images.pexels.com/photos/373945/pexels-photo-373945.jpeg",
      description: "Casque avec fil et connexion Bluetooth, parfaits pour écouter de la musique en déplacement.",
    },
  ];

  const featuredProducts = [
    {
      id: 201,
      title: "Lampe de Bureau Vintage",
      price: "39,99 €",
      image: "https://images.pexels.com/photos/276514/pexels-photo-276514.jpeg",
      description: "Lampe rétro pour illuminer votre espace de travail.",
    },
    {
      id: 202,
      title: "Chaise en Bois Rétro",
      price: "79,99 €",
      image: "https://images.pexels.com/photos/19482917/pexels-photo-19482917.jpeg",
      description: "Chaise vintage en bois pour un style classique.",
    },
    {
      id: 203,
      title: "Cafetière Rétro",
      price: "59,50 €",
      image: "https://images.pexels.com/photos/4424675/pexels-photo-4424675.jpeg",
      description: "Cafetière au look rétro pour un café parfait chaque matin.",
    },
    {
      id: 204,
      title: "Vinyle Classique",
      price: "24,99 €",
      image: "https://images.pexels.com/photos/8336013/pexels-photo-8336013.jpeg",
      description: "Disque vinyle pour les amateurs de musique vintage.",
    },
  ];


  const handleBuyProduct = (price) => {
    const numericPrice = parseFloat(price.replace("€", "").replace(",", "."));
    setTotal((prev) => prev + numericPrice);
  };

  return (
    <View style={{ flex: 1 }}>
    <Text style={{ fontSize: 35, fontWeight: "bold", marginLeft: 60,color:"purple" }}>
                  Produits Phares
                </Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} onBuyProduct={handleBuyProduct} />
        )}
        contentContainerStyle={{ paddingBottom: 180 }}

        ListFooterComponent={
          <View style={{ marginVertical: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 15 }}>
              Produits Scroll
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 15 }}>
              {featuredProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onBuyProduct={handleBuyProduct}
                  style={{ width: 270, marginRight: 15 }}
                />
              ))}
            </ScrollView>
          </View>
        }
      />

      <View style={styles.totalBar}>
        <Text style={styles.totalText}>Total Achats : {total.toFixed(2)} €</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  totalBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
  totalText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});