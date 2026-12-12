
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// selected = true shows the chip as filled
export default function RegionChip({ label, selected = false, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>
        {label}
      </Text>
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
  chipSelected: {
    backgroundColor: '#1F5FA8',
    borderColor: '#1F5FA8',
  },
  text: {
    fontSize: 13,
    color: '#1F2933',
  },
  textSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
