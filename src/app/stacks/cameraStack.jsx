import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CameraScreen from '../../screens/CameraScreen';
import CameraDetails from '../../screens/CameraDetails';
import { useTheme } from '../../context/ThemeContext';

export default function CameraStack() {
  const Stack = createNativeStackNavigator();
  const { theme } = useTheme();

  return (
    <Stack.Navigator screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.card, 
        },
        headerTintColor: theme.colors.text, 
      }}
    >
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{ title: 'Camera' }}
      />
      <Stack.Screen
        name="CameraDetails"
        component={CameraDetails}
        options={{ title: 'Camera Details' }}
      />
    </Stack.Navigator>
  );
}
