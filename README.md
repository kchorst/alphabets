# Alphabets 🔤

A comprehensive language learning app for exploring writing systems from around the world. Browse multiple scripts, learn letter pronunciations, and discover vocabulary through interactive interfaces.

## V2.0.0 Improvements

- **Japanese V2 Kana**: Added dakuten/handakuten characters to both Hiragana and Katakana.
- **Japanese Rendering Fix**: Adjusted letter layout so kana with diacritics render cleanly without clipping.
- **Per-Script Theming**: Black backgrounds across screens with buttons/accents tinted to the selected script.
- **Hebrew Baseline Words**: Added basic word examples across all Hebrew letters.
- **Simplified Chinese Starter Set**: Added 80 beginner characters with 2 example words per character.
- **UI Polish**: Improved spacing and typography, including a larger Word List for readability.

## How It Works

Alphabets is designed as a cultural and linguistic exploration tool. Users select from various writing systems, then browse letters either alphabetically or randomly. Each letter includes pronunciation guides and sample words with definitions, making it perfect for language enthusiasts, students, or anyone curious about global scripts.

## Features

### Script Coverage
- **Кириллица (Cyrillic)** - 33 letters with uppercase/lowercase
- **カタカナ (Katakana)** - 71 characters, Japanese syllabary (includes dakuten/handakuten)
- **ひらがな (Hiragana)** - 71 characters, Japanese syllabary (includes dakuten/handakuten)
- **Հայերեն (Armenian)** - 38 letters with uppercase/lowercase
- **Ქართული (Georgian)** - 33 letters, unique script
- **עברית (Hebrew)** - 22 letters
- **简体字 (Simplified Chinese)** - 80 beginner characters

### Learning Modes
- **Alphabetical Browse** - Sequential letter navigation
- **Random Discovery** - Explore letters in random order
- **Case Toggle** - Switch between uppercase/lowercase (Cyrillic, Armenian)
- **Kana Toggle** - Switch between Hiragana/Katakana (Japanese)

### Interactive Features
- **Pronunciation Guides** - Phonetic transcription for each letter
- **Sample Words** - Real vocabulary examples with definitions
- **Navigation Controls** - Previous/Next/Random buttons
- **Native Script Display** - Authentic character rendering

## Sample Words Coverage Status

- **Hiragana**: Complete (base kana + V2 dakuten/handakuten)
- **Katakana**: Complete (base kana + V2 dakuten/handakuten)
- **Armenian**: Complete
- **Cyrillic**: Complete
- **Georgian**: Complete
- **Hebrew**: Baseline complete (basic words across all letters)
- **Simplified Chinese**: Complete (80 characters, 2 words each)

## Technical Architecture

### Navigation Stack
```
AlphabetSelect → ModeSelect → LetterList → WordList
```

### Core Screens
- **AlphabetSelectScreen** - Script selection with native labels
- **ModeSelectScreen** - Choose browsing mode (alphabetical/random)
- **LetterScreen** - Interactive letter browser with navigation
- **WordListScreen** - Vocabulary examples for each letter

## Dependencies

### Core Framework
- **React Native** (0.79.2) - Mobile app framework
- **Expo** (53.0.9) - Development platform and SDK
- **TypeScript** - Type safety (inferred from project structure)

### Navigation
- **@react-navigation/native** (6.1.18) - Navigation framework
- **@react-navigation/native-stack** (6.11.0) - Native stack navigator

### UI & Utilities
- **react-native-safe-area-context** (5.4.0) - Safe area handling
- **react-native-screens** (4.10.0) - Optimized screen transitions

## Script Data Structure

Each script includes:
- **Letter Information** - Character, pronunciation, transliteration
- **Case Variants** - Uppercase/lowercase where applicable
- **Word Examples** - 3-5 sample words per letter
- **Phonetic Data** - IPA or simplified pronunciation guides
- **Cultural Context** - Script usage and background

### Data Format Example
```typescript
{
  letter: "А",
  uppercase: "А",
  lowercase: "а", 
  pronunciation: "a",
  words: [
    { word: "аз", translation: "I", pronunciation: "az" },
    { word: "атом", translation: "atom", pronunciation: "atom" }
  ]
}
```

## Installation & Setup

### Prerequisites
- Node.js 16+
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development)

### Quick Start
```bash
# Clone the repository
git clone https://github.com/kchorst/alphabets.git
cd alphabets

# Install dependencies
npm install

# Start development server
npm start

# Run on device
npm run android    # Android
npm run ios        # iOS

# Build APK
npm run build
```

## Usage Guide

### 1. Select Script
Choose from available writing systems, each displayed in its native script with proper Unicode rendering.

### 2. Choose Mode
- **Alphabetical** - Systematic progression through letters
- **Random** - Discovery-based learning experience

### 3. Browse Letters
Navigate using:
- **Previous/Next** - Sequential navigation
- **Random** - Jump to random letter
- **Case Toggle** - Switch character cases (when available)
- **Kana Toggle** - Switch between Japanese scripts

