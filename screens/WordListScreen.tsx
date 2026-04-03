// screens/WordListScreen.tsx
// This screen displays a list of words for a selected letter within a specific alphabet.

import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { allWords } from '../data/words'; // your words.ts data

type WordListScreenRouteParams = {
  alphabet: string; // e.g., 'armenian', 'cyrillic', 'hebrew'
  letter: string;   // e.g., 'ա', 'А', 'א'
  themeColor: string;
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
  const { alphabet = '', letter = '', themeColor = '#007bff' } = (route.params as WordListScreenRouteParams) || {};

  const wordsData = allWords as Record<string, Record<string, WordItem[]>>;

  // Safely access the words array from the imported allWords data structure
  // Uses optional chaining (?.) and nullish coalescing (??) for robustness
  const wordsForLetter: WordItem[] = wordsData[alphabet]?.[letter] ?? [];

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
    <View style={[styles.wordItem, { borderColor: themeColor }]}>
      <Text style={[styles.wordText, { color: themeColor }]}>{item.word}</Text>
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
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 20,
  },
  wordItem: {
    backgroundColor: '#111',
    padding: 18,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wordText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  pronunciationText: {
    fontSize: 20,
    fontStyle: 'italic',
    color: '#cfcfcf',
    marginBottom: 5,
  },
  definitionText: {
    fontSize: 22,
    color: '#e5e5e5',
  },
  noWordsText: {
    fontSize: 20,
    color: '#cfcfcf',
    textAlign: 'center',
    marginTop: 50,
  },
});

export default WordListScreen;