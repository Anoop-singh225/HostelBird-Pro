import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AuditScreen() {
  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.titleText}>Room Audit</Text>
        <Text style={styles.subtitle}>Verify inventory within 24h of check-in.</Text>
        <View style={styles.card}>
          <Text style={styles.itemName}>Study Table</Text>
          <TouchableOpacity style={styles.btn}><Ionicons name="camera" size={20} color="#fff" /><Text style={styles.btnText}>Add Evidence</Text></TouchableOpacity>
        </View>
        <View style={styles.card}>
          <Text style={styles.itemName}>Bed Frame</Text>
          <TouchableOpacity style={styles.btn}><Ionicons name="camera" size={20} color="#fff" /><Text style={styles.btnText}>Add Evidence</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 60 },
  titleText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#94a3b8', fontSize: 14, marginBottom: 30 },
  card: { backgroundColor: '#1e293b', padding: 20, borderRadius: 15, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  btn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#6366f1', padding: 10, borderRadius: 10 },
  btnText: { color: '#fff', marginLeft: 5, fontSize: 12 }
});
