import React from 'react';
import { Text } from 'react-native';

// Shows an error message
export default function ErrorMessage({ message }) {
  return <Text>{message}</Text>;
}