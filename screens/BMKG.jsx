import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, RefreshControl, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GempaCard } from '../component/card.jsx';

export default function GempaScreen() {
  const [infoGempa, setInfoGempa] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const response = await fetch('https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.json');
      const data = await response.json();
      setInfoGempa(data.Infogempa.gempa);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => { fetchData(); }, []);

//   const onRefresh = async () => {
//     setRefreshing(true);
//     await fetchData();
//     setRefreshing(false);
//   };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>Gempa Dirasakan</Text>
        <Text style={styles.subtitle}>Data BMKG terkini</Text>
      </View>

      {infoGempa ? (
        <ScrollView
          contentContainerStyle={styles.list}
          
        >
          {infoGempa.map((g) => (
            <GempaCard key={g.DateTime} item={g} />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#17a65b" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fe' },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: '800', color: '#1a1a1a' },
  subtitle: { fontSize: 13, color: '#8e8e93', marginTop: 2 },
  list: { padding: 16, paddingTop: 8 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
