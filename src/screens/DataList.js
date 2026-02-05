import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Vibration,
  TextInput,
  FlatList,
} from "react-native";

export default function DataList() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [data, setData] = useState([]);

  const addUser = () => {
    if (!firstName || !lastName || !phoneNumber) {
      alert("Please fill all fields");
      return;
    }
    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      phoneNumber,
    };

    const updatedList = [...data, newUser];

    // ---- SORT BY LAST NAME ----
    updatedList.sort((a, b) => a.lastName.localeCompare(b.lastName));

    setData(updatedList);
    Vibration.vibrate(100);
    // Clear inputs
    setFirstName("");
    setLastName("");
    setPhoneNumber("");
  };

  const deleteUser = (id) => {
    const filterData = data.filter((item) => item.id !== id);
    setData(filterData);
  };

  const editId = (id) => {
    const userToEdit = data.find((item) => item.id === id);
    if (userToEdit) {
      setFirstName(userToEdit.firstName);
      setLastName(userToEdit.lastName);
      setPhoneNumber(userToEdit.phoneNumber);
    }
  };

  return (
    <View>
      <Text>Data List Screen</Text>
      <TextInput
        value={firstName}
        onChangeText={setFirstName}
        placeholder="First Name"
      />
      <TextInput
        value={lastName}
        onChangeText={setLastName}
        placeholder="Last Name"
      />
      <TextInput
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        placeholder="Phone Number"
        keyboardType="phone-pad"
      />
      <Button title="Add User" onPress={addUser} />
      {/* <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={styles.phone}>{item.phoneNumber}</Text>
            <Button title="Delete" onPress={() => deleteUser(item.id)} />
            <Button
              title="Edit"
              onPress={() => {
                editId(item.id);
              }}
            />
          </View>
        )}
      /> */}

      {data.map((item) => {
        return (
          <View key={item.id}>
            <Text style={styles.name}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={styles.phone}>{item.phoneNumber}</Text>
            <Button title="Delete" onPress={() => deleteUser(item.id)} />
            <Button
              title="Edit"
              onPress={() => {
                editId(item.id);
              }}
            />
          </View>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  phone: {
    fontSize: 16,
    color: "#666",
  },
});
