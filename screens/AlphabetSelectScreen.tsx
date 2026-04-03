// screens/AlphabetSelectScreen.tsx
// This screen allows the user to select an alphabet,
// then navigates to the ModeSelectScreen with the chosen alphabet.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';

// Map internal alphabet keys to their display names in their own script
const alphabetOptions = [
  { key: 'cyrillic', label: 'Кириллица', color: '#FF6347' }, // Cyrillic
  { key: 'hiragana', label: 'ひらがな', color: '#6A5ACD' }, // SlateBlue
  { key: 'katakana', label: 'カタカナ', color: '#DC3545' }, // Red
  { key: 'armenian', label: 'Այբուբեն', color: '#3CB371' }, // Armenian script name
  { key: 'georgian', label: 'ანბანი', color: '#4169E1' }, // Georgian script name
  { key: 'hebrew', label: 'אלפבית', color: '#BA55D3' },
  { key: 'chinese', label: '简体字', color: '#2E9B4E' },
];

const AlphabetSelectScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleAlphabetSelect = (alphabetKey: string, themeColor: string) => {
    // Navigate to ModeSelectScreen, passing the selected alphabet key
    navigation.navigate('ModeSelect', { alphabet: alphabetKey, themeColor });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContent}>
      <View style={styles.container}>
        {/* <Text style={styles.header}>Select an Alphabet</Text> */}
        {alphabetOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[styles.button, { backgroundColor: option.color }]}
            onPress={() => handleAlphabetSelect(option.key, option.color)}
          >
            <Text style={styles.buttonText} numberOfLines={1}>
              {option.label}
            </Text>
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
    backgroundColor: '#000',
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
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12, // Slightly more rounded
    marginBottom: 14,
    width: '85%', // Make buttons slightly wider
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8, // For Android shadow
  },
  buttonText: {
    color: '#fff',
    fontSize: 22, // Larger font for readability
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default AlphabetSelectScreen;