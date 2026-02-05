import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from "react-native";
import React, { useState } from "react";
import AddTodo from "../components/addTodo";
import TodoList from "../components/todoList";
import useLocation from "../hooks/useLocation";
import { MaterialIcons } from "@expo/vector-icons";

export default function TodoItems() {
  console.log("🧩 TodoItems rendered");

  const {
    latitude,
    longitude,
    address,
    loading,
    errorMsg,
    permission,
    refetch,
    calculateDistance,
    hasCoordinates,
  } = useLocation();

  const [target] = useState({
    lat: 34.0837,
    lng: 74.7973,
  });

  const openMaps = () => {
    console.log("🗺️ Open maps clicked");
    if (!hasCoordinates) return;

    const url = `https://www.google.com/maps/search/?query=${latitude},${longitude}`;
    console.log("🔗 Maps URL:", url);
    Linking.openURL(url);
  };

  const openDirections = () => {
    console.log("🧭 Directions clicked");
    if (!hasCoordinates) return;

    const url = `https://www.google.com/maps/dir/?origin=${latitude},${longitude}&destination=${target.lat},${target.lng}`;
    console.log("🔗 Directions URL:", url);
    Linking.openURL(url);
  };

  const distance = hasCoordinates
    ? `${calculateDistance(latitude, longitude, target.lat, target.lng).toFixed(
        1,
      )} km`
    : "N/A";

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📝 Todo App with Location</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <MaterialIcons name="location-pin" size={24} color="#007AFF" />
          <Text style={styles.title}>Current Location</Text>
          <TouchableOpacity onPress={refetch}>
            <MaterialIcons name="refresh" size={22} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <>
            {console.log("⏳ Location loading...")}
            <ActivityIndicator size="large" color="#007AFF" />
          </>
        ) : errorMsg ? (
          <>
            {console.log("❌ Location error:", errorMsg)}
            <Text style={styles.error}>{errorMsg}</Text>
          </>
        ) : (
          <>
            {console.log("✅ Location rendered")}
            <Text style={styles.coords}>
              {latitude?.toFixed(6)} , {longitude?.toFixed(6)}
            </Text>
            <Text style={styles.address}>{address}</Text>

            <View style={styles.buttons}>
              <TouchableOpacity style={styles.btnBlue} onPress={openMaps}>
                <Text style={styles.btnText}>Open Maps</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.btnGreen}
                onPress={openDirections}
              >
                <Text style={styles.btnText}>Directions</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.distance}>
              Distance to Srinagar: {distance}
            </Text>
          </>
        )}
      </View>

      <AddTodo />
      <TodoList />

      {__DEV__ && (
        <Text style={styles.debug}>Permission: {permission || "N/A"}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
    color: "#1d1d1f",
  },
  locationCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1d1d1f",
    marginLeft: 10,
    flex: 1,
  },
  refreshBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#f2f2f7",
  },
  loadingBox: {
    alignItems: "center",
    paddingVertical: 30,
  },
  loadingText: {
    marginTop: 10,
    color: "#8e8e93",
    fontSize: 16,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#ffebee",
    borderRadius: 12,
    marginVertical: 10,
  },
  errorText: {
    marginLeft: 10,
    color: "#d32f2f",
    fontSize: 14,
    flex: 1,
  },
  coordinateBox: {
    backgroundColor: "#f2f2f7",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  coordinateTitle: {
    fontSize: 14,
    color: "#8e8e93",
    marginBottom: 8,
  },
  coordinateRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  coordinateText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1d1d1f",
    marginLeft: 8,
  },
  addressBox: {
    backgroundColor: "#f8f9ff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  addressTitle: {
    fontSize: 14,
    color: "#8e8e93",
    marginBottom: 8,
  },
  addressText: {
    fontSize: 16,
    color: "#1d1d1f",
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  mapButton: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  mapButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
  directionsButton: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#34C759",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  directionsButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 8,
  },
  distanceBox: {
    backgroundColor: "#fff3e0",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffb74d",
  },
  distanceText: {
    fontSize: 14,
    color: "#ef6c00",
    fontWeight: "500",
    textAlign: "center",
  },
  todoSection: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1d1d1f",
    marginBottom: 15,
  },
  noLocationText: {
    textAlign: "center",
    color: "#8e8e93",
    fontSize: 16,
    paddingVertical: 20,
  },
  debugBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
  },
  debugText: {
    fontSize: 12,
    color: "#888",
    marginBottom: 4,
  },
});
