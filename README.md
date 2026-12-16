# WordRush V2

A two-player vocabulary game with 96 entries in each of seven languages, including mainland Mandarin with simplified characters and optional pinyin.

## Publish on GitHub Pages

Extract the ZIP directly into the root of your WordRush checkout. Replace the old `index.html` and keep `audio/` next to it. Commit and push the extracted files to your Pages branch. No build, account setup, API key or database is required. Players on the old version should refresh before joining a V2 room.

## Play

Create a room, choose a mode and send the invite link to a friend. Keep the host tab open. You can also play against Mochi Bot. Click an answer or press 1–4. A correct answer earns 100 points plus up to 50 speed points. Use the speaker or 0.75× button to repeat a word. If your browser blocks automatic playback, tap Replay.

- **Classic** offers 5, 10 or 20 questions in either translation direction or a mix.
- **Listening** plays the recording first. Pick the English meaning.
- **Memory** gives both players 60 seconds with the same ten words. Both can finish studying early. The quiz shuffles those words.
- **Survival** starts each player with five hearts. Misses and timeouts cost one heart. Survive longer to win. Points break ties if both players are eliminated together or survive the full deck with equal hearts.

Missed words can reappear in later rounds or matches. Memory always tests the original ten study cards. Choose Rematch to keep playing, or use Settings as the host to change the next game. Session wins reset when you leave.

## Audio and privacy

The game uses 672 AI-generated vocabulary recordings and 12 announcer lines created with ElevenLabs. The eight subfolders under `audio/` contain numbered MP3 files. Vocabulary file numbers match the zero-based row order in the word list in `index.html`. The game plays these local files without calling ElevenLabs.

Online duels use public EMQX and HiveMQ relays. Game messages are encrypted using the shared room code. Only give that code to the person you want to play. Use a nickname. Your last nickname is saved in this browser. The room and its scores are temporary. If both relays are unavailable you can still practice against the bot.

