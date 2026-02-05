import { useState, useEffect } from "react";
import * as Location from "expo-location";
import { Platform } from "react-native";

export default function useLocation() {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [permission, setPermission] = useState(null);
  const [isWeb, setIsWeb] = useState(false);

  useEffect(() => {
    const web = Platform.OS === "web";
    console.log("🧭 Platform detected:", web ? "WEB" : "MOBILE");

    setIsWeb(web);
    getLocation(web);
  }, []);

  const getLocation = async (webOverride = false) => {
    console.log("🚀 getLocation called | webOverride:", webOverride);

    try {
      setLoading(true);
      setErrorMsg(null);

      if (webOverride) {
        console.log("🌐 Using WEB geolocation");
        await getWebLocation();
        return;
      }

      console.log("📲 Requesting location permission...");
      const { status } = await Location.requestForegroundPermissionsAsync();

      console.log("🔐 Permission status:", status);
      setPermission(status);

      if (status !== "granted") {
        console.log("❌ Permission denied");
        setErrorMsg("Location permission denied");
        return;
      }

      console.log("📡 Fetching current position...");
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = location.coords;
      console.log("📍 Coordinates received:", latitude, longitude);

      setLatitude(latitude);
      setLongitude(longitude);

      await safeReverseGeocode(latitude, longitude);
    } catch (err) {
      console.log("❌ getLocation error:", err);
      setErrorMsg(err.message);
    } finally {
      console.log("✅ getLocation finished");
      setLoading(false);
    }
  };

  // 🔒 ANDROID SAFE REVERSE GEOCODING
  const safeReverseGeocode = async (lat, lng) => {
    console.log("🔁 Reverse geocoding started:", lat, lng);

    try {
      const res = await Location.reverseGeocodeAsync({
        latitude: lat,
        longitude: lng,
      });

      console.log("📬 Reverse geocode response:", res);

      if (!res || res.length === 0) throw new Error("Empty result");

      const a = res[0];
      const addr = [a.street, a.city, a.region, a.country]
        .filter(Boolean)
        .join(", ");

      console.log("🏠 Address parsed:", addr);

      setAddress(addr || `Location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    } catch (error) {
      console.log("⚠️ Reverse geocode failed, using fallback:", error.message);

      setAddress(`Location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
    }
  };

  // 🌐 WEB LOCATION
  const getWebLocation = () =>
    new Promise((resolve, reject) => {
      console.log("🌍 Browser geolocation started");

      if (!navigator.geolocation) {
        console.log("❌ Browser does not support geolocation");
        setErrorMsg("Geolocation not supported");
        setLoading(false);
        reject();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          console.log("🌐 Web coordinates:", latitude, longitude);

          setLatitude(latitude);
          setLongitude(longitude);

          try {
            console.log("🌍 Calling OpenStreetMap API...");
            const r = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            );
            const d = await r.json();

            console.log("🏠 Web address:", d.display_name);
            setAddress(d.display_name);
          } catch (err) {
            console.log("⚠️ Web geocoding failed:", err);
            setAddress(
              `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            );
          }

          setLoading(false);
          resolve();
        },
        (err) => {
          console.log("❌ Web geolocation error:", err);
          setErrorMsg(err.message);
          setLoading(false);
          reject(err);
        },
      );
    });

  // 📏 DISTANCE
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    console.log("📐 Calculating distance...");
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    const distance = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    console.log("📏 Distance (km):", distance);
    return distance;
  };

  return {
    latitude,
    longitude,
    address,
    loading,
    errorMsg,
    permission,
    isWeb,
    hasCoordinates: latitude !== null && longitude !== null,
    refetch: () => {
      console.log("🔄 Manual refetch triggered");
      getLocation(isWeb);
    },
    calculateDistance,
  };
}
