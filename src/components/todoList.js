import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../store/features/toSlice";

export default function TodoList() {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  console.log("Todos array for rendering:", todos);
  console.log("Number of todos:", todos?.length || 0);

  // If todos is undefined or not an array, use empty array
  const data = Array.isArray(todos) ? todos : [];

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.todoItem}>
            <View style={styles.todoContent}>
              <Text style={styles.todoNumber}>{index + 1}.</Text>
              <Text style={styles.todoText}>{item.text}</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                console.log("Removing todo:", item.id);
                dispatch(removeTodo(item.id));
              }}
              style={styles.removeButton}
            >
              <Text style={styles.removeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No todos yet. Add one above!</Text>
          </View>
        }
        showsVerticalScrollIndicator={true}
        contentContainerStyle={
          data.length === 0 ? styles.emptyListContent : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginVertical: 8,
    backgroundColor: "white",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  todoContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  todoNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
    marginRight: 12,
    minWidth: 25,
  },
  todoText: {
    fontSize: 18,
    color: "#1d1d1f",
    flex: 1,
  },
  removeButton: {
    backgroundColor: "#FF3B30",
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  removeButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    color: "#8e8e93",
    textAlign: "center",
    fontStyle: "italic",
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
