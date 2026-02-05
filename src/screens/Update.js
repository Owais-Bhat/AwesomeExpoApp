import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import Axios from "axios";

export default function Update() {
  const [query, setQuery] = useState(""); // user can type ID or Title
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------- STEP 1: SEARCH (ID or TITLE) ----------
  const searchProduct = async () => {
    if (!query.trim()) {
      Alert.alert("Error", "Enter ID or Product Title");
      return;
    }

    setLoading(true);
    console.log("🔎 Searching for:", query);

    try {
      let response;

      // If input is a number → search by ID
      if (!isNaN(query)) {
        console.log("➡️ Mode: Search by ID");
        response = await Axios.get(`https://dummyjson.com/products/${query}`);
      }
      // Otherwise → search by TITLE
      else {
        console.log("➡️ Mode: Search by Title");
        const searchRes = await Axios.get(
          `https://dummyjson.com/products/search?q=${query}`,
        );

        console.log("📦 Search results:", searchRes.data.products);

        if (searchRes.data.products.length === 0) {
          throw new Error("No product found with this title");
        }

        // Take first matched product
        response = {
          data: searchRes.data.products[0],
        };
      }

      console.log("✅ Found product:", response.data);

      setId(String(response.data.id));
      setTitle(response.data.title);
      setDescription(response.data.description);
      setPrice(String(response.data.price));

      Alert.alert("Success", "Product found!");
    } catch (error) {
      console.error("❌ Search Error:", error);
      Alert.alert("Error", "Product not found");
    } finally {
      setLoading(false);
    }
  };

  // ---------- STEP 2: UPDATE PRODUCT ----------
  const updateProduct = async () => {
    if (!id) {
      Alert.alert("Error", "Search a product first");
      return;
    }

    console.log("✏️ Updating product ID:", id);
    console.log({
      title,
      description,
      price,
    });

    try {
      const response = await Axios.put(`https://dummyjson.com/products/${id}`, {
        title: title,
        description: description,
        price: Number(price),
      });

      console.log("🎯 Updated product:", response.data);
      Alert.alert("Success", "Product updated!");
    } catch (error) {
      console.error("❌ Update Error:", error);
      Alert.alert("Error", "Failed to update product");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Update Product</Text>

      <Text style={styles.label}>Search by ID or Title</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Product ID or Title"
        value={query}
        onChangeText={setQuery}
      />

      <TouchableOpacity style={styles.searchButton} onPress={searchProduct}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Search Product</Text>
        )}
      </TouchableOpacity>

      {/* ---- EDIT FIELDS ---- */}
      <TextInput
        style={styles.input}
        placeholder="Product Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <TouchableOpacity style={styles.updateButton} onPress={updateProduct}>
        <Text style={styles.buttonText}>Update Product</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f4f8",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  searchButton: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  updateButton: {
    backgroundColor: "#16a34a",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
