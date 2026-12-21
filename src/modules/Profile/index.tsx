import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme/theme';
import styles from './style';

export default function Profile() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const initials = `${user?.firstName?.[0] || 'E'}${
    user?.lastName?.[0] || 'J'
  }`;

  const logout = async () => {
    setLoading(true);
    await signOut();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your account</Text>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.username}>@{user?.username}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        disabled={loading}
        onPress={logout}
        style={[styles.logout, loading && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator color={theme.colors.error} />
        ) : (
          <Text style={styles.logoutText}>Log out</Text>
        )}
      </Pressable>
    </View>
  );
}
