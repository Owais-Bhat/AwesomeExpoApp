import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../store/features/toSlice";

export default function AddTodo() {
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleAddTodo = () => {
    if (text.trim().length > 0) {
      console.log("Dispatching addTodo with text:", text);
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Add Todo"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Add Todo" onPress={handleAddTodo} />
    </View>
  );
}

// ... keep the same styles
const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 10,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 8,
  },
});
