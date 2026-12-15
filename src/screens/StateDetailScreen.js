import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useApiData from '../hooks/useApiData';
import { getCities } from '../services/locationService';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function StateDetailScreen({ route }) {
  // The state name and the country arrive from the profile screen
  const { stateName, country } = route.params;
  // filter holds the text typed in the "Filter cities" box
  const [filter, setFilter] = useState('');

  const { data, loading, error, refetch } = useApiData(
    () => getCities(country, stateName),
    [country, stateName]
  );

  // Keep only the cities that contain the typed text (ignoring upper and lower case)
  const cities = (data ?? []).filter((city) => city.toLowerCase().includes(filter.toLowerCase()));

  if (loading) {
    return (
      <View style={styles.center}>
        <LoadingSpinner />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <ErrorMessage message={error} onRetry={refetch} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={stateName} subtitle={country} />

      <View style={styles.filterWrap}>
        <SearchBar value={filter} onChangeText={setFilter} placeholder="Filter cities..." />
      </View>

      <FlatList
        data={cities}
        // Two cities can share a name, so the index is added to keep keys unique
        keyExtractor={(item, index) => `${item}-${index}`}
        ListEmptyComponent={<Text style={styles.muted}>No cities found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Ionicons name="location-outline" size={18} color="#1F5FA8" />
            <Text style={styles.city}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', backgroundColor: '#FFFFFF' },
  muted: { fontSize: 13, color: '#6B7280' },
  filterWrap: { marginVertical: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C9CED6',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  city: { marginLeft: 10, fontSize: 15, fontWeight: 'bold', color: '#1F2933' },
});
