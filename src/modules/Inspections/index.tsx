import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../theme/theme';

export default function Inspections() {
  return <View style={styles.container}><Text style={styles.title}>Inspections</Text><Text style={styles.subtitle}>Your saved site checks</Text><View style={styles.empty}><Text style={styles.emptyTitle}>Inspection history</Text><Text style={styles.emptyText}>Your inspections will appear here when the inspection workflow is added.</Text></View></View>;
}

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.background, flex: 1, padding: theme.spacing.md },
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '800', marginTop: theme.spacing.md },
  subtitle: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 5 },
  empty: { alignItems: 'center', backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, marginTop: theme.spacing.lg, padding: theme.spacing.lg },
  emptyTitle: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: '700' },
  emptyText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: theme.spacing.sm, textAlign: 'center' },
});
