import React, { useEffect, useCallback, useState} from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocation } from './../hooks/useLocation';
import { Camera, useCameraPermission } from 'react-native-vision-camera';
import { usePreferences } from '../context/PreferencesContext';
import { useCameraHandler } from '../hooks/useCamera';
import { useFocusEffect } from '@react-navigation/native';
import CameraOverlay from '../components/camera/cameraOverlay';

export default function CameraScreen() {
  const { preferences } = usePreferences();
  const [tempResolution, setTempResolution] = useState(preferences.resolution);
  const { hasPermission, requestPermission } = useCameraPermission();

  const { permissionStatus, handlePermission, handleRequestPermission } =
    useLocation();

  const { cameraRef, device, recording, startRecording, stopRecording } =
    useCameraHandler(tempResolution);

  useFocusEffect(
    useCallback(() => {
      setTempResolution(preferences.resolution);
    }, [preferences.resolution]),
  );

  useEffect(() => {
    handlePermission(); // check permission on mount
  }, []);

  if (preferences.locationTagging && permissionStatus === 'denied') {
    return (
      <View>
        <Text>Location permission is required.</Text>
        <Button title="Grant Permission" onPress={handleRequestPermission} />
      </View>
    );
  }

  if (preferences.locationTagging && permissionStatus === 'blocked') {
    return (
      <View>
        <Text>Permission blocked. Please open settings.</Text>
        <Button title="Open Settings" onPress={handleRequestPermission} />
      </View>
    );
  }
  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your camera permission</Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );
  }
  if (!device) {
    return (
      <View style={styles.center}>
        <Text>Loading camera...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Camera
        ref={cameraRef}
        style={{ flex: 1 }}
        device={device}
        isActive
        video={preferences.defaultMode === 'video'}
      />
      <CameraOverlay
        tempResolution={tempResolution}
        setTempResolution={setTempResolution}
          recording={recording}

      />
      {preferences.defaultMode === "video" && (
        <Button
          title={recording ? "Stop" : "Record"}
          onPress={
            recording
              ? stopRecording
              : () => startRecording( console.error)
          }
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  message: { marginBottom: 20, textAlign: "center" },
})