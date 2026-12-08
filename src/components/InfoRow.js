import { Text, View } from "react-native";

// One fact: a label and its value
export default function InfoRow({ label, value }) {
  return (
    <View>
      <Text>{label}</Text>
      <Text>{value}</Text>
    </View>
  );
}
