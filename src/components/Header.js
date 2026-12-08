import { StyleSheet, Text, View } from "react-native";

// Title with optional smaller text underneath
export default function Header({ title, subtitle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 12 },
  title: { fontSize: 26, fontWeight: "bold", color: "#1F2933" },
  subtitle: { fontSize: 14, color: "#6B7280", marginTop: 4 },
});
