import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme/theme';

const recentInspections = [
  { site: 'Block B', status: 'Not safe', time: 'Today 10:30', tone: 'warning' },
  { site: 'Block C', status: 'Safe', time: 'Today 08:40', tone: 'success' },
  { site: 'Block A, Level 1', status: 'Safe', time: 'Yesterday 14:05', tone: 'success' },
  { site: 'Car park', status: 'Not safe', time: 'Yesterday 11:30', tone: 'warning' },
] as const;

export default function Home() {
  const { user } = useAuth();
  const firstName = user?.firstName || 'Emily';
  const initials = `${user?.firstName?.[0] || 'E'}${user?.lastName?.[0] || 'J'}`;

  return <SafeAreaView style={styles.container} edges={['top', 'bottom']}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.header}><View><Text style={styles.greeting}>Good morning,</Text><Text style={styles.name}>{firstName}</Text></View><View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View></View>
    <View style={styles.stats}><View style={styles.stat}><Text style={styles.inProgress}>2</Text><Text style={styles.statLabel}>In progress</Text></View><View style={styles.stat}><Text style={styles.submitted}>12</Text><Text style={styles.statLabel}>Submitted</Text></View></View>
    <Pressable accessibilityRole="button" style={styles.startButton}><Ionicons color={theme.colors.surface} name="add" size={18} /><Text style={styles.startText}>Start new inspection</Text></Pressable>
    <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Recent</Text><Pressable><Text style={styles.seeAll}>See all</Text></Pressable></View>
    {recentInspections.map(item => <View key={item.site} style={styles.recentRow}><View style={styles.imagePlaceholder}><Ionicons color="#52647B" name="image-outline" size={18} /></View><View style={styles.recentDetails}><Text style={styles.site}>{item.site}</Text><Text style={[styles.status, item.tone === 'warning' ? styles.warningText : styles.successText]}>{item.status}<Text style={styles.time}> • {item.time}</Text></Text></View></View>)}
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.background, flex: 1 },
  content: { padding: theme.spacing.md },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  greeting: { color: theme.colors.textMuted, fontSize: 11 },
  name: { color: theme.colors.text, fontSize: 18, fontWeight: '800', marginTop: 2 },
  avatar: { alignItems: 'center', backgroundColor: theme.colors.avatarBackground, borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
  avatarText: { color: theme.colors.primary, fontSize: 11, fontWeight: '800' },
  stats: { flexDirection: 'row', gap: theme.spacing.sm, marginTop: 20 },
  stat: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, flex: 1, padding: 10 },
  inProgress: { color: theme.colors.warning, fontSize: 18, fontWeight: '800' },
  submitted: { color: theme.colors.success, fontSize: 18, fontWeight: '800' },
  statLabel: { color: theme.colors.textMuted, fontSize: 10, marginTop: 2 },
  startButton: { alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: theme.radius.sm, flexDirection: 'row', height: 46, justifyContent: 'center', marginTop: 14 },
  startText: { color: theme.colors.surface, fontSize: 12, fontWeight: '800', marginLeft: 4 },
  sectionHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  sectionTitle: { color: theme.colors.text, fontSize: 14, fontWeight: '800' },
  seeAll: { color: theme.colors.primary, fontSize: 10, fontWeight: '700' },
  recentRow: { alignItems: 'center', backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, flexDirection: 'row', marginTop: 9, minHeight: 50, padding: 8 },
  imagePlaceholder: { alignItems: 'center', backgroundColor: '#CAD5E4', borderRadius: 7, height: 34, justifyContent: 'center', width: 34 },
  recentDetails: { marginLeft: 9 },
  site: { color: theme.colors.text, fontSize: 12, fontWeight: '700' },
  status: { fontSize: 9, marginTop: 3 },
  warningText: { color: theme.colors.warning },
  successText: { color: theme.colors.success },
  time: { color: theme.colors.textMuted },
});
