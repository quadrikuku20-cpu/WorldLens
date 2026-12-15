import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import useApiData from '../hooks/useApiData';
import { searchCountries, getCountriesByRegion } from '../services/countriesService';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function CountryListScreen({ route, navigation }) {
  // The Home screen sends either a search text (query) or a region
  const { query, region } = route.params;

  // Fetch whichever one we were given, and fetch again if either value changes
  const { data, loading, error, refetch } = useApiData(
    () => (query ? searchCountries(query) : getCountriesByRegion(region)),
    [query, region]
  );

  // Sort A to Z by name (copy the array first so we don't change the original)
  const countries = data ? [...data].sort((a, b) => a.name.localeCompare(b.name)) : [];

  if (loading) {
    return (
      <View style={styles.center}>
        <LoadingSpinner message="Loading countries..." />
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
    <FlatList
      data={countries}
      // The 3-letter country code is unique for each row
      keyExtractor={(item) => item.code}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <Text style={styles.count}>
          {countries.length} {countries.length === 1 ? 'result' : 'results'}
        </Text>
      }
      // Shown only when the list is empty (for example, a search with no matches)
      ListEmptyComponent={<Text style={styles.message}>No countries found. Try another name.</Text>}
      renderItem={({ item }) => (
        <CountryCard
          country={item}
          onPress={() => navigation.navigate('CountryProfile', { name: item.name })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, backgroundColor: '#FFFFFF', flexGrow: 1 },
  center: { flex: 1, justifyContent: 'center', backgroundColor: '#FFFFFF' },
  message: { marginTop: 12, fontSize: 14, color: '#6B7280', textAlign: 'center' },
  count: { fontSize: 13, color: '#6B7280', marginBottom: 12 },
});
