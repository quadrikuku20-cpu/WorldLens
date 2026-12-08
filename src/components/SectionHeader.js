import { StyleSheet, Text, View } from "react-native";

// count is optional: for example count={37} shows "States (37)"
export default function SectionHeader({ title, count }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {count !== undefined ? <Text style={styles.count}>({count})</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 24,
    marginBottom: 10,
  },
  title: { fontSize: 16, fontWeight: "bold", color: "#1F2933" },
  count: { fontSize: 13, color: "#6B7280", marginLeft: 8 },
});
