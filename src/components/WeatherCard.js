import { Text, View } from "react-native";
import { weatherDescription } from "../utils/formatters";

// weather = { temperature, humidity, windSpeed, code }
export default function WeatherCard({ weather }) {
  return (
    <View>
      <Text>{weather.temperature}°C</Text>
      <Text>{weatherDescription(weather.code)}</Text>
      <Text>Wind {weather.windSpeed} km/h</Text>
      <Text>Humidity {weather.humidity}%</Text>
    </View>
  );
}
