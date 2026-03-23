// screens/AlphabetSelectScreen.tsx
// This screen allows the user to select an alphabet,
// then navigates to the ModeSelectScreen with the chosen alphabet.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Map internal alphabet keys to their display names in their own script
const alphabetOptions = [
  { key: 'cyrillic', label: 'Кириллица', color: '#FF6347' }, // Corrected: Cyrillic in Cyrillic script
  { key: 'katakana', label: 'カタカナ', color: '#FFD700' }, // Gold
  { key: 'hiragana', label: 'ひらがना', color: '#6A5ACD' }, // SlateBlue
  { key: 'armenian', label: 'Հայերեն', color: '#3CB371' }, // MediumSeaGreen
  { key: 'georgian', label: 'Ქართული', color: '#4169E1' }, // RoyalBlue
  { key: 'hebrew', label: 'עברית', color: '#BA55D3' },    // MediumPurple (Data will be added later)
];

const AlphabetSelectScreen: React.FC = () => {
  const navigation = useNavigation();

  const handleAlphabetSelect = (alphabetKey: string) => {
    // Navigate to ModeSelectScreen, passing the selected alphabet key
    navigation.navigate('ModeSelect', { alphabet: alphabetKey });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContent}>
      <View style={styles.container}>
        {/* <Text style={styles.header}>Select an Alphabet</Text> */}
        {alphabetOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[styles.button, { backgroundColor: option.color }]}
            onPress={() => handleAlphabetSelect(option.key)}
          >
            <Text style={styles.buttonText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 12, // Slightly more rounded
    marginBottom: 20,
    width: '85%', // Make buttons slightly wider
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8, // For Android shadow
  },
  buttonText: {
    color: '#fff',
    fontSize: 24, // Larger font for readability
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AlphabetSelectScreen;