### 4. Explore Vocabulary
Tap any letter to view:
- Sample words with translations
- Pronunciation guides
- Usage context

## Script Details

### Cyrillic (Кириллица)
- **Usage**: Russian, Bulgarian, Serbian, and more
- **Letters**: 33 (21 consonants, 10 vowels, 2 signs)
- **Features**: Uppercase/lowercase, phonetic consistency
- **Difficulty**: Moderate for Latin script users

### Japanese Scripts
#### Hiragana (ひらがな)
- **Usage**: Native Japanese words, grammatical particles
- **Characters**: 71 (46 basic syllables + dakuten/handakuten)
- **Features**: Curved strokes, cursive appearance
- **Difficulty**: Moderate

#### Katakana (カタカナ)
- **Usage**: Foreign words, emphasis, onomatopoeia
- **Characters**: 71 (46 basic syllables + dakuten/handakuten)
- **Features**: Angular strokes, sharp appearance
- **Difficulty**: Moderate

### Simplified Chinese (简体字)
- **Usage**: Mainland China and widely used in signage, packaging, and everyday writing
- **Characters**: 80 beginner characters
- **Features**: Logographic writing (characters represent meaning)
- **Difficulty**: Varies; this set is curated for first learners

### Armenian (Հայերեն)
- **Usage**: Armenia, Armenian diaspora
- **Letters**: 38 (original 36, plus 2 added)
- **Features**: Unique script, uppercase/lowercase
- **Difficulty**: High for Latin script users

### Georgian (Ქართული)
- **Usage**: Georgia, Georgian diaspora
- **Letters**: 33 (no uppercase/lowercase distinction)
- **Features**: Unique rounded forms, no cases
- **Difficulty**: High for Latin script users

### Hebrew (עברית)
- **Usage**: Israel, Jewish communities worldwide
- **Letters**: 22 (consonants only, vowels optional)
- **Features**: Right-to-left writing, abjad system
- **Difficulty**: High for Latin script users

## Development

### Project Structure
```
alphabets/
├── screens/              # React Native screens
│   ├── AlphabetSelectScreen.tsx
│   ├── ModeSelectScreen.tsx
│   ├── LetterScreen.tsx
│   └── WordListScreen.tsx
├── data/                # Script data files
├── assets/              # Images and fonts
├── App.tsx              # Main app component
├── index.ts             # Entry point
└── app.json             # Expo configuration
```

### Adding New Scripts
1. Create data file in `/data/[script-name].json`
2. Add script entry to `AlphabetSelectScreen.tsx`
3. Follow existing data structure format
4. Test Unicode rendering on target devices

### Unicode Considerations
- All scripts use proper Unicode code points
- Font support varies by device/OS
- Test on multiple devices for rendering accuracy
- Consider fallback fonts for older systems

## Building & Deployment

### Development Build
```bash
npm run build    # Android APK via EAS
```

### Configuration
- **eas.json** - Build configuration
- **app.json** - Expo app settings
- **tsconfig.json** - TypeScript configuration

## Roadmap

### Near Term
- [ ] Add more Simplified Chinese characters and street-sign vocabulary
- [ ] Add audio pronunciation for all scripts
- [ ] Implement search functionality
- [ ] Add quiz/flashcard modes

### Long Term
- [ ] Expand script library (Arabic, Thai, Korean, etc.)
- [ ] Add stroke order diagrams for character writing
- [ ] Implement spaced repetition learning system
- [ ] Add social features for sharing progress

## Cultural & Educational Notes

This app serves as both a linguistic tool and cultural bridge. Each script represents thousands of years of cultural development and human expression. Users are encouraged to explore not just the technical aspects of writing systems, but also their historical and cultural contexts.

### Learning Tips
1. **Start with familiar scripts** - Cyrillic if you know Latin letters
2. **Practice pronunciation** - Use the pronunciation guides regularly
3. **Learn words, not just letters** - Context helps memory
4. **Use random mode** - Discovery enhances engagement
5. **Respect cultural context** - These are living writing systems

## Troubleshooting

### Unicode Rendering Issues
- Ensure device has proper font support
- Test on multiple devices/OS versions
- Consider custom fonts for better rendering

### Performance
- Large script datasets may load slowly
- Consider pagination for word lists
- Optimize images and assets

## License

Project source is licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE). Earlier versions retain their [historical license](LICENSE-LEGACY.md).

## Contributing

Contributions welcome for:
- New script implementations
- Word data improvements
- Bug fixes and performance optimizations
- Cultural accuracy enhancements

Please ensure:
- Proper Unicode usage
- Cultural sensitivity
- Educational accuracy
- Code quality standards

## Support

For issues, suggestions, or contributions:
- Open an issue on GitHub
- Include device information for rendering problems
- Share cultural insights for script improvements
