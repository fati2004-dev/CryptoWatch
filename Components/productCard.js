import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProductCard({ product, onBuyProduct, style }) {
 return (
     <View style={[styles.card, style]}>
       <Image source={{ uri: product.image }} style={styles.image} />
       <View style={styles.row}>
         <Text style={styles.title}>{product.title}</Text>
         <Text style={styles.price}>{product.price}</Text>
       </View>
       <Text style={styles.description}>{product.description}</Text>
       <TouchableOpacity style={styles.button} onPress={() => onBuyProduct(product.price)}>
         <Text style={styles.buttonText}>Acheter maintenant</Text>
       </TouchableOpacity>
     </View>
   );
 }
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    margin: 15,
    width: 270,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    flex: 1,
    flexShrink: 1,
    marginRight: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "red",
  },
  description: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 14,
    color: "#555",
  },
  button: {
    backgroundColor: "green",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});