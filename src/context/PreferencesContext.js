import React, { createContext, useContext, useState } from "react";

const defaultPreferences = {
  defaultMode: "video",
  resolution: "1080p",
  timestampFormat: "24h",
  timezone: "system",
  locationTagging: false,
};

const PreferencesContext = createContext({
  preferences: defaultPreferences,
  setPreference: () => {},
  resetPreferences: () => {},
});

export const PreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState(defaultPreferences);

  const setPreference = (
    key,
    value
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetPreferences = () => {
    setPreferences(defaultPreferences);
  };

  return (
    <PreferencesContext.Provider value={{ preferences, setPreference, resetPreferences }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
