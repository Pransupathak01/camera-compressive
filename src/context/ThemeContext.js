import React, { createContext, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";
import { DarkTheme, LightTheme } from "./../theme";

const ThemeContext = createContext({
  theme: LightTheme,
  mode: "system",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState("system");
  const [theme, setTheme] = useState(LightTheme);

  const applyTheme = (selectedMode) => {
    if (selectedMode === "system") {
      const colorScheme = Appearance.getColorScheme();
      setTheme(colorScheme === "dark" ? DarkTheme : LightTheme);
    } else {
      setTheme(selectedMode === "dark" ? DarkTheme : LightTheme);
    }
  };

  useEffect(() => {
    applyTheme(mode);

    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      if (mode === "system") {
        setTheme(colorScheme === "dark" ? DarkTheme : LightTheme);
      }
    });
    return () => sub.remove();
  }, [mode]);

  const toggleTheme = (newMode) => {
    const nextMode = newMode ?? (mode === "light" ? "dark" : "light");
    setMode(nextMode);
    applyTheme(nextMode);
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
