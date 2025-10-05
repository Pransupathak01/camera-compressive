import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_KEY = "@camera_settings";

export default function useCameraSettings() {
     const [settings, setSettings] = useState({
          defaultFacing: "back",
          videoQuality: "1080p",
          timestampFormat: "system",
          locationTag: true,
     });

     useEffect(() => {
          (async () => {
               const saved = await AsyncStorage.getItem(SETTINGS_KEY);
               if (saved) setSettings(JSON.parse(saved));
          })();
     }, []);

     useEffect(() => {
          AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
     }, [settings]);

     return { settings, setSettings };
};
