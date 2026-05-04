import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function FixScreen() {
  const tickets = [
    { id: '1', title: 'Leaking Tap', status: 'In Progress', date: '2h ago', icon: 'water', color: '#3498db' },
    { id: '2', title: 'WiFi Connectivity', status: 'Assigned', date: '5h ago', icon: 'wifi', color: '#e67e22' },
  ];

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Room 302</Text>
          <Text style={styles.titleText}>Maintenance Fix</Text>
        </View>

        <View style={styles.radarCard}>
          <Text style={styles.cardTitle}>Current Ticket</Text>
          <Text style={styles.ticketMainTitle}>Leaking Tap - Bathroom</Text>
          <View style={styles.timeline}>
             <View style={styles.step}><View style={[styles.dot, styles.activeDot]} /><Text style={styles.label}>Reported</Text></View>
             <View style={styles.line} />
             <View style={styles.step}><View style={[styles.dot, styles.activeDot]} /><Text style={styles.label}>Assigned</Text></View>
             <View style={styles.line} />
             <View style={styles.step}><View style={styles.dot} /><Text style={styles.label}>Fixing</Text></View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>History</Text>
        {tickets.map(t => (
          <View key={t.id} style={styles.ticketCard}>
            <Ionicons name={t.icon as any} size={20} color={t.color} />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>{t.title}</Text>
              <Text style={{ color: '#94a3b8', fontSize: 12 }}>{t.date}</Text>
            </View>
            <Text style={{ color: t.color, fontSize: 12, fontWeight: 'bold' }}>{t.status}</Text>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 60 },
  header: { marginBottom: 30 },
  welcomeText: { color: '#94a3b8', fontSize: 14 },
  titleText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  radarCard: { backgroundColor: '#1e293b', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#334155' },
  cardTitle: { color: '#6366f1', fontSize: 10, fontWeight: 'bold' },
  ticketMainTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
  timeline: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  step: { alignItems: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#334155' },
  activeDot: { backgroundColor: '#6366f1' },
  label: { color: '#64748b', fontSize: 10, marginTop: 5 },
  line: { flex: 1, height: 2, backgroundColor: '#334155', marginTop: -15 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 30, marginBottom: 15 },
  ticketCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', padding: 15, borderRadius: 12, marginBottom: 10 }
});
