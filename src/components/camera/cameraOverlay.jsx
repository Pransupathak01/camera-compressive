import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { usePreferences } from '../../context/PreferencesContext';
import { useLocation } from '../../hooks/useLocation';

export default function CameraOverlay({ tempResolution, setTempResolution, recording }) {
  const { preferences } = usePreferences();
  const { location } = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());

  // define resolutions
  const resolutions = ["auto", "720p", "1080p", "4K"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getFormattedDateTime = () => {
    const tz = preferences.timezone === 'UTC' ? 'UTC' : undefined;

    const formattedDate = currentTime.toLocaleDateString([], {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: tz,
    });

    const formattedTime = currentTime.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: preferences.timestampFormat === '12h',
      timeZone: tz,
    });

    return `${formattedDate} ${formattedTime}`;
  };

  return (
    <>
      {recording && (
        <View style={styles.overlay}>
          {!preferences.locationTagging && (
            <Text style={styles.overlayText}>No location collected</Text>
          )}

          <Text style={styles.overlayText}>{getFormattedDateTime()}</Text>

          {preferences.locationTagging && location && (
            <View style={{ gap: 4 }}>
              <Text style={styles.overlayText}>
                Latitude: {location.coords.latitude}
              </Text>
              <Text style={styles.overlayText}>
                Longitude: {location.coords.longitude}
              </Text>
            </View>
          )}
        </View>
      )}

      {!recording && (
        <View style={styles.overlay}>
          <Text
            style={[
              styles.overlayText,
              { color: preferences.locationTagging ? 'green' : 'red' },
            ]}
          >
            {preferences.locationTagging ? '📍Location ON' : '📍Location OFF'}
          </Text>

          <Text style={styles.overlayText}>Current Resolution</Text>

          {resolutions.map(res => (
            <TouchableOpacity
              key={res}
              style={[
                styles.resolutionButton,
                tempResolution === res && styles.resolutionSelected,
              ]}
              onPress={() => setTempResolution(res)}
            >
              <Text style={styles.resolutionText}>{res}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    width: '80%',
    bottom: 160,
    left: 20,
    padding: 5,
    gap: 4,
  },
  overlayText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  resolutionButton: {
    padding: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#fff',
    marginTop: 4,
  },
  resolutionSelected: {
    backgroundColor: '#007aff33',
    borderColor: '#007aff',
  },
  resolutionText: {
    fontSize: 12,
    color: '#fff',
  },
});
