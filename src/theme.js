import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
} from "@react-navigation/native";

export const LightTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    background: "#ffffff",
    text: "#000000",
    primary: "#007aff",
    card: "#f9f9f9",
    toggle: "#00000063",
  },
};

export const DarkTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    background: "#000000",
    text: "#ffffff",
    primary: "#0a84ff",
    card: "#1c1c1e",
    toggle: "#f9f9f9ee",
  },
};
