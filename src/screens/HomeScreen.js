import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import RegionChip from '../components/RegionChip';

// The regions shown as chips (same ones the REST Countries API uses)
const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
// Example searches shown in the tip box
const EXAMPLES = ['Nigeria', 'Canada', 'Japan'];

export default function HomeScreen({ navigation }) {
  // query stores the text typed in the search bar
  const [query, setQuery] = useState('');

  // Open the list screen with the search text (ignored when the box is empty)
  const searchCountry = (text) => {
    const cleaned = text.trim();
    if (cleaned.length === 0) return;
    navigation.navigate('CountryList', { query: cleaned });
  };

  // Open the list screen with the chosen region
  const openRegion = (region) => {
    navigation.navigate('CountryList', { region });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.subtitle}>Explore any country in one place</Text>

      <View style={styles.searchWrap}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          onSubmit={() => searchCountry(query)}
        />
      </View>

      <Text style={styles.sectionTitle}>Browse by region</Text>
      <View style={styles.chipRow}>
        {REGIONS.map((region) => (
          <RegionChip key={region} label={region} onPress={() => openRegion(region)} />
        ))}
      </View>

      {/* Tip box with example searches the user can tap */}
      <View style={styles.tipBox}>
        <Text style={styles.tipLabel}>Try searching for</Text>
        <View style={styles.tipRow}>
          {EXAMPLES.map((name) => (
            <TouchableOpacity key={name} onPress={() => searchCountry(name)}>
              <Text style={styles.tipLink}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#FFFFFF', flexGrow: 1 },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 16 },
  searchWrap: { marginBottom: 28 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  // flexWrap moves chips to the next row when the row is full
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 28 },
  tipBox: { backgroundColor: '#DCE8F5', borderRadius: 14, padding: 16 },
  tipLabel: { fontSize: 12, color: '#6B7280', marginBottom: 8 },
  tipRow: { flexDirection: 'row' },
  tipLink: { fontSize: 15, fontWeight: 'bold', color: '#1F5FA8', marginRight: 18 },
});
