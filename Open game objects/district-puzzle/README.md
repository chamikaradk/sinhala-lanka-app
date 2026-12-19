# Discover Sri Lanka — Ayubowan Sinhala Studio

An offline, original, plain HTML/CSS/JavaScript district jigsaw game. The 25 pieces are real simplified administrative district polygons; the artwork is a continuous vintage-style painted landscape inspired by the project owner’s selected retro painting. The same jungle canopy, fields and hills flow across district boundaries. Each district features its own reviewed destination illustration.

## Run
- Open `index.html` in a modern browser after extracting the entire folder. No server, network connection or build is required.
- Alternatively serve this folder with any static web server.
- The expanded map is paired with a single-column scrolling tray that shows approximately three district pieces at a time. On touch screens, scroll through the tray, tap to select a piece, then tap its district. Touch scrolling takes priority over touch dragging. On desktop, drag a piece or click it and the map. Keyboard users can tab to a piece and then a district and press Enter/Space.

## Files
- `index.html`, `styles.css`, `game.js`: playable interface and gameplay.
- `district-data.js`: 25 projected multipolygon/polygon paths, bilingual district names, anchor points, province, short learning clues, and district-specific travel discoveries. No remote data fetch at runtime.
- `TRAVEL-SOURCES.md`: reference links for the travel discoveries and regional food suggestions.
- `assets/district-texture.webp`: default HD continuous landscape rendered from the original artwork at 2560×4160 (twice the previous linear resolution), with a shared hand-painted background, softly blended destination art, and decorative fruit and tropical flower details. The default layout is Orchard Harmony. The original 1280×2080 PNG is retained as a compatibility fallback. The HD rendering uses the original native-resolution landmark and botanical sources; the terrain background retains the intrinsic detail of the original painting. The destination illustration for each district is clipped to that district’s real boundary; no AI-generated island silhouette or stretched image controls geography.
- `assets/map-variants/tropical-harvest.png` and `assets/map-variants/island-in-bloom.png`: alternatives with identical district geography and destination illustrations, but different botanical accents. To change the map design, set `window.SL_PUZZLE_TEXTURE_URL` to its URL before loading the game. The alternate layouts are retained at their original resolution.
- `assets/landmark-atlas.webp`: 5×5 image sheet in district-name order, with one illustration per featured destination. Retained as an optional standalone illustration asset for integration; the game uses exact district pieces for both reward and revisited cards.
- `assets/NotoSansSinhala-Regular.ttf` and license: packaged open font for offline Sinhala lettering.

## Integrate into the existing web app
The simplest isolated integration is an iframe:
```html
<iframe src="/games/district-puzzle/index.html"
        title="Discover Sri Lanka district puzzle"
        style="width:100%;height:1000px;border:0" loading="lazy"></iframe>
```
For direct integration into a view, copy the markup inside `#sl-district-puzzle` (including dialogs) into your page, load its namespaced CSS, load `district-data.js` followed by `game.js` after the DOM is ready, and provide the matching asset path. Set `window.SL_PUZZLE_TEXTURE_URL` and `window.SL_PUZZLE_LANDMARKS_URL` before loading the game if your deployment uses different asset URLs. The CSS body background is only for the standalone page; remove that rule if mounting directly into another interface. Run one puzzle instance per page. No external frameworks are needed.

The game dispatches bubbling DOM CustomEvents on the root:
```js
document.addEventListener('ayubowan:puzzle-piece', (e) => {
  console.log(e.detail); // {game, district, placed, xpDelta, totalXP}
});
document.addEventListener('ayubowan:puzzle-complete', (e) => {
  console.log(e.detail); // {game, placed, xpDelta:50, totalXP, seconds, difficulty, hints}
});
```
The host app should decide how and whether to credit global XP. These events are local to the iframe document if iframe integration is used; a same-origin parent can subscribe to that document, or a vetted postMessage bridge can be added. Do not treat client-side events as authoritative rewards for a competitive/server-backed leaderboard.

