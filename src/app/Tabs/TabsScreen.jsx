import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CameraStack from '../stacks/cameraStack';
import SettingsStack from '../stacks/settingsStack';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../context/ThemeContext';

export default function TabsScreen() {
  const Tab = createBottomTabNavigator();
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
        tabBarActiveTintColor: theme.colors.primary,   // active icon/text
        tabBarInactiveTintColor: theme.colors.text,    // inactive icon/text
      }}
    >
      <Tab.Screen
        name="CameraTab"
        component={CameraStack}
        options={{
          title: 'Camera',
          tabBarIcon: ({ color, size, focused }) => (
            <Icon
              name={focused ? 'camera' : 'camera-outline'}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStack}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size, focused }) => (
            <Icon
              name={focused ? 'settings' : 'settings-outline'}
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
