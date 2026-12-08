import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { weatherDescription } from "../utils/formatters";

// Pick an icon that matches the weather code from Open-Meteo
function iconForCode(code) {
  if (code === 0) return "sunny-outline";
  if (code <= 3) return "partly-sunny-outline";
  if (code === 45 || code === 48) return "cloud-outline";
  if (code >= 51 && code <= 67) return "rainy-outline";
  if (code >= 71 && code <= 77) return "snow-outline";
  if (code >= 80 && code <= 82) return "rainy-outline";
  if (code >= 95) return "thunderstorm-outline";
  return "cloud-outline";
}

// weather = { temperature, humidity, windSpeed, code }
export default function WeatherCard({ weather }) {
  if (!weather) return null; // nothing to show until weather data arrives

  return (
    <View style={styles.card}>
      <Ionicons name={iconForCode(weather.code)} size={40} color="#F5A623" />
      <View style={styles.main}>
        <Text style={styles.temp}>{weather.temperature}°C</Text>
        <Text style={styles.desc}>{weatherDescription(weather.code)}</Text>
      </View>
      <View>
        <Text style={styles.detail}>Wind {weather.windSpeed} km/h</Text>
        <Text style={styles.detail}>Humidity {weather.humidity}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C9CED6",
    borderRadius: 12,
    padding: 16,
  },
  main: { flex: 1, marginLeft: 14 },
  temp: { fontSize: 28, fontWeight: "bold", color: "#1F2933" },
  desc: { fontSize: 12, color: "#6B7280" },
  detail: {
    fontSize: 11,
    color: "#6B7280",
    textAlign: "right",
    marginBottom: 2,
  },
});
