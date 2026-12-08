import { StyleSheet, Text, View } from "react-native";

// title is optional: when given, it shows in bold at the top of the card
export default function InfoCard({ title, children }) {
  return (
    <View style={styles.card}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#C9CED6",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1F2933",
    marginBottom: 8,
  },
});
