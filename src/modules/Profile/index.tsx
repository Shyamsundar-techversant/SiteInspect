import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme/theme';

export default function Profile() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const initials = `${user?.firstName?.[0] || 'E'}${user?.lastName?.[0] || 'J'}`;

  const logout = async () => {
    setLoading(true);
    await signOut();
  };

  return <View style={styles.container}><Text style={styles.title}>Profile</Text><Text style={styles.subtitle}>Your account</Text><View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View><Text style={styles.name}>{user?.firstName} {user?.lastName}</Text><Text style={styles.username}>@{user?.username}</Text><Text style={styles.email}>{user?.email}</Text></View><Pressable accessibilityRole="button" disabled={loading} onPress={logout} style={[styles.logout, loading && styles.disabled]}>{loading ? <ActivityIndicator color={theme.colors.error} /> : <Text style={styles.logoutText}>Log out</Text>}</Pressable></View>;
}

const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.background, flex: 1, padding: theme.spacing.md },
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '800', marginTop: theme.spacing.md },
  subtitle: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 5 },
  profileCard: { alignItems: 'center', backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, marginTop: theme.spacing.lg, padding: theme.spacing.lg },
  avatar: { alignItems: 'center', backgroundColor: theme.colors.avatarBackground, borderRadius: 32, height: 64, justifyContent: 'center', width: 64 },
  avatarText: { color: theme.colors.primary, fontSize: theme.fontSize.lg, fontWeight: '800' },
  name: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: '800', marginTop: theme.spacing.md },
  username: { color: theme.colors.primary, fontSize: theme.fontSize.sm, marginTop: 5 },
  email: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: theme.spacing.sm },
  logout: { alignItems: 'center', borderColor: theme.colors.error, borderRadius: theme.radius.sm, borderWidth: 1, height: 48, justifyContent: 'center', marginTop: theme.spacing.lg },
  logoutText: { color: theme.colors.error, fontSize: theme.fontSize.sm, fontWeight: '800' },
  disabled: { opacity: 0.5 },
});
