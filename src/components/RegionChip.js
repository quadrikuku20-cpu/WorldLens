
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

// A pressable label
export default function RegionChip({ label, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{label}</Text>
    </TouchableOpacity>
  );
}
