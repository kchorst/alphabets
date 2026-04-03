// screens/ModeSelectScreen.tsx
// This screen allows the user to select how they want to view the letters:
// either starting alphabetically from the first letter or at a random letter.
// It accepts an 'alphabet' parameter and forwards it to LetterScreen.

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';

// Define the parameters this screen can receive
type ModeSelectScreenRouteParams = {
  alphabet: string; // The selected alphabet name (e.g., 'armenian', 'cyrillic')
  themeColor: string;
};

const ModeSelectScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { alphabet, themeColor } = route.params as ModeSelectScreenRouteParams; // Get the alphabet parameter

  const handleAlphabetical = () => {
    // Navigate to LetterScreen, starting at the very first letter (index 0)
    // Pass the selected alphabet along
    navigation.navigate('LetterList', { alphabet: alphabet, initialIndex: 0, themeColor });
  };

  const handleRandom = () => {
    // Navigate to LetterScreen with a special indicator (-1) to pick a random letter
    // Pass the selected alphabet along
    navigation.navigate('LetterList', { alphabet: alphabet, initialIndex: -1, themeColor });
  };

  return (
    <View style={styles.container}>
      {/* Original title before the recent change */}
      <Text style={styles.header}>Select Learning Mode for {alphabet.toUpperCase()}</Text>

      <TouchableOpacity style={[styles.button, { backgroundColor: themeColor }]} onPress={handleAlphabetical}>
        <Text style={styles.buttonText}>Alphabetical Order</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: themeColor }]} onPress={handleRandom}>
        <Text style={styles.buttonText}>Random Letter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },

  header: {
    fontSize: 26, // Slightly reduced font size to fit alphabet name
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 50,
    textAlign: 'center',
  },

  button: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 25,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 7,
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ModeSelectScreen;