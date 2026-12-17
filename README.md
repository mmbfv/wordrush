# WordRush 2.1

Open the [game](https://mmbfv.github.io/wordrush/), create a room and send the link to one friend. Keep both tabs open. Refresh both browsers before joining a new room after an update. Earlier versions have separate rooms. Practice works with Mochi Bot.

## Rules

Choose one of 11 languages or mix them. Each language includes 300 words and short expressions at three difficulties. Mandarin uses simplified characters and optional pinyin. Choose a single duel, first to two wins or first to three. A tie awards neither side a win.

- In Classic and Listening, each correct answer earns 100 points and up to 50 extra for speed. Click or press 1–4. Listening offers normal and 0.75× replays.
- In Memory, study ten cards together for 60 seconds or both press ready. Try a listening-only quiz after the study phase.
- In Survival, each player starts with five hearts. A miss or timeout costs a heart. Each five rounds reduce the time limit by one second down to three seconds. If both players run out together, they get one heart each and keep dueling until exactly one player is right. Survival has no points. Listening can be enabled here too.
- Replay mistakes draws only from the last duel’s missed words, including either player's misses. Each word appears once in a review deck. Survival reshuffles the review deck as needed. These duels count toward a series. A new series resets wins.
- Word mastery is personal to the current browser. Earn a star by answering a word correctly three times consecutively across duels. A miss resets that word’s streak.
- Use the speaker menu to adjust pronunciation, announcer and effects separately. Three correct answers play a chime. Spoken streaks start at five.

## Hosting and privacy

GitHub Pages serves index.html and audio/ directly. No build step or runtime API key is required. The local MP3s include 3,300 vocabulary clips and 14 announcer clips generated with ElevenLabs. The zero-based vocabulary indexes follow the word table in index.html. Pronunciation and translations may contain errors.

Online rooms use public EMQX and HiveMQ relays. Game messages use the shared room code for encryption. Only share it with your opponent and use a nickname. Nickname, audio settings and mastery are saved locally. Scores last for the room session.

## Mandarin level references

HSK bands are based on the [Complete HSK Vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) HSK 3.0 lists in wordlists/exclusive/new. For some adjectives the base word is used without 的. The game also includes 26 supplemental entries marked Extra. These decks cover a selection of vocabulary, not a full syllabus.

MIT License

Copyright (c) 2026 Yanis Zafirópulos

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
