# alphabets 🔤

A React Native / Expo app for exploring writing systems from around the world. Choose a script, browse letters alphabetically or randomly, see pronunciations, and explore sample words.

## Screenshots
> _Add screenshots here_

## Features
- 🔤 **6 scripts** — Кириллица (Cyrillic), カタカナ (Katakana), ひらがな (Hiragana), Հայերեն (Armenian), ქართული (Georgian), עברית (Hebrew)
- 🔀 **Two browse modes** — alphabetical order or random letter
- 🔡 **Case toggle** — upper/lowercase for Cyrillic and Armenian
- 🔄 **Kana toggle** — switch between Hiragana and Katakana
- 📝 **Sample words** — every letter has example words with pronunciation and definition
- 📱 **Android-first** — built and tested on Android via Expo

## Script Coverage

| Script | Letters | Words | Notes |
|---|---|---|---|
| Cyrillic | 33 | ✅ | Upper/lowercase |
| Armenian | 38 | ✅ | Upper/lowercase |
| Hiragana | 46 | ✅ | Kana toggle |
| Katakana | 46 | ✅ | Kana toggle |
| Georgian | 33 | ✅ | No case |
| Hebrew | 22 | 🔄 | Word data coming soon |

## App Flow

```
Select Script → Select Mode (Alphabetical / Random)
     ↓
Browse Letters → PREV / RND / NEXT
     ↓
Toggle Case or Kana → List Words
```

## Roadmap
- [ ] Complete Hebrew word data
- [ ] Add more scripts (Greek, Arabic, Thai...)
- [ ] Audio pronunciation
- [ ] Quiz / flashcard mode
- [ ] Search by pronunciation

## License
MIT © [kchorst](https://github.com/kchorst)
