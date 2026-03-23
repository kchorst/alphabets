// screens/LetterScreen.tsx
// This screen displays one letter at a time, filtered by a selected alphabet.
// It includes new buttons for case toggling, Japanese script conversion, and random letter selection.

import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { allAlphabets } from '../data/alphabets'; // Import the alphabets data

// Define the parameters this screen can receive
type LetterScreenRouteParams = {
  alphabet?: string; // Optional alphabet name (e.g., 'armenian', 'cyrillic', 'hebrew')
  initialIndex?: number; // Optional index to start from, -1 for random
};

const LetterScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { alphabet, initialIndex } = route.params as LetterScreenRouteParams || {};

  // Filter letters based on the selected alphabet, or flatten all if no alphabet is selected
  const filteredLetters = useMemo(() => {
    if (alphabet && allAlphabets[alphabet]) {
      return allAlphabets[alphabet].letters.map(letterData => ({
        ...letterData,
        script: alphabet // Explicitly set script for consistency
      }));
    }
    // Fallback: If no valid alphabet is selected or data is missing, return an empty array
    return [];
  }, [alphabet]);

  const [currentIndex, setCurrentIndex] = useState(0);
  // State to manage the currently displayed form (e.g., uppercase, lowercase, or base)
  const [displayForm, setDisplayForm] = useState('');

  // Generate Japanese equivalent map only once
  const japaneseEquivalents = useMemo(() => {
    const map = new Map<string, { equivalent: string, script: string }>();
    const hiraganaLetters = allAlphabets.hiragana?.letters || [];
    const katakanaLetters = allAlphabets.katakana?.letters || [];

    hiraganaLetters.forEach(h => {
      const k = katakanaLetters.find(k => k.pronunciation === h.pronunciation);
      if (k) {
        map.set(h.letter, { equivalent: k.letter, script: 'katakana' });
      }
    });
    katakanaLetters.forEach(k => {
      const h = hiraganaLetters.find(h => h.pronunciation === k.pronunciation);
      if (h) {
        map.set(k.letter, { equivalent: h.letter, script: 'hiragana' });
      }
    });
    return map;
  }, []);

  // Update current index and display form when alphabet or initialIndex changes
  useEffect(() => {
    if (filteredLetters.length === 0) {
      setCurrentIndex(0); // Reset index if no letters available
      setDisplayForm(''); // Clear display form
      return;
    }

    let resolvedIndex = 0;
    if (initialIndex !== undefined && initialIndex >= 0 && initialIndex < filteredLetters.length) {
      resolvedIndex = initialIndex;
    } else if (initialIndex === -1) { // -1 as a special value for random
      resolvedIndex = Math.floor(Math.random() * filteredLetters.length);
    }
    setCurrentIndex(resolvedIndex);
    // Initialize display form with the primary letter when the current letter changes
    setDisplayForm(filteredLetters[resolvedIndex]?.letter || '');
  }, [initialIndex, filteredLetters]);

  // Update display form if currentLetter changes (e.g., via Next/Previous)
  useEffect(() => {
    if (filteredLetters.length > 0 && currentIndex < filteredLetters.length) {
      setDisplayForm(filteredLetters[currentIndex].letter);
    }
  }, [currentIndex, filteredLetters]);


  const currentLetterData = filteredLetters[currentIndex];

  // --- CONSOLE.LOGS FOR DEBUGGING (Added/Adjusted) ---
  console.log('LetterScreen received alphabet param:', alphabet);
  console.log('LetterScreen current displayed letter (displayForm):', displayForm);
  console.log('LetterScreen currentLetterData.script:', currentLetterData?.script);
  console.log('LetterScreen total filtered letters:', filteredLetters.length);
  // --- END CONSOLE.LOGS ---

  // --- Button Handlers ---
  const handleNext = () => {
    if (filteredLetters.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredLetters.length);
  };

  const handlePrevious = () => {
    if (filteredLetters.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + filteredLetters.length) % filteredLetters.length);
  };

  const handleRandom = () => {
    if (filteredLetters.length === 0) return;
    let randomIndex = Math.floor(Math.random() * filteredLetters.length);
    // Ensure it's not the same index if there's more than one letter
    if (filteredLetters.length > 1 && randomIndex === currentIndex) {
      randomIndex = (randomIndex + 1) % filteredLetters.length;
    }
    setCurrentIndex(randomIndex);
  };

  const handleToggleCase = () => {
    if (!currentLetterData) return;

    if (displayForm === currentLetterData.uppercaseForm) {
      setDisplayForm(currentLetterData.lowercaseForm || currentLetterData.letter);
    } else {
      setDisplayForm(currentLetterData.uppercaseForm || currentLetterData.letter);
    }
  };

  const handleToggleJapaneseScript = () => {
    if (!currentLetterData) return;

    const equivalent = japaneseEquivalents.get(displayForm);
    if (equivalent) {
      setDisplayForm(equivalent.equivalent);
    }
  };

  const handleListWords = () => {
    // IMPORTANT FIX: Use 'alphabet' and 'letter' as parameter names
    // to match what WordListScreen expects.
    if (currentLetterData && alphabet && displayForm) {
      console.log(`Navigating to WordList with: alphabet='${alphabet}', letter='${displayForm}'`);
      navigation.navigate('WordList', {
        alphabet: alphabet,     // Use 'alphabet'
        letter: displayForm,    // Use 'letter' (which is the currently displayed form)
      });
    } else {
      console.warn('Cannot list words: Required data (currentLetterData, alphabet, or displayForm) is missing.');
      Alert.alert('Navigation Error', 'Could not retrieve data to list words. Please try again.');
    }
  };

  // --- Conditional Render Flags ---
  const showCaseToggle = useMemo(() => {
    return currentLetterData &&
           currentLetterData.uppercaseForm &&
           currentLetterData.lowercaseForm &&
           currentLetterData.uppercaseForm !== currentLetterData.lowercaseForm;
  }, [currentLetterData]);

  const showJapaneseToggle = useMemo(() => {
    return currentLetterData &&
           (currentLetterData.script === 'hiragana' || currentLetterData.script === 'katakana');
  }, [currentLetterData]);

  // --- Render Logic ---
  if (!currentLetterData || filteredLetters.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          {alphabet ? `No letters loaded for "${alphabet}".` : 'No letters loaded.'}
          {alphabet === 'hebrew' && ' (Ensure Hebrew data is in alphabets.ts)'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.letterText}>{displayForm}</Text>
      <Text style={styles.pronunciationText}>({currentLetterData.pronunciation})</Text>

      <View style={styles.actionButtons}>
        {showCaseToggle && (
          <TouchableOpacity style={styles.actionButton} onPress={handleToggleCase}>
            <Text style={styles.actionButtonText}>Upper/Lower</Text>
          </TouchableOpacity>
        )}
        {showJapaneseToggle && (
          <TouchableOpacity style={styles.actionButton} onPress={handleToggleJapaneseScript}>
            <Text style={styles.actionButtonText}>かな/カナ</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.navigationButtons}>
        <TouchableOpacity style={styles.navButton} onPress={handlePrevious} disabled={filteredLetters.length <= 1}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={handleRandom} disabled={filteredLetters.length <= 1}>
          <Text style={styles.navButtonText}>RND</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={handleNext} disabled={filteredLetters.length <= 1}>
          <Text style={styles.navButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.listWordsButton} onPress={handleListWords}>
        <Text style={styles.listWordsButtonText}>List Words</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    padding: 20,
  },
  letterText: {
    fontSize: 200, // Increased font size
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 10,
    lineHeight: 200 * 1.1, // Adjust line height for very large fonts
    textAlign: 'center',
    paddingHorizontal: 10, // Add some padding to prevent clipping of wide characters
  },
  pronunciationText: {
    fontSize: 28,
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 40,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    width: '100%',
    flexWrap: 'wrap', // Allow buttons to wrap if too many
  },
  actionButton: {
    backgroundColor: '#17a2b8', // Info blue
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 5,
    marginBottom: 10, // For wrapped buttons
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
    paddingHorizontal: 10, // Reduced padding for 3 buttons
  },
  navButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    paddingHorizontal: 18, // Adjusted padding for 3 buttons
    borderRadius: 8,
    minWidth: 90, // Minimum width for each button
    alignItems: 'center',
    marginHorizontal: 5, // Space between buttons
  },
  navButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listWordsButton: {
    backgroundColor: '#28a745', // Success green
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    alignSelf: 'center', // Ensure it's centered
  },
  listWordsButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 20,
    color: 'red',
    textAlign: 'center',
  },
});

export default LetterScreen;