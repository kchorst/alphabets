// screens/WordListScreen.tsx
// This screen displays a list of words for a selected letter within a specific alphabet.

import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { allWords } from '../data/words'; // your words.ts data

type WordListScreenRouteParams = {
  alphabet: string; // e.g., 'armenian', 'cyrillic', 'hebrew'
  letter: string;   // e.g., 'ա', 'А', 'א'
};

type WordItem = {
  word: string;
  pronunciation: string;
  definition: string;
};

const WordListScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();

  // Safely destructure parameters, defaulting to empty strings if not provided
  const { alphabet = '', letter = '' } = (route.params as WordListScreenRouteParams) || {};

  // Debug logs to verify received parameters and data presence
  console.log('WordListScreen received alphabet:', alphabet);
  console.log('WordListScreen received letter:', letter);
  console.log('Does allWords contain this alphabet?', Object.prototype.hasOwnProperty.call(allWords, alphabet));
  if (allWords[alphabet]) {
    console.log('Does this alphabet contain the letter?', Object.prototype.hasOwnProperty.call(allWords[alphabet], letter));
  } else {
    console.log(`allWords[${alphabet}] is undefined or null.`);
  }

  // Safely access the words array from the imported allWords data structure
  // Uses optional chaining (?.) and nullish coalescing (??) for robustness
  const wordsForLetter: WordItem[] = allWords[alphabet]?.[letter] ?? [];

  // Set the header title dynamically based on the received parameters
  React.useLayoutEffect(() => {
    if (alphabet && letter) { // Ensure both are present before formatting
      const formattedAlphabet = alphabet.charAt(0).toUpperCase() + alphabet.slice(1);
      navigation.setOptions({
        title: `${letter} Words (${formattedAlphabet})`,
      });
    } else if (letter) { // If only letter is present
      navigation.setOptions({
        title: `${letter} Words`,
      });
    } else { // Fallback if no relevant params
      navigation.setOptions({
        title: 'Word List',
      });
    }
  }, [navigation, letter, alphabet]);

  // Render function for each word item in the FlatList
  const renderWordItem = ({ item }: { item: WordItem }) => (
    <View style={styles.wordItem}>
      <Text style={styles.wordText}>{item.word}</Text>
      <Text style={styles.pronunciationText}>({item.pronunciation})</Text>
      <Text style={styles.definitionText}>{item.definition}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {wordsForLetter.length > 0 ? (
        <FlatList
          data={wordsForLetter}
          renderItem={renderWordItem}
          keyExtractor={(item, index) => `${item.word}-${index}`}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <Text style={styles.noWordsText}>
          No words found for "{letter}" in {alphabet || 'this alphabet'}.
          {(!alphabet || !letter) && "\n(Missing alphabet or letter data for lookup)"}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f2ff',
    padding: 10,
  },
  listContent: {
    paddingBottom: 20,
  },
  wordItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wordText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  pronunciationText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 5,
  },
  definitionText: {
    fontSize: 18,
    color: '#444',
  },
  noWordsText: {
    fontSize: 20,
    color: '#666',
    textAlign: 'center',
    marginTop: 50,
  },
});

export default WordListScreen;