import { StyleSheet, Text, View, Button } from "react-native";
import React, { useState, useEffect } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View>
      <Text>Count Screen</Text>
      <Text> {count}</Text>

      <Button
        title="Reset"
        onPress={() => {
          setCount(0);
        }}
      ></Button>
    </View>
  );
};

export default Count;

const styles = StyleSheet.create({});
