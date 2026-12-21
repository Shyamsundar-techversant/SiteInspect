import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import storage from '../../handler/Storage';
import { saveToken } from '../../handler/Token';
import StaticVariables from '../../preference/StaticVariables';
import { isNetworkError, loginUser } from '../../services/Api';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme/theme';
import styles from './style';

export default function Login() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [errorHelp, setErrorHelp] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    setError('');
    setErrorHelp('');
    try {
      const response = await loginUser(username.trim(), password);
      await saveToken(response.accessToken);
      storage.set(
        StaticVariables.KEY_USER,
        JSON.stringify({ ...response, accessToken: undefined }),
      );
      signIn(response.accessToken, response);
    } catch (requestError) {
      if (isNetworkError(requestError)) {
        setError('No internet connection');
        setErrorHelp('Check your connection and try again.');
      } else {
        setError('Username or password is wrong');
        setErrorHelp('Check them and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logo}>
          <Ionicons name="checkmark" color={theme.colors.surface} size={25} />
        </View>
        <Text style={styles.title}>SiteCheck</Text>
        <Text style={styles.subtitle}>Log in to start your inspections</Text>
        {!!error && (
          <View style={styles.error}>
            <Ionicons
              color={theme.colors.error}
              name="alert-circle-outline"
              size={16}
            />
            <View>
              <Text style={styles.errorTitle}>{error}</Text>
              <Text style={styles.errorText}>{errorHelp}</Text>
            </View>
          </View>
        )}
        <Text style={styles.label}>Username</Text>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="Enter username"
          placeholderTextColor={theme.colors.textMuted}
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordField}>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Enter Password"
            placeholderTextColor={theme.colors.textMuted}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            style={styles.passwordInput}
          />
          <Pressable
            accessibilityLabel={
              showPassword ? 'Hide password' : 'Show password'
            }
            onPress={() => setShowPassword(current => !current)}
          >
            <Ionicons
              color={theme.colors.textMuted}
              name={showPassword ? 'eye' : 'eye-off'}
              size={20}
            />
          </Pressable>
        </View>
        {loading ? (
          <ActivityIndicator
            color={theme.colors.primary}
            style={styles.loader}
          />
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={submit}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Log in</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
