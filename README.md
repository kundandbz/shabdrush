# ShabdRush (शब्द रश) — Complete Hindi → English Game

A complete, psychology-backed, mobile-first **YouTube Playables** game built specifically for native Hindi speakers. Every prompt shows **both Devanagari** and **Hinglish**.

## 8 Playable Worlds + 2 Arcade Modes
1. **World 1 — First Words (पहली शुरुआत):** 10 words · *Shabd Pop* + emoji cues + Hindi pronunciation (`उच्चारण`)
2. **World 2 — Sentence Flip (वाक्य बनाना):** 7 sentences · Block builder teaching the Hindi → English word-order flip (SOV → SVO)
3. **World 3 — Daily Life (रोज़ की ज़िंदगी):** 3 mini chats (9 turns) · *At a Café*, *Asking Directions*, *First Hello at Work*
4. **World 4 — Trap Buster (ग़लतियाँ सुधारो):** 7 common Indian-English traps · Boss battle vs. *Galti Monster* (3 Hearts!)
5. **World 5 — Tense Time Machine (सभी 12 काल):** 24 questions · **All 12 English tenses** (2 per tense: positive + negative/question)
6. **World 6 — Preposition Ninja (स्थान और समय):** 16 questions · `in/on/at`, `for/since`, `between`, `under`, `with`, `by`, `to`, `from`, `behind`, `near`, `over`
7. **World 7 — Grammar Power-Up (सहायक और ज़रूरी नियम):** 16 questions · Articles, `do/does/did`, modals, `much/many`, `few/little`, `there is/are`, comparisons, `whose/who`, connectors
8. **World 8 — Fluent Pro (फ़र्राटेदार अंग्रेज़ी):** 12 challenges · Everyday idioms, phrasal verbs, and natural replies
- **⚡ Quick Mix Sprint:** 8 random questions from all unlocked worlds
- **🎴 Tap-the-Pairs:** Fast 5-pair Hindi ↔ English speed match game

## Complete Retention & Polish Features
- **🦜 Mitthu Mascot Companion:** Greets and encourages players dynamically.
- **🛍️ Coin Shop (`🛍️`):** Buy **Streak Shields** (`40 🪙`) and unlock **4 Themes** (*Saffron Sunrise*, *Ocean Calm*, *Forest Zen*, *Night Owl Dark Mode*).
- **🔥 Consecutive Day-Streak & 🎯 Daily Goal (`0/10` → `+25 🪙`).**
- **🧠 2× Bonus Recall:** Hidden spaced repetition brings missed items back for double coins.
- **📘 Pocket Grammar Guide (`📘`):** Visual `PAST | PRESENT | FUTURE` timeline + `+ / − / ?` forms for all 12 tenses, Prepositions, and Quick Rules.
- **🔊 + 🐢 Pronunciation:** Local MP3 (`audio/<id>.mp3`) auto-detected with graceful fallback to browser `speechSynthesis` (`en-IN` → `en-GB` → `en-US`) + normal & slow speed buttons.
- **🎓 Completion Certificate:** Unlocked after clearing all 8 worlds.
- **📱 Mobile Haptics, ⌨️ Keyboard Shortcuts (`1–4`, `Enter`, `Esc`), Reset Modal & YouTube Playables SDK.**

## Play Locally
Double-click `index.html`, or run:
```bash
python3 -m http.server 8000
```
and open `http://localhost:8000`.

## Ready for YouTube Playables Launch (Step 3)
1. *(Optional)* Add local Devanagari `.woff2` font in `fonts/` + `@font-face` in `style.css`.
2. *(Optional)* Add compressed MP3 clips in `audio/<id>.mp3`.
3. Create promotional thumbnails (`1280×720` 16:9 + portal-requested sizes).
4. Test with Google's **YouTube Playables Test Suite**.
5. Zip `index.html`, `style.css`, `data.js`, `ytgame-wrapper.js`, `game.js` (plus `fonts/` & `audio/` if added) with `index.html` at the **root**.
