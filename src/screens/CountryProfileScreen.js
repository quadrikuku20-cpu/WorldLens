import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useCountryProfile from '../hooks/useCountryProfile';
import useFavorites from '../hooks/useFavorites';
import { formatPopulation, formatArea } from '../utils/formatters';
import Header from '../components/Header';
import SectionHeader from '../components/SectionHeader';
import InfoCard from '../components/InfoCard';
import InfoRow from '../components/InfoRow';
import WeatherCard from '../components/WeatherCard';
import RegionChip from '../components/RegionChip';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

// One section of the page: a title, then a spinner, an error with retry, or the content.
// Each section has its own state, so one failing API never breaks the whole page.
function Section({ title, count, loading, error, onRetry, children }) {
  return (
    <View>
      <SectionHeader title={title} count={count} />
      {loading ? (
        <LoadingSpinner small />
      ) : error ? (
        <ErrorMessage message={error} onRetry={onRetry} />
      ) : (
        children
      )}
    </View>
  );
}

export default function CountryProfileScreen({ route, navigation }) {
  // The country name arrives from the list screen (or from a neighbor chip)
  const { name } = route.params;
  const { country, wiki, weather, leaders, states, neighbors } = useCountryProfile(name);
  const { toggleFavorite, isFavorite } = useFavorites();
  const info = country.data;

  // The main country details must load first
  if (country.loading) {
    return (
      <View style={styles.center}>
        <LoadingSpinner />
      </View>
    );
  }
  if (country.error || !info) {
    return (
      <View style={styles.center}>
        <ErrorMessage message={country.error ?? 'Country not found.'} onRetry={country.refetch} />
      </View>
    );
  }

  const heads = leaders.data;
  // In some countries the president is also the head of government: show one row then
  const sameLeader = heads?.headOfState && heads.headOfState === heads.headOfGovernment;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Hero: flag with a heart to save the country */}
      <View style={styles.hero}>
        {info.flag ? (
          <Image source={{ uri: info.flag }} style={styles.heroFlag} resizeMode="contain" />
        ) : null}
        <TouchableOpacity
          style={styles.heart}
          onPress={() =>
            toggleFavorite({
              code: info.code,
              name: info.name,
              capital: info.capital,
              population: info.population,
              flag: info.flag,
            })
          }
        >
          <Ionicons name={isFavorite(info.code) ? 'heart' : 'heart-outline'} size={24} color="#D64545" />
        </TouchableOpacity>
      </View>

      <Header title={info.name} subtitle={`${info.officialName ?? info.name} \u2022 ${info.region}`} />

      <Section title="About" loading={wiki.loading} error={wiki.error} onRetry={wiki.refetch}>
        {/* Wikipedia's picture is often the flag again, so skip it when the file name says "flag_of" */}
        {wiki.data?.image && !wiki.data.image.toLowerCase().includes('flag_of') ? (
          <Image source={{ uri: wiki.data.image }} style={styles.wikiImage} resizeMode="cover" />
        ) : null}
        <Text style={styles.body}>{wiki.data?.extract ?? 'No description available.'}</Text>
      </Section>

      <Section title="Quick facts">
        <InfoCard>
          <InfoRow label="Capital" value={info.capital} />
          <InfoRow label="Region" value={info.subregion ?? info.region} />
          <InfoRow label="Population" value={formatPopulation(info.population)} />
          <InfoRow label="Area" value={formatArea(info.area)} />
          <InfoRow label="Calling code" value={info.callingCode} />
          <InfoRow label="Timezone" value={info.timezones[0]} />
        </InfoCard>
      </Section>

      <Section title="Leadership" loading={leaders.loading} error={leaders.error} onRetry={leaders.refetch}>
        <InfoCard>
          <InfoRow label={sameLeader ? 'President' : 'Head of state'} value={heads?.headOfState} />
          {heads?.headOfGovernment && !sameLeader ? (
            <InfoRow label="Head of government" value={heads.headOfGovernment} />
          ) : null}
        </InfoCard>
      </Section>

      <Section title="Languages">
        <View style={styles.chipRow}>
          {info.languages.length ? (
            info.languages.map((language) => (
              <View key={language} style={styles.languageChip}>
                <Text style={styles.languageText}>{language}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.muted}>Not available.</Text>
          )}
        </View>
      </Section>

      <Section title="Currency">
        <InfoCard>
          <InfoRow label="Currency" value={info.currencies} />
        </InfoCard>
      </Section>

      <Section
        title={`Weather in ${info.capital}`}
        loading={weather.loading}
        error={weather.error}
        onRetry={weather.refetch}
      >
        {weather.data ? <WeatherCard weather={weather.data} /> : <Text style={styles.muted}>Not available.</Text>}
      </Section>

      <Section
        title="States and provinces"
        count={states.data?.length}
        loading={states.loading}
        error={states.error}
        onRetry={states.refetch}
      >
        {states.data && states.data.length ? (
          <View style={styles.chipRow}>
            {states.data.map((state) => (
              <RegionChip
                key={state.name}
                label={state.name}
                // Open the state screen and pass the state name and the country
                onPress={() => navigation.navigate('StateDetail', { stateName: state.name, country: name })}
              />
            ))}
          </View>
        ) : (
          <Text style={styles.muted}>Not available.</Text>
        )}
      </Section>

      <Section title="Neighbors" loading={neighbors.loading} error={neighbors.error} onRetry={neighbors.refetch}>
        {neighbors.data && neighbors.data.length ? (
          <View style={styles.chipRow}>
            {neighbors.data.map((neighbor) => (
              <RegionChip
                key={neighbor.code}
                label={neighbor.name}
                // push opens another profile on top, so Back returns to this country
                onPress={() => navigation.push('CountryProfile', { name: neighbor.name })}
              />
            ))}
          </View>
        ) : (
          <Text style={styles.muted}>No land borders.</Text>
        )}
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 48, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', backgroundColor: '#FFFFFF' },
  hero: {
    height: 170,
    backgroundColor: '#EEF0F3',
    borderRadius: 12,
    marginBottom: 8,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#C9CED6',
  },
  heroFlag: { width: '100%', height: '100%' },
  // The heart sits on top of the flag in the corner (absolute positioning)
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
  },
  body: { fontSize: 14, color: '#1F2933', lineHeight: 20 },
  muted: { fontSize: 13, color: '#6B7280' },
  wikiImage: { width: '100%', height: 160, borderRadius: 12, marginBottom: 10 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  // Language labels are not pressable, so they use a plain View instead of RegionChip
  languageChip: {
    borderWidth: 1,
    borderColor: '#C9CED6',
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  languageText: { fontSize: 13, color: '#1F2933' },
});
