import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('Hostel');
  const [showFilter, setShowFilter] = useState(false);
  const [location, setLocation] = useState('Manali');

  const suggestions = ['Manali, HP', 'Rishikesh, UK', 'Goa, GA', 'Udaipur, RJ'];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient colors={['#e11d48', '#fb7185']} style={styles.headerHero}>
          <Text style={styles.heroTitle}>Find your next stay</Text>
        </LinearGradient>

        <View style={styles.searchCard}>
          <View style={styles.tabsRow}>
            {['Hostel', 'Co-live', 'Bus'].map(tab => (
              <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.activeTab]}>
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Location</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="location-outline" size={20} color="#64748b" />
              <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="Search by city..." />
            </View>
            <View style={styles.suggestionRow}>
              {suggestions.map(s => (
                <TouchableOpacity key={s} onPress={() => setLocation(s)} style={styles.suggestionChip}>
                  <Text style={styles.suggestionText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.inputLabel}>Check in</Text>
              <View style={styles.inputWrapper}><Text style={styles.dateText}>27 May 2026</Text></View>
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Check out</Text>
              <View style={styles.inputWrapper}><Text style={styles.dateText}>30 May 2026</Text></View>
            </View>
          </View>

          <TouchableOpacity style={styles.inputWrapper} onPress={() => setShowFilter(true)}>
            <Ionicons name="options-outline" size={20} color="#e11d48" />
            <Text style={styles.input}>Add Filters (Amenities, AC...)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.mainBtn}>
            <Text style={styles.mainBtnText}>Let's Start</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Stay. <Text style={{color: '#e11d48'}}>Explore.</Text> Belong.</Text>
          <Text style={styles.infoSubtitle}>Premium Hostels across India with verified community.</Text>
        </View>
      </ScrollView>

      <Modal visible={showFilter} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Smart Filters</Text>
              <TouchableOpacity onPress={() => setShowFilter(false)}><Ionicons name="close" size={24} color="#000" /></TouchableOpacity>
            </View>
            <Text style={styles.filterSectionTitle}>Amenities</Text>
            <View style={styles.filterOptions}>
              {['WiFi', 'AC', 'Workstation', 'Cafe'].map(f => <TouchableOpacity key={f} style={styles.filterChip}><Text>{f}</Text></TouchableOpacity>)}
            </View>
            <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilter(false)}>
              <Text style={styles.applyBtnText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 40 },
  headerHero: { height: 180, justifyContent: 'center', padding: 25 },
  heroTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  searchCard: { margin: 20, marginTop: -30, backgroundColor: '#fff', borderRadius: 20, padding: 20, elevation: 8 },
  tabsRow: { flexDirection: 'row', backgroundColor: '#f1f5f9', borderRadius: 10, padding: 4, marginBottom: 15 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  activeTab: { backgroundColor: '#e11d48' },
  tabText: { color: '#64748b', fontWeight: 'bold', fontSize: 12 },
  activeTabText: { color: '#fff' },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 10, color: '#64748b', fontWeight: 'bold', marginBottom: 4 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  input: { flex: 1, marginLeft: 10, color: '#0f172a', fontSize: 14 },
  row: { flexDirection: 'row' },
  dateText: { color: '#0f172a', fontSize: 14 },
  suggestionRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 5 },
  suggestionChip: { backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 15, marginRight: 6, marginBottom: 6 },
  suggestionText: { fontSize: 10, color: '#6366f1' },
  mainBtn: { backgroundColor: '#e11d48', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  mainBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  infoSection: { padding: 20, alignItems: 'center' },
  infoTitle: { fontSize: 20, fontWeight: 'bold' },
  infoSubtitle: { textAlign: 'center', color: '#64748b', fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20, height: height * 0.5 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold' },
  filterSectionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  filterOptions: { flexDirection: 'row', flexWrap: 'wrap' },
  filterChip: { backgroundColor: '#f1f5f9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, marginRight: 8, marginBottom: 8 },
  applyBtn: { backgroundColor: '#e11d48', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 'auto' },
  applyBtnText: { color: '#fff', fontWeight: 'bold' }
});
