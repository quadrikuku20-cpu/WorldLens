import { StyleSheet, View } from "react-native";

// A box that holds whatever is placed inside it (children)
export default function InfoCard({ children }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#C9CED6",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
});
