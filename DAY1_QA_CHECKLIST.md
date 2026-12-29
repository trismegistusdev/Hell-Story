# Hell Story Day 1 Demo QA Checklist

Use this before calling the Day 1 demo ready. This is for testing and polish only, not adding new features.

## Core route smoke test

- **Start game**: title/menu loads, music starts if expected, no console errors.
- **Name input**: player name saves and appears later as `{{player.name}}`.
- **Pronoun picker**: after the name prompt, He/Him, She/Her and They/Them all appear and each one continues to the office call.
- **Pronoun lines**: on the Crash Landing, Sam's and Molly's lines about the player match the pick ("He does not look VIP. He looks like...", "She looks like she owes me...", "They look like they owe me..."). Test all three sets, and check a save/load keeps the pick.
- **Office intro**: office background and office music load.
- **Commute sequence**: traffic background, traffic music, and chaos overlays play in order.
- **Logo sting**: falling animation cuts to black, home-screen logo sting appears, then continues.
- **Crash landing**: Hell landing background appears, confetti overlay plays, all five characters appear.
- **Orientation**: each character introduction displays and hides correctly.
- **Stat allocation**: all buttons are reachable, confirm button enables only when points hit zero.
- **H-Phone receive**: H-Phone UI appears and can be put away.
- **Day activity loop**: each available activity spends stamina and returns to the router.
- **Night texting**: H-Phone message UI appears and date choices are reachable.
- **Chosen date route**: selected girl route plays to `BigD_Message`.
- **Ending**: `Day 1 Complete` appears and the demo ends cleanly.

## Date route checks

Test each date once from a fresh save or by using saves before night choice.

- **Lily**: sincere/flirt choice works, hotel/goodnight branch works, `sleptWithLilyNight1` only changes on upstairs path.
- **Lucy**: office/diner scenes use correct background slot and return to ending.
- **Sam**: arena/bowling scenes use correct background slot and return to ending.
- **Belle**: archive scenes use correct background slot and return to ending.
- **Molly**: workshop/axe range scenes use correct background slot and return to ending.

## Asset replacement checks

When replacing art/audio, update only the filename on the right side of the asset registry in `js/script.js`.

- **Background keys**: confirm every playable `show scene key` has a matching key in `monogatari.assets('scenes', {...})`.
- **Music keys**: confirm every playable `play music key` has a matching key in `monogatari.assets('music', {...})`.
- **SFX keys**: add sound keys only after files exist in `assets/sounds`.
- **Character sprites**: confirm all filenames in `monogatari.characters({...})` exist in `assets/characters`.
- **Logo image**: confirm `assets/images/hellstorylogo.png` is final or intentionally placeholder.

## Mobile checks

Test on real phone Chrome or installed fullscreen Chrome app, not only desktop emulator.

- **Title screen**: logo and buttons fit without clipping.
- **Dialogue textbox**: text is readable, left aligned, and not blocked by browser UI.
- **Choices**: all choices are tappable and wrap cleanly.
- **Stat allocation**: overlay scrolls vertically and confirm button is reachable.
- **H-Phone**: phone UI opens, closes, and does not remain stuck after Hellmazon purchase; Messages cycles random girl threads and Hell Socials displays random selfie posts cleanly.
- **Credits & Ending**: Credits button works from the main menu and displays `@trismegistusart`, and `Day 1 Complete` includes the demo thank-you line.
- **Hellmazon**: daily item can be bought once and UI cleans up afterward.
- **Portrait & Landscape mobile (`Orientation: 'any'`)**: phones render cleanly in portrait without a rotate-device lock screen, and short landscape viewports remain usable or scrollable.

## Audio checks

- **Menu/title music**: not too loud compared to story music.
- **Office & Traffic music**: start cleanly on their scenes and stop before Hell transition cards.
- **Dialogue blips & text speed**: verify `DIALOG_TEXT_SPEED` and `HELL_STORY_DIALOG_SETTINGS` in `js/options.js` pace smoothly, cut immediately on click-to-finish / Skip / Back, and respect the in-game Sound slider.
- **Scene SFX & UI SFX**: verify `sfx_*.wav` story cues (chaos sequence, `*BUZZ*`, message delete, gym/pool/bowling/floor booms, Hell-Mazon pop) and Web Audio menu/stat SFX balance cleanly with music.
- **Date music**: once final tracks are added, verify each date has the right mood.

## Technical checks

Run after JS/CSS edits:

```powershell
node --check js/options.js; node --check js/storage.js; node --check js/main.js; node --check js/script.js
```

Optional manual checks:

- **Console**: no red errors or 404s during a full Day 1 playthrough.
- **Saves & Rollback**: saving before night choice, loading, and rolling back (`Back`) during centered H-Phone chats work cleanly.
- **Refresh**: refreshing the page does not trap the game in a broken overlay.
- **Deployment**: hosted build (`itch.io`/Netlify/local server) serves all assets cleanly and registers `service-worker.js` with no 404s.
