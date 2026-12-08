import { Text, TouchableOpacity } from 'react-native';

// A pressable label
export default function RegionChip({ label, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{label}</Text>
    </TouchableOpacity>
  );
}