import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

// small = true gives a compact spinner for use inside one section
export default function LoadingSpinner({ message = 'Loading...', small = false }) {
  return (
    <View style={[styles.container, small && styles.containerSmall]}>
      <ActivityIndicator size={small ? 'small' : 'large'} color="#1F5FA8" />
      {!small ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  containerSmall: { padding: 8 },
  message: { marginTop: 12, fontSize: 14, color: '#6B7280' },
});