
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// A pressable label shaped like a pill
export default function RegionChip({ label, onPress }) {
  return (
    <TouchableOpacity style={styles.chip} onPress={onPress}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: '#C9CED6',
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  text: { fontSize: 13, color: '#1F2933' },
});
