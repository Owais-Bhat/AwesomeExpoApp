import React, { useState } from "react";
import { Switch, Text, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";
import { store } from "./src/store/store";
import { createStackNavigator } from "@react-navigation/stack";

import Products from "./src/screens/Products";
import Insert from "./src/screens/Insert";
import Count from "./src/screens/Count";
import Update from "./src/screens/Update";
import DataList from "./src/screens/DataList";
import TodoItems from "./src/screens/todoItems";

const Stack = createStackNavigator();

function LayoutWithDarkMode({ children }) {
  const [isDark, setDark] = useState(false);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#ffffff" },
      ]}
    >
      <Text style={[styles.text, { color: isDark ? "#ffffff" : "#000000" }]}>
        Dark Mode Example
      </Text>

      <Switch value={isDark} onValueChange={() => setDark(!isDark)} />

      {children}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <LayoutWithDarkMode>
            <Stack.Navigator initialRouteName="Todo">
              <Stack.Screen name="Products" component={Products} />
              <Stack.Screen name="Insert" component={Insert} />
              <Stack.Screen name="Count" component={Count} />
              <Stack.Screen name="Update" component={Update} />
              <Stack.Screen name="DataList" component={DataList} />
              <Stack.Screen name="Todo" component={TodoItems} />
            </Stack.Navigator>
          </LayoutWithDarkMode>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  text: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
  },
});
