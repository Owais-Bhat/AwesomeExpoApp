import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState, useEffect } from "react";
import Axios from "axios";
import Insert from "./Insert";
import Update from "./Update";

import { useNavigation } from "@react-navigation/native";

export default function Products({ children }) {
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const processData = async () => {
      try {
        const response = await Axios.get("https://dummyjson.com/products");
        console.log("--- API Response Data ---");
        console.log(JSON.stringify(response.data, null, 2));
        console.log("--- End of API Response ---");
        setProducts(response.data?.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    processData();
  }, []);

  const deleteproduct = (id) => async () => {
    try {
      const response = await Axios.delete(
        `https://dummyjson.com/products/${id}`,
      );
      console.log("Product deleted:", response.data);
      setProducts((preProduct) =>
        preProduct.filter((product) => product.id !== id),
      );
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={{ marginBottom: 20 }}>
        <TouchableOpacity
          style={{
            backgroundColor: "blue",
            padding: 10,
            borderRadius: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => navigation.navigate("Insert")}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Add New Product
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: "green",
            padding: 10,
            borderRadius: 10,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 10,
          }}
          onPress={() => navigation.navigate("Update")}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Update Product
          </Text>
        </TouchableOpacity>
      </View>
      {products.map((product) => (
        <View
          key={product.id}
          style={[styles.card, { backgroundColor: "#fff" }]}
        >
          <Text style={[styles.title, { color: "black" }]}>
            {product.title}
          </Text>
          <Text style={[styles.description, { color: "black" }]}>
            {product.description}
          </Text>
          <FlatList
            data={product.images}
            keyExtractor={(image, index) => `${product.id}-image-${index}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item: imageUrl }) => (
              <View>
                <Image source={{ uri: imageUrl }} style={styles.image} />
                <Text>{imageUrl}</Text>
              </View>
            )}
          />
          <TouchableOpacity
            style={{
              backgroundColor: "red",
              padding: 10,
              marginTop: 10,
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={deleteproduct(product.id)}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              Delete Product
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: "orange",
              padding: 10,
              marginTop: 10,
              borderRadius: 10,
              justifyContent: "center",
            }}
            onPress={() =>
              navigation.navigate("Update ", { productId: product.id })
            }
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              Update Product
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  card: {
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    marginBottom: 15,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginRight: 10,
  },
});
