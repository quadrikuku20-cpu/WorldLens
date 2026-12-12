import React from 'react';
import { ActivityIndicator } from 'react-native';

// Spinner shown while data is loading
export default function LoadingSpinner() {
  return <ActivityIndicator size="large" />;
}