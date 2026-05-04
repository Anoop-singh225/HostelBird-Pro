import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function RewardsScreen() {
  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.titleText}>Bird Coins</Text>
        <Text style={styles.balance}>2,450 🐦</Text>
        <View style={styles.referCard}>
          <Text style={styles.referTitle}>Refer & Earn ₹500</Text>
          <Text style={styles.code}>ANOOP100</Text>
          <TouchableOpacity style={styles.shareBtn}><Text style={styles.shareText}>Invite Friends</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 60 },
  titleText: { color: '#94a3b8', fontSize: 16 },
  balance: { color: '#fff', fontSize: 40, fontWeight: 'bold', marginVertical: 10 },
  referCard: { backgroundColor: '#6366f1', padding: 25, borderRadius: 20, marginTop: 20 },
  referTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  code: { color: '#fff', fontSize: 24, letterSpacing: 5, marginVertical: 15, fontWeight: 'bold' },
  shareBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 12, alignItems: 'center' },
  shareText: { color: '#6366f1', fontWeight: 'bold' }
});
