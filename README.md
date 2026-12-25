# Language Rush

Open the [game](https://mmbfv.github.io/wordrush/), choose Play a friend, create a duel or a party for 2–8 players and share the invite link. You can also enter the code under Join room. Duels use eight characters. Party codes start with P and have nine characters. Keep the host tab open and active. Everyone should refresh after an update. Practice works with Mochi Bot.

## Mystery Word

One game a day, the same for everyone, picked from the date on your device. First, hear three words and tap the pictures they mean. A right answer is worth 1,000 points. Hearing the same word in another language costs 200, and each one is closer to English. A wrong picture costs 600 and plays the next language. Then find two of those languages on the world map. Every country where the language is an official or working language counts. A miss shows how far away you are and which way to go, and five guesses are worth 1,000, 700, 450, 250 and 100. The most you can score is 5,000. Finishing keeps your streak. Every seventh day in a row earns a cat nap that covers one missed day, up to two saved. There are 63 days before they repeat. Afterwards you can challenge a friend or start a group ladder by link. Add #daily to the game link to open it directly. Streaks are saved in the current browser.

## Mini games

Play these as often as you like. They don't change your daily score or streak. In The Impostor three cats say the same word in their own language and one says something else. More Mystery Words has five words a set, and Where in the world? has three voices. The typed word is still here too, once a day. Add #games to the game link to open the list. Country outlines come from [Natural Earth](https://www.naturalearthdata.com/), which is in the public domain.

## Guess the Language

Five short words a day. Name the language you hear. Knowing it straight away scores 100, and hints cost points. A Secret passport stamp takes one Mystery Word solved on that language, plus three quick ones: getting a Mystery Word from its first language or naming the language straight away here.

## Passport and island

Your passport keeps stamps, hats, achievements and the words you've mastered. Your island grows as you play. Both are saved in the current browser.

## Ghost duels

Choose Play a friend, then Ghost duel. Play a round against Mochi and send the link. Your friend gets the same words, choices and clock, and races a replay of your cat whenever they like. No room or open tab is needed. Any 1v1 or practice match can also be sent from its result screen. The link itself holds the nickname, words, answers and times, so anyone who has it can play it. In Survival the race lasts as many rounds as the recorded run, and the cat with more hearts wins. Sudden death rounds are not recorded. After a race, Send my ghost passes on your own run and New words records a fresh one with the same settings.

## Mochi and ranks

In Practice, Mochi learns your accuracy in each language and your answer speed, then plays close to that level. A win earns a paw and three paws take you up a rank: House Cat, Tabby, Alley Cat, Bobcat, Lynx, Panther, Tiger. A loss costs one paw but never a rank, and a House Cat loses nothing. Higher ranks make Mochi more accurate and faster. Matches recorded for a ghost duel and mistake replays don't change your rank. Rank and skill are saved in the current browser.

## Rules

Pick any combination of 20 languages. The game shuffles each group of selected languages before using one again. Short matches can cover a subset. The picker remembers your choices on this device. Rising difficulty moves from beginner through intermediate to advanced over the match, or every five rounds in heart modes. Each language includes 300 words and short expressions at three difficulties. Mandarin uses simplified characters and optional pinyin. For 1v1, choose a single duel, first to two wins or first to three. A tie awards neither side a win.

- In a Party, everyone gets the same questions. Guests ready up, then the host starts. Change settings between matches to try a new mix. Changing settings clears ready votes. The host can remove guests in the lobby and between games.
- Last Cat Standing is a three-heart Party game. Survival gives you five hearts. Eliminated players can watch and send reactions. If all remaining players lose their last heart together, they each recover one heart. Rank is based on survival, then correct answers. For other modes the leaderboard uses points, then correct answers. Exact ties display in seat order.
- In Classic and Listening, each correct answer earns 100 points and up to 50 extra for speed. Click or press 1–4. Listening offers normal and 0.75× replays.
- In Memory, study ten cards together for 60 seconds or until everyone presses ready. Try a listening-only quiz after the study phase.
- In Survival, each player starts with five hearts. A miss or timeout costs a heart. Each five rounds reduce the time limit by one second down to three seconds. If both players run out together, they get one heart each and keep dueling until exactly one player is right. Survival has no points. Listening can be enabled here too.
- Replay mistakes draws only from the last duel’s missed words, including either player's misses. Each word appears once in a review deck. Survival reshuffles the review deck as needed. These duels count toward a series. A new series resets wins.
- Word mastery is personal to the current browser. Earn a star by answering a word correctly three times consecutively across duels. A miss resets that word’s streak.
- Use the speaker menu to adjust pronunciation, announcer and effects separately. Three correct answers play a chime. Spoken streaks start at five.

## Hosting and privacy

GitHub Pages serves index.html and audio/ directly. No build step or runtime API key is required. The local MP3s include 6,000 vocabulary clips and 14 announcer clips generated with ElevenLabs. The zero-based vocabulary indexes follow the word table in index.html. Pronunciation and translations may contain errors.

Online rooms use public EMQX and HiveMQ relays. Game messages use the shared room code for encryption. Only share it with trusted friends and use a nickname. The host coordinates the match. Closing that tab ends the party. Public relays can lag or drop connections. Nickname, language choices, audio settings and mastery are saved locally. Scores last for the room session.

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
