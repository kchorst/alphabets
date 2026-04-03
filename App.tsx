// App.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AlphabetSelectScreen from './screens/AlphabetSelectScreen';
import ModeSelectScreen from './screens/ModeSelectScreen';
import LetterScreen from './screens/LetterScreen';
import WordListScreen from './screens/WordListScreen';

export type RootStackParamList = {
  AlphabetSelect: undefined;
  ModeSelect: { alphabet: string; themeColor: string };
  LetterList: { alphabet: string; initialIndex: number; themeColor: string };
  WordList: { alphabet: string; letter: string; themeColor: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AlphabetSelect">
        <Stack.Screen
          name="AlphabetSelect"
          component={AlphabetSelectScreen}
          options={{ title: 'Select Alphabet' }}
        />
        <Stack.Screen
          name="ModeSelect"
          component={ModeSelectScreen}
          options={{ title: 'Select Mode' }}
        />
        <Stack.Screen
          name="LetterList"
          component={LetterScreen}
          options={{ title: 'Browse Letters' }}
        />
        <Stack.Screen
          name="WordList"
          component={WordListScreen}
          options={{ title: 'Word List' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}