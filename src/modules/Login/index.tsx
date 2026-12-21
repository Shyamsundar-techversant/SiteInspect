import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { loginUser } from '../../services/Api';
import { theme } from '../../theme/theme';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const submit = async () => {
    setLoading(true); setError('');
    try {
      await loginUser(username.trim(), password);
      setLoggedIn(true);
    } catch {
      setError('Username or password is wrong');
    } finally {
      setLoading(false);
    }
  };

  return <View style={styles.container}><View style={styles.card}>
    <View style={styles.logo}><Ionicons name="checkmark" color={theme.colors.surface} size={25} /></View>
    <Text style={styles.title}>SiteCheck</Text>
    <Text style={styles.subtitle}>Log in to start your inspections</Text>
    {loggedIn && <View style={styles.success}><Text style={styles.successTitle}>You are logged in</Text><Text style={styles.successText}>Ready to start your inspections.</Text></View>}
    {!!error && <View style={styles.error}><Ionicons color={theme.colors.error} name="alert-circle-outline" size={16} /><View><Text style={styles.errorTitle}>{error}</Text><Text style={styles.errorText}>Check them and try again.</Text></View></View>}
    <Text style={styles.label}>Username</Text>
    <TextInput autoCapitalize="none" autoCorrect={false} placeholder="Enter username" placeholderTextColor={theme.colors.textMuted} value={username} onChangeText={setUsername} style={styles.input} />
    <Text style={styles.label}>Password</Text>
    <View style={styles.passwordField}><TextInput autoCapitalize="none" autoCorrect={false} placeholder="Enter Password" placeholderTextColor={theme.colors.textMuted} secureTextEntry={!showPassword} value={password} onChangeText={setPassword} style={styles.passwordInput} /><Pressable accessibilityLabel={showPassword ? 'Hide password' : 'Show password'} onPress={() => setShowPassword(current => !current)}><Ionicons color={theme.colors.textMuted} name={showPassword ? 'eye' : 'eye-off'} size={20} /></Pressable></View>
    {loading ? <ActivityIndicator color={theme.colors.primary} style={styles.loader} /> : <Pressable accessibilityRole="button" onPress={submit} style={styles.button}><Text style={styles.buttonText}>Log in</Text></Pressable>}
  </View></View>;
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', backgroundColor: theme.colors.background, flex: 1, justifyContent: 'center', padding: theme.spacing.md },
  card: { backgroundColor: theme.colors.surface, borderColor: theme.colors.cardBorder, borderRadius: theme.radius.lg, borderWidth: 7, minHeight: 610, padding: theme.spacing.md, width: '100%' },
  logo: { alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: theme.radius.md, height: 42, justifyContent: 'center', marginTop: 52, width: 42 },
  title: { color: theme.colors.text, fontSize: 22, fontWeight: '800', marginTop: 14 },
  subtitle: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 12 },
  label: { color: theme.colors.text, fontSize: theme.fontSize.xs, fontWeight: '700', marginTop: 28 },
  input: { borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, color: theme.colors.text, height: 48, marginTop: 7, paddingHorizontal: 12 },
  passwordField: { alignItems: 'center', borderColor: theme.colors.border, borderRadius: theme.radius.sm, borderWidth: 1, flexDirection: 'row', height: 48, marginTop: 7, paddingRight: 12 },
  passwordInput: { color: theme.colors.text, flex: 1, height: 48, paddingHorizontal: 12 },
  button: { alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: theme.radius.sm, height: 48, justifyContent: 'center', marginTop: 20 },
  buttonText: { color: theme.colors.surface, fontSize: theme.fontSize.sm, fontWeight: '800' },
  error: { alignItems: 'flex-start', backgroundColor: theme.colors.errorBackground, borderColor: theme.colors.errorBorder, borderRadius: theme.radius.sm, borderWidth: 1, flexDirection: 'row', gap: 10, marginTop: 20, padding: 10 },
  errorTitle: { color: theme.colors.error, fontSize: theme.fontSize.xs, fontWeight: '700' },
  errorText: { color: theme.colors.error, fontSize: theme.fontSize.xs, marginTop: 6 },
  success: { backgroundColor: '#ECFDF3', borderRadius: theme.radius.sm, marginTop: 20, padding: 10 },
  successTitle: { color: '#067647', fontSize: theme.fontSize.xs, fontWeight: '700' },
  successText: { color: '#067647', fontSize: theme.fontSize.xs, marginTop: 6 },
  loader: { height: 48, marginTop: 20 },
});
