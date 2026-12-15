import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import useFavorites from '../hooks/useFavorites';
import Header from '../components/Header';
import CountryCard from '../components/CountryCard';

export default function FavoritesScreen({ navigation }) {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <View style={styles.container}>
      <Header title="Favorites" />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.code}
        // Shown when nothing is saved yet
        ListEmptyComponent={
          <Text style={styles.muted}>No favorites yet. Tap the heart on a country to save it.</Text>
        }
        renderItem={({ item }) => (
          <CountryCard
            country={item}
            // Favorites is a different tab, so we go to Explore and then to the profile screen
            onPress={() =>
              navigation.navigate('Explore', { screen: 'CountryProfile', params: { name: item.name } })
            }
            // Every country in this list is a favorite, and the heart removes it
            isFavorite
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 56, backgroundColor: '#FFFFFF' },
  muted: { fontSize: 13, color: '#6B7280' },
});
