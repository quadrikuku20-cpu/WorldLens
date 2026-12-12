import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

// country = { name, capital, population, flag }
export default function CountryCard({ country, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{country.name}</Text>
    </TouchableOpacity>
  );
}
