import { StyleSheet, Text, View } from "react-native";

// The value can be text, a number, a list (like languages), or missing
function formatValue(value) {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "N/A";
  if (value === null || value === undefined || value === "") return "N/A";
  return String(value);
}

// One fact: a label and its value
export default function InfoRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{formatValue(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Label on the left, value on the right
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  label: { fontSize: 13, color: "#6B7280" },
  value: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1F2933",
    flexShrink: 1,
    textAlign: "right",
    marginLeft: 12,
  },
});
