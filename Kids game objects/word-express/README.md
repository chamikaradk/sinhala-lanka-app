# අකුරු කෝච්චිය — Sinhala Word Express
Ayubowan Sinhala Studio · Original claymation-inspired Sinhala vocabulary game for ages 5–10.

## Run or integrate
- Open **index.html** in a current browser, or serve the entire `word-express` folder from your web app.
- No build step, libraries, accounts, network calls, or API keys are required. The artwork is bundled as compressed WebP; the Sinhala font is included under the SIL Open Font License (see assets/FONT-LICENSE.txt).
- To embed in an existing web page, use an iframe, e.g. `<iframe src="/games/word-express/index.html" title="Sinhala Word Express" style="width:100%;height:1000px;border:0" loading="lazy"></iframe>`. On mobile let the iframe scroll or adjust its height to fit. The independent document avoids CSS and ID collisions with existing games.
- The standalone HTML version embeds all artwork, scripts and the font. It works offline in modern browsers. Use the folder version if you intend to edit the game.

## Gameplay
Two modes: Word Builder (arrange Sinhala letters/syllables to form a word, ages 5–7) and Sentence Builder (arrange Sinhala words to form a complete sentence, ages 8–10). Both modes use thirty original vocabulary tasks across six stations inspired by locations in Sri Lanka: Colombo, Kandy, Nanu Oya, Ella, Galle and Anuradhapura. These are themed levels, not a claim that the stations are connected by a single direct train line.

Tap or drag a wagon to couple it to the glowing train slot. Every correct placement plays a chime. On delivery, the clay cargo loads, the train whistles and departs, and tickets are awarded. Five deliveries unlock the next station. Hints are optional and give 8 rather than 10 tickets for that delivery; the station bonus is 25 tickets. Spend tickets on alternate locomotive colors in the Engine shed. Users may switch modes or revisit unlocked stations.

## Sinhala pronunciation
The game uses the browser's SpeechSynthesis API and only selects a Sinhala voice (language tag beginning with si). It does not attempt to pronounce Sinhala with English voices. If no Sinhala voice is installed, the picture and English clue remain available in both modes. For an app with real Sinhala recordings or its own Sinhala TTS backend, define a trusted provider before game.js initializes:
```js
window.AYUBOWAN_SINHALA_SPEAK = async (text, {language, rate}) => {
  // Play a matching recording, or request audio from your existing app backend.
  // Never expose a private TTS API key in front-end JS.
};
```
A provider should resolve after playback starts and reject if audio cannot be played. The game otherwise uses synthesized non-speech chimes and whistles, requiring no microphone or data transmission.

## Data and events
- `data.js` contains the stations, vocabulary, Sinhala letter/syllable groups, translations, sample sentences, engine choices, and distractors.
- `game.js` manages progression, tickets, speech, input and animation. It stores progress locally in the browser under `ayubowan-word-express-v1`. An unavailable localStorage does not prevent play, but progress may not persist. Local progress isn't synchronized with an account. The original internal mode IDs `builder` and `master` preserve prior Word Builder and Sentence Builder progress. A previously selected removed mode falls back to Word Builder; legacy counters, tickets and unlocked stations are retained.
- `styles.css` contains responsive styling, clay artwork references and step-based stop-motion effects. Reduced-motion system preferences are respected.
- Custom DOM events on the game root bubble to its parent document:
  - `ayubowan:word-express-delivery`: detail includes station, mode, word, tickets awarded, stationComplete and usedHint.
  - `ayubowan:word-express-station-complete`: detail includes station, mode and cumulative tickets.
  An iframe host can bridge these events through a same-origin integration or a validated postMessage bridge if needed for app-wide XP.
- `assets` contains original AI-generated clay-style artwork, the Sinhala font and license. Cargo objects use a sprite atlas; six individually rendered high-resolution station panoramas use WebP images. The station scenes have a larger responsive train and a subtle pointer-controlled depth effect on desktop; the Island Railway gallery below the carriage controls previews each station and shows its locked, unlocked, current or completed state. Engine filters provide alternate colors.

## Validation
Tested with Chromium at desktop and mobile sizes: correct and incorrect selections, drag-to-slot, touch/tap, all 30 deliveries through all six stations, both modes, station completion, tickets and hint scoring, engine purchases, persistence after reload, and the no-Sinhala-voice fallback. External TTS provider playback is not included; connect and test your service separately.

## Delivery transitions
After each of the first four deliveries, the departing train rolls off to the left while the station scenery zooms in. Next Delivery animates the scenery back to its original scale and a new train arrives from the right. After the fifth delivery, a Congratulations popup celebrates all five cargo objects, their Sinhala words and the existing +25 station bonus. The popup automatically continues after 4.5 seconds, or the learner can select its continue button. A five-wagon train carries the completed cargo across the old station from right to left; a crossfade reveals the next station, then its first word train arrives. At the final station, a journey-complete panel replaces the next-station transition. Choices and hints are unavailable during arrival and the station finale. Reduced-motion mode displays the loaded convoy without travel animation and skips the animated crossfade. The foreground track artwork places the train's wheel treads against the nearest steel rail at desktop and mobile widths. All five locomotive wheel faces roll according to the train's actual horizontal displacement during arrival, departure and the completed-cargo parade. The small wheels turn faster than the driving wheels, and the faces remain stationary while parked or when reduced motion is enabled; the original decorative gold linkage is preserved.
