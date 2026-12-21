import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import type { IoniconsIconName } from '@react-native-vector-icons/ionicons/static';
import StaticVariables from '../../preference/StaticVariables';
import Home from '../../modules/Home';
import Inspections from '../../modules/Inspections';
import Profile from '../../modules/Profile';
import { theme } from '../../theme/theme';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const renderTabIcon =
  (filledName: IoniconsIconName, outlineName: IoniconsIconName) =>
  ({
    color,
    size,
    focused,
  }: {
    color: string;
    size: number;
    focused: boolean;
  }) =>
    (
      <Ionicons
        color={color}
        name={focused ? filledName : outlineName}
        size={size}
      />
    );

export default function TabStack() {
  return (
    <Tab.Navigator
      initialRouteName={StaticVariables.PAGE_HOME}
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
      }}
    >
      <Tab.Screen
        name={StaticVariables.PAGE_HOME}
        component={Home}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: renderTabIcon('home', 'home-outline'),
        }}
      />
      <Tab.Screen
        name={StaticVariables.PAGE_INSPECTIONS}
        component={Inspections}
        options={{
          tabBarLabel: 'Inspections',
          tabBarIcon: renderTabIcon('clipboard', 'clipboard-outline'),
        }}
      />
      <Tab.Screen
        name={StaticVariables.PAGE_PROFILE}
        component={Profile}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: renderTabIcon('person', 'person-outline'),
        }}
      />
    </Tab.Navigator>
  );
}
