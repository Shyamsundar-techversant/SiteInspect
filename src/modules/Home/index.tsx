import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme/theme';
import styles from './style';

const recentInspections = [
  { site: 'Block B', status: 'Not safe', time: 'Today 10:30', tone: 'warning' },
  { site: 'Block C', status: 'Safe', time: 'Today 08:40', tone: 'success' },
  {
    site: 'Block A, Level 1',
    status: 'Safe',
    time: 'Yesterday 14:05',
    tone: 'success',
  },
  {
    site: 'Car park',
    status: 'Not safe',
    time: 'Yesterday 11:30',
    tone: 'warning',
  },
] as const;

export default function Home() {
  const { user } = useAuth();
  const firstName = user?.firstName || 'Emily';
  const initials = `${user?.firstName?.[0] || 'E'}${
    user?.lastName?.[0] || 'J'
  }`;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>{firstName}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.inProgress}>2</Text>
            <Text style={styles.statLabel}>In progress</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.submitted}>12</Text>
            <Text style={styles.statLabel}>Submitted</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" style={styles.startButton}>
          <Ionicons color={theme.colors.surface} name="add" size={18} />
          <Text style={styles.startText}>Start new inspection</Text>
        </Pressable>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <Pressable>
            <Text style={styles.seeAll}>See all</Text>
          </Pressable>
        </View>
        {recentInspections.map(item => (
          <View key={item.site} style={styles.recentRow}>
            <View style={styles.imagePlaceholder}>
              <Ionicons color="#52647B" name="image-outline" size={18} />
            </View>
            <View style={styles.recentDetails}>
              <Text style={styles.site}>{item.site}</Text>
              <Text
                style={[
                  styles.status,
                  item.tone === 'warning'
                    ? styles.warningText
                    : styles.successText,
                ]}
              >
                {item.status}
                <Text style={styles.time}> • {item.time}</Text>
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
