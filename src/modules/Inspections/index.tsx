import React from 'react';
import { Text, View } from 'react-native';
import styles from './style';

export default function Inspections() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inspections</Text>
      <Text style={styles.subtitle}>Your saved site checks</Text>
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Inspection history</Text>
        <Text style={styles.emptyText}>
          Your inspections will appear here when the inspection workflow is
          added.
        </Text>
      </View>
    </View>
  );
}
