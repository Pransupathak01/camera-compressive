import { useState } from 'react';
import {
  checkLocationPermissions,
  requestLocationPermission,
  getCurrentLocation,
  openAppSettings,
} from '../utils/locationPermission';

export const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [loading, setLoading] = useState();

  const handlePermission = async () => {
    const status = await checkLocationPermissions();
    setPermissionStatus(status);

    if (status === 'granted') {
      const coords = await getCurrentLocation();
      setLocation(coords);
    }
  };

  const handleRequestPermission = async () => {
    const status = await requestLocationPermission();
    if (status === 'granted') {
      const coords = await getCurrentLocation();
      setLocation(coords);
      setPermissionStatus('granted');
    } else if (status === 'blocked') {
      Alert.alert(
        'Permission Blocked',
        'Please enable location permission in settings',
        [{ text: 'Open Settings', onPress: openAppSettings }],
      );
    } else {
      setPermissionStatus('denied');
    }
  };

  return {
    location,
    permissionStatus,
    handlePermission,
    handleRequestPermission,
  };
};
