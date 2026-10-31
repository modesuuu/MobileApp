import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const magColor = (m) => {
  const v = parseFloat(m);
  if (v >= 6) return '#ff5a5f';
  if (v >= 5) return '#ff9f43';
  return '#17a65b';
};

export function GempaCard({ item }) {
  const color = magColor(item.Magnitude);
  return (
    <View style={styles.card}>
      <View style={[styles.badge, { backgroundColor: color }]}>
        <Text style={styles.badgeNum}>{item.Magnitude}</Text>
        <Text style={styles.badgeLabel}>M</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.wilayah} numberOfLines={2}>{item.Wilayah}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={13} color="#8e8e93" />
          <Text style={styles.meta}>{item.Tanggal} • {item.Jam}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="arrow-down-outline" size={13} color="#8e8e93" />
          <Text style={styles.meta}>{item.Kedalaman}</Text>
          <Ionicons name="location-outline" size={13} color="#8e8e93" style={styles.metaIcon} />
          <Text style={styles.meta}>{item.Coordinates}</Text>
        </View>
        {item.Dirasakan ? (
          <View style={styles.metaRow}>
            <Ionicons name="people-outline" size={13} color="#8e8e93" />
            <Text style={styles.meta} numberOfLines={2}>Dirasakan: {item.Dirasakan}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeNum: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
  },
  badgeLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.85)',
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  wilayah: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  meta: {
    flex: 1,
    fontSize: 12,
    color: '#8e8e93',
    marginLeft: 5,
  },
  metaIcon: {
    marginLeft: 12,
  },
});