Default rewards are 10 XP per correctly placed piece, 8 XP if a hint was used for that piece, and a 50 XP completion bonus (up to 300 XP). Explorer shows the faint artwork as a guide; Master uses a solid opaque island silhouette, hiding all unplaced artwork even with Reference on. Reference still allows individual study previews. Correct placements play a short synthesized reward chime and display a district-specific destination under “Destination alert!”, with a local food suggestion under “Flavor alert” where appropriate. A correct placement opens the same large textured district card as exploration, with an earned-XP badge. Dismiss it by moving away, pressing Escape, or using the close button; it has no automatic countdown. A correct placement unlocks the district: a single click or tap reopens its large artwork and facts in either Reference state. Clicking an empty region without a piece selected does nothing. Hovering highlights the district border in pale ivory in both Reference states, without altering its artwork or triggering a popup. A correct placement still earns its reward regardless of Reference mode. The last district opens the same reward card first; dismissing that card opens the completion dialog. Sound can be turned off using the header control. Progress (including elapsed time, mode, hint use, placements, and sound preference) is saved in localStorage using `ayubowan.sri-lanka-district-puzzle.v1`. Restart clears this game's run only. The app requires neither authentication nor network access and does not send data to an external service.

## Map sources and limitations
Boundaries: Survey Department of Sri Lanka, published via OCHA/HDX (Sri Lanka – Subnational Administrative Boundaries COD-AB), via geoBoundaries gbHumanitarian LKA ADM2 simplified GeoJSON, release commit `9469f09`. CC BY 3.0 IGO.
- https://data.humdata.org/dataset/cod-ab-lka
- https://github.com/wmgeolab/geoBoundaries/raw/9469f09/releaseData/gbHumanitarian/LKA/ADM2/geoBoundaries-LKA-ADM2_simplified.geojson
- https://creativecommons.org/licenses/by/3.0/igo/
- Retrieved file SHA-256: b95d2782d68fb650d5bf307f71a7e973de07494b19bf37cdacfb0a2ed790c4c2

Modifications: geographic coordinates projected to a 640×1040 game coordinate system and rounded to tenths of a display pixel; polygon paths preserved. The map is suitable for an educational puzzle, not navigation. The original painting, whose landmarks sometimes crossed district borders, is no longer used or bundled. A new continuous landmark-free tropical landscape is shared by all districts, with a separately composited, feathered illustration of the featured destination clipped to each district polygon. The association of the 25 destination titles with districts was checked against tourism and heritage sources (see TRAVEL-SOURCES.md). Destinations are symbolic district-level illustrations, not exact geographic point markers, aerial photographs, architectural plans or topographic data. The surrounding scenery is decorative, not a surveyed terrain, river or vegetation map. Mangoes, bananas, oranges, nelli (Indian gooseberries), guavas, plumeria and hibiscus are ornamental motifs, not claims of cultivation or district-exclusive origins. This preserves their factual district associations while keeping the artwork readable at game scale.

Font: Noto Sans Sinhala, SIL Open Font License 1.1 (see packaged license).

## Reference exploration
Click or tap a successfully placed district in either mode. For an unplaced district, turn on Reference, then double-click or double-tap its map region or tray piece. A centered, enlarged rendering of the actual textured district polygon (using the same map texture, path and tight viewBox as the tray piece, with an additional 17% display enlargement) displays fun facts for that district, with a Flavor alert when available. No separate atlas illustration is used in Reference mode. Mouse users can leave the preview to dismiss it after entering its bounds; touch and keyboard users can use the close button or Escape. Shift+Enter opens the preview for the focused district. The reference preview doesn't place pieces, award XP, or change the active piece. A short 400 ms single-click delay for unplaced pieces in Reference mode distinguishes normal placement from double-click exploration; placed pieces open immediately. With Reference off, single-click placement actions remain immediate. Reward unlocks and revisits use the same popup and exact piece artwork; only fresh unlocks show an XP badge. Fourteen of the 25 districts have regional Flavor alerts; the food suggestions include local ingredients or regional traditions, not necessarily exclusive origins.
