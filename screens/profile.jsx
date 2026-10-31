import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function Profile() {
  const [saved, setSaved] = useState(false);
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.cardContainer}>
        <LinearGradient
          colors={['#17a65b', '#007f3d']}
          start={{ x: 0.1, y: 0.2 }}
          end={{ x: 0.8, y: 0.9 }}
          style={styles.headerGradient}
        />

        <View style={styles.profileSection}>
          <Image
            source={require('../assets/ava.png')}
            style={styles.avatarImage}
          />
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={styles.followButton}
              onPress={() => Linking.openURL('https://twitter.com/raka_alfrezi')}
            >
              <Text style={styles.followButtonText}>
                Follow
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.saveButton}
              accessibilityRole="button"
              accessibilityLabel="Simpan profil"
              onPress={() => setSaved((v) => !v)}
            >
              <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={16} color="#333" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.nameSection}>
          <Text style={styles.fullName}>Raka Alfarezi</Text>
          <Text style={styles.username}>@raka_alfrezi</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={styles.statIconHeader}>
              <Ionicons name="star" size={18} color="#000" />
              <Text style={styles.statValue}>4.9</Text>
            </View>
            <Text style={styles.statLabel}>Rating</Text>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statIconHeader}>
              <Ionicons name="newspaper-outline" size={20} color="#000" />
              <Text style={styles.statValue}>25</Text>
            </View>
            <Text style={styles.statLabel}>Posts</Text>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statIconHeader}>
              <Ionicons name="person-outline" size={18} color="#000" />
              <Text style={styles.statValue}>12.4K</Text>
            </View>
            <Text style={styles.statLabel}>Followers</Text> 
          </View>
        </View>

        <TouchableOpacity
          style={styles.contactButton}
          accessibilityRole="button"
          accessibilityLabel="Hubungi via email"
          onPress={() => Linking.openURL('mailto:raka@myapp.dev')}
        >
          <View style={styles.arrowIconBackground}>
            <Ionicons name="arrow-forward" size={14} color="#000" />
          </View>
          <Text style={styles.contactButtonText}>Get in Touch</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#eee',
  },
  screen: {
    flexGrow: 1,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  cardContainer: {
    backgroundColor: '#fff',
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    padding: 15,
    paddingBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },

  headerGradient: {
    width: '100%',
    height: 110,
    borderRadius: 20,
    marginBottom: -45,
  },

  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    marginBottom: 10,
  },

  avatarImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#f5f5f5',
  },

  actionButtonsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 5,
    marginTop: 60,
  },

  followButton: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 70,
    alignItems: 'center',
  },

  followButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  
  saveButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#e1e1e1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  nameSection: {
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  fullName: {
    fontSize: 18,
    color: '#000',
    fontWeight: '600',
    marginBottom: 2,
  },
  username: {
    fontSize: 13,
    color: '#888',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 5,
    marginBottom: 20,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 30,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIconHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 7,
  },
  statValue: {
    fontSize: 18,
    color: '#000',
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },

  contactButton: {
    backgroundColor: '#111',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    padding: 6,
    height: 50,
    marginHorizontal: 10,
  },
  arrowIconBackground: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 6,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'none',
  },
});