import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StaticVariables from '../../preference/StaticVariables';
import Login from '../../modules/Login';
import { useAuth } from '../Context/AuthContext';
import { theme } from '../../theme/theme';
import type { RootStackParamList } from './types';
import TabStack from './TabStack';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  const { token, isLoading } = useAuth();
  const isAuthenticated = Boolean(token);

  if (isLoading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );

  return (
    <Stack.Navigator
      key={isAuthenticated ? 'authenticated' : 'unauthenticated'}
      initialRouteName={
        isAuthenticated
          ? StaticVariables.PAGE_MAIN_TABS
          : StaticVariables.PAGE_LOGIN
      }
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      {isAuthenticated ? (
        <Stack.Screen
          name={StaticVariables.PAGE_MAIN_TABS}
          component={TabStack}
        />
      ) : (
        <Stack.Screen name={StaticVariables.PAGE_LOGIN} component={Login} />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: 'center',
  },
});
