import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { usePreferences } from '../context/PreferencesContext';
import ThemeOptionGroup from "../components/settings/themeoption"
import { useTheme } from '../context/ThemeContext';
export default function SettingsScreen() {
    const { mode, toggleTheme, theme } = useTheme();
     const { preferences, setPreference } = usePreferences();

     return (
          <ScrollView style={[styles.container, { backgroundColor: theme.colors.card }]}>
               {/* THEME */}
               <ThemeOptionGroup
                    title="Theme"
                    options={["system", "light", "dark"]}
                    selected={mode}
                    onSelect={(opt) => toggleTheme(opt)}
               />

               {/* DEFAULT MODE */}
               <ThemeOptionGroup
                    title="Default Mode"
                    options={["video"]}
                    selected={preferences.defaultMode}
                    onSelect={(opt) => setPreference("defaultMode", opt )}
               />

               {/* VIDEO RESOLUTION */}
               <ThemeOptionGroup
                    title="Video Resolution"
                    options={["auto", "720p", "1080p", "4K"]}
                    selected={preferences.resolution}
                    onSelect={(opt) => setPreference("resolution", opt )}
               />

               {/* TIMESTAMP FORMAT */}
               <ThemeOptionGroup
                    title="Timestamp Format"
                    options={["12h", "24h"]}
                    selected={preferences.timestampFormat}
                    onSelect={(opt) => setPreference("timestampFormat", opt )}
               />

               {/* TIMEZONE */}
               <ThemeOptionGroup
                    title="Timezone"
                    options={["system", "UTC"]}
                    selected={preferences.timezone}
                    onSelect={(opt) => setPreference("timezone", opt )}
               />

               {/* LOCATION TAGGING */}
               <View style={{ marginVertical: 20, padding: 10, backgroundColor: theme.colors.background, borderRadius: 10 }}>
                    <Text style={[styles.section, { color: theme.colors.text }]}>Location Tagging</Text>
                    <View style={styles.row}>
                         <Text style={{ flex: 1, color: theme.colors.text }}>Enable Location</Text>
                         <Switch
                              value={preferences.locationTagging}
                              onValueChange={(value) => setPreference("locationTagging", value)}
                              trackColor={{
                                   false: theme.colors.toggle, // background when off
                                   true: theme.colors.toggle,  // background when on
                              }}
                              thumbColor={
                                   preferences.locationTagging ? theme.colors.primary : theme.colors.text
                              }
                         />
                    </View>
               </View>
          </ScrollView>
     );
}

const styles = StyleSheet.create({
     container: { flex: 1, padding: 10 },
     section: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
     row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center" },
     option: {
          paddingVertical: 8,
          paddingHorizontal: 12,
          margin: 4,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
     },
     optionSelected: {
          backgroundColor: "#007aff33",
          borderColor: "#007aff",
     },
});

