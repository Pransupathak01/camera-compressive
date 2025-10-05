import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeOptionGroup({
  title,
  options,
  selected,
  onSelect,
}) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        marginTop: 20,
        backgroundColor: theme.colors.background,
        padding: 10,
        borderRadius: 10,
      }}
    >
      <Text style={[styles.section, { color: theme.colors.text }]}>
        {title}
      </Text>
      <View style={styles.row}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt}
            style={[styles.option, selected === opt && styles.optionSelected]}
            onPress={() => onSelect(opt)}
          >
            <Text
              style={{
                fontWeight: selected === opt ? 'bold' : 'normal',
                color: theme.colors.text,
              }}
            >
              {opt.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  section: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  optionSelected: {
    backgroundColor: '#007aff33',
    borderColor: '#007aff',
  },
});
