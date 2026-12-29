/* global monogatari */

/*
 * HELL STORY SCRIPT GUIDE
 * -----------------------
 * This file is where most of your story lives.
 *
 * Normal narration:
 *   'This text appears with no character name.',
 *
 * Character dialogue:
 *   'li Lily says this.',
 *   'lu Lucy says this.',
 *   'b Belle says this.',
 *   's Sam says this.',
 *   'm Molly says this.',
 *   'y The player says this.',
 *
 * Story sections are labels:
 *   'SceneName': [
 *       'Text goes here',
 *       'jump NextScene'
 *   ],
 *
 * Talking ABOUT the player (he/she/they)? Use the pronoun tokens, never a
 * hardcoded pronoun, because the player picks he/him, she/her, or they/them:
 *   's {{player.They}} look{{player.s}} lost, and {{player.they}} know{{player.s}} it.',
 *   'm Somebody get {{player.them}} a helmet. {{player.Theyre}} going to need it.',
 * "You"/"your" lines need nothing. The full token list and verb rules are at
 * the top of js/pronouns.js. Other characters (Lily, Sam...) keep plain she/her.
 *
 * The safest place to paste new story is inside monogatari.script({ ... })
 * farther down in this file. Add a new label near the section it belongs to,
 * then jump to it from an existing scene.
 */

/* ===== MUSIC FILES =====
 * These names point to files in assets/music.
 * Day 1 uses stable keys here so you can replace filenames without touching story labels.
 * Keep the key on the left the same; change only the filename on the right when adding final tracks.
 * Example: 'office': 'office.mp3' means the script can use:
 *   'play music office with loop'
 */
monogatari.assets('music', {
    'title': 'title.mp3',
    'menu': 'menu.mp3',
    'office': 'office.mp3',
    'traffic': 'traffic.mp3',
    'hellAmbient': 'traffic.mp3',
    'dayFreeTime': 'office.mp3',
    'nightText': 'menu.mp3',
    'dateLily': 'menu.mp3',
    'dateLucy': 'menu.mp3',
    'dateSam': 'traffic.mp3',
    'dateBelle': 'office.mp3',
    'dateMolly': 'traffic.mp3'
});

/* ===== BACKGROUND SCENE FILES =====
 * These names point to files in assets/scenes.
 * Day 1 background placeholders are centralized here for easy art replacement.
 * Keep the key on the left the same; change only the filename on the right when adding final art.
 * To add one:
 * 1. Put the image in assets/scenes.
 * 2. Add it here like 'bedroom': 'bedroom.jpg',
 * 3. Use it below as 'show scene bedroom with fadeIn'
 */
/* FINAL ART DROP-IN: 16 scene keys below still point at labeled
 * PLACEHOLDER PNGs in assets/scenes/placeholders/ (1920x1080). When Ezra draws
 * final art, drop the file in assets/scenes and change ONLY the filename on the right
 * of that key — never the key on the left. Placeholder keys: hellLanding,
 * hellOrientation, hphoneChat, hellMorning, hellmazon, dayGym, dayParkour,
 * dayPool, dayLibrary, dayMeditation, daySocialClub, dateLilyRoom,
 * dateLucyLounge, dateSamArena, dateBelleArchive, dateMollyWorkshop.
 * 'office' and 'traffic' are real photos now; 'dayWork' reuses office.jpg. */
monogatari.assets('scenes', {
    'office': 'office.jpg',
    'traffic': 'traffic.jpg',
    'hellLanding': 'placeholders/hellLanding.png',
    'hellOrientation': 'placeholders/hellOrientation.png',
    'hphoneChat': 'placeholders/hphoneChat.png',
    'hellMorning': 'placeholders/hellMorning.png',
    'hellmazon': 'placeholders/hellmazon.png',
    'dayWork': 'office.jpg',
    'dayGym': 'placeholders/dayGym.png',
    'dayParkour': 'placeholders/dayParkour.png',
    'dayPool': 'placeholders/dayPool.png',
    'dayLibrary': 'placeholders/dayLibrary.png',
    'dayMeditation': 'placeholders/dayMeditation.png',
    'daySocialClub': 'placeholders/daySocialClub.png',
    'dateLilyRoom': 'placeholders/dateLilyRoom.png',
    'dateLucyLounge': 'placeholders/dateLucyLounge.png',
    'dateSamArena': 'placeholders/dateSamArena.png',
    'dateBelleArchive': 'placeholders/dateBelleArchive.png',
    'dateMollyWorkshop': 'placeholders/dateMollyWorkshop.png'
});

/* Voice blip SFX for per-character typewriter dialogue + Day 1 scene sound effects. */
monogatari.assets('sounds', {
    'blip_lily': 'blip_lily.wav',
    'blip_lucy': 'blip_lucy.wav',
    'blip_belle': 'blip_belle.wav',
    'blip_sam': 'blip_sam.wav',
    'blip_molly': 'blip_molly.wav',
    'blip_you': 'blip_you.wav',
    'blip_narrator': 'blip_narrator.wav',
    'blip_unknown': 'blip_unknown.wav',
    'buzz': 'sfx_buzz.wav',
    'msg_delete': 'sfx_msg_delete.wav',
    'semi_horn': 'sfx_semi_horn.wav',
    'sinkhole': 'sfx_sinkhole.wav',
    'bikers': 'sfx_bikers.wav',
    'glitch': 'sfx_glitch.wav',
    'banana_slip': 'sfx_banana_slip.wav',
    'fall_thud': 'sfx_fall_thud.wav',
    'table_crash': 'sfx_table_crash.wav',
    'confetti': 'sfx_confetti.wav',
    'weights_clang': 'sfx_weights_clang.wav',
    'splash_lava': 'sfx_splash_lava.wav',
    'hellmazon_pop': 'sfx_hellmazon_pop.wav',
    'boom_crash': 'sfx_boom_crash.wav'
});


/* ===== NOTIFICATIONS & MESSAGES =====
 * Optional engine popups/help messages.
 * You probably will not touch this for normal story writing.
 */
monogatari.action('Notification').notifications({
    'Welcome': { title: 'Welcome to Hell!', body: 'This is Hell Story.', icon: '' }
});

monogatari.action('Message').messages({
    'Help': { title: 'Agenda-666 Orientation', subtitle: 'How Day 1 Works', body: 'Spend your 3 daytime blocks training stats, working for Souls, or checking your H-Phone (free). At 0 blocks, pick one demon for your Night Date.' }
});

/* ===== GAME STORAGE / VARIABLES =====
 * Storage is the game's memory: name, stats, money, affection, flags.
 * You can display a value in dialogue with {{variableName}}.
 * Example:
 *   'y I have {{money}} souls.'
 */
/* ===== DEMO CREDITS SCREEN =====
 * Monogatari automatically adds a "Credits" button on the main menu when
 * monogatari.configuration('credits', ...) has entries.
 */
monogatari.configuration('credits', {
    'Thank You For Playing': {
        '_thanks': 'Thank you for playing the demo! Follow me @trismegistusart for updates!'
    },
    'Hell Story · Day 1 Demo': {
        'Created By': '@trismegistusart',
        'Updates & Art': '@trismegistusart',
        'Engine': 'Monogatari'
    }
});

monogatari.storage({
    player: { name: '' },
    completedStatSpread: false,
    lilyAffection: 0, lucyAffection: 0, mollyAffection: 0, belleAffection: 0, samAffection: 0,
    sleptWithLilyNight1: false,
    receivedHPhone: false,
    STRENGTH: 1, DEXTERITY: 1, CONSTITUTION: 1, INTELLIGENCE: 1, WISDOM: 1, RIZZ: 1,
    currentDay: 1, dayStamina: 3, money: 10,
    didGymToday: false, didReadToday: false, didChillToday: false, didWorkToday: false, 
    didParkourToday: false, didPoolToday: false, didPartyToday: false,
    boughtItemToday: false,
    activeItemName: '', activeItemBuffs: {}, dailyShopItems: [],
    _activeSocialPostId: '', _lastSocialPostId: '', _socialReaction: '',
    _activeMessageThread: '', _lastMessageThread: ''
});

/* ===== CHARACTERS =====
 * Dialogue codes:
 * y = You/player, li = Lily, lu = Lucy, b = Belle, s = Sam, m = Molly.
 * Sprite images live in assets/characters.
 */
/* ===== EXPRESSION SPRITES =====
 * Each girl has one drawn sprite so far, so every expression variant below
 * points at that same file as a placeholder. When Ezra draws an expression,
 * save it as e.g. assets/characters/lily_happy.png and change only the
 * filename on the right of that variant — the key on the left stays the same.
 * Change expressions in a scene with e.g.:
 *   'show character li happy at bigLeft with fadeIn'
 * (re-show the character with the new sprite key at the same position).
 * Inline '// EXPRESSION:' notes in the Day 1 routes mark the first few
 * swaps that are already wired; add more the same way wherever a mood shifts.
 */
monogatari.characters({
    y: { name: 'You'},
    li: { name: 'Lily', color: '#d96f72', sprites: { normal: 'lily.png', happy: 'placeholders/lily_happy.png', unhappy: 'placeholders/lily_unhappy.png', sad: 'placeholders/lily_sad.png', angry: 'placeholders/lily_angry.png', flustered: 'placeholders/lily_flustered.png', smug: 'placeholders/lily_smug.png' }},
    lu: { name: 'Lucy', color: '#9797bb', sprites: { normal: 'lucy.png', happy: 'placeholders/lucy_happy.png', unhappy: 'placeholders/lucy_unhappy.png', sad: 'placeholders/lucy_sad.png', angry: 'placeholders/lucy_angry.png', flustered: 'placeholders/lucy_flustered.png', smug: 'placeholders/lucy_smug.png' } },
    b: { name: 'Belle', color: '#9370db', sprites: { normal: 'belle.png', happy: 'placeholders/belle_happy.png', unhappy: 'placeholders/belle_unhappy.png', sad: 'placeholders/belle_sad.png', angry: 'placeholders/belle_angry.png', flustered: 'placeholders/belle_flustered.png', smug: 'placeholders/belle_smug.png' } },
    s: { name: 'Sam', color: '#ff989f', sprites: { normal: 'sam.png', happy: 'placeholders/sam_happy.png', unhappy: 'placeholders/sam_unhappy.png', sad: 'placeholders/sam_sad.png', angry: 'placeholders/sam_angry.png', flustered: 'placeholders/sam_flustered.png', smug: 'placeholders/sam_smug.png' } },
    m: { name: 'Molly', color: '#b6e9ba', sprites: { normal: 'molly.png', happy: 'placeholders/molly_happy.png', unhappy: 'placeholders/molly_unhappy.png', sad: 'placeholders/molly_sad.png', angry: 'placeholders/molly_angry.png', flustered: 'placeholders/molly_flustered.png', smug: 'placeholders/molly_smug.png' } }
});

/* ===== HELPER FUNCTIONS =====
 * These are reusable engine helpers. If you are only writing story, skip down
 * to MAIN SCRIPT. Use these helpers inside scenes when stats/flags change.
 */

// Adds or subtracts from a storage variable.
// Example: changeVar('lilyAffection', 1),
// Example: changeVar('money', -3),
function changeVar(varName, amount) {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                this._oldValue = storage[varName];
                storage[varName] = (storage[varName] || 0) + amount;
                storage._lastChangeText = `${varName} ${amount >= 0 ? '+' : ''}${amount}`;
                monogatari.storage(storage);
                return true;
            },
            Reverse: function() {
                const storage = monogatari.storage();
                storage[varName] = this._oldValue;
                monogatari.storage(storage);
                return true;
            }
        }
    };
}

// Sets a storage variable to one exact value.
// Example: setVar('receivedHPhone', true),
function setVar(varName, value) {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                this._oldValue = storage[varName];
                storage[varName] = value;
                monogatari.storage(storage);
                return true;
            },
            Reverse: function() {
                const storage = monogatari.storage();
                storage[varName] = this._oldValue;
                monogatari.storage(storage);
                return true;
            }
        }
    };
}

const CHAOS_BANANA_PEEL_SVG = `
<svg class="hell-chaos-svg hell-chaos-svg--banana" viewBox="0 0 120 82" aria-hidden="true" focusable="false">
  <!-- Back curled peel -->
  <path d="M58 24 C62 34, 72 44, 92 48 C82 54, 68 52, 56 40 Z" fill="#d99b1e" stroke="#4a2e05" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Left flared peel -->
  <path d="M54 24 C45 42, 26 56, 8 54 C16 64, 38 66, 54 45 Z" fill="#ffe156" stroke="#4a2e05" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Front middle peel -->
  <path d="M56 24 C56 44, 50 62, 42 74 C56 74, 66 60, 64 38 Z" fill="#ffcf33" stroke="#4a2e05" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Right flared peel -->
  <path d="M62 24 C74 40, 94 52, 112 52 C106 64, 84 68, 63 44 Z" fill="#ffd942" stroke="#4a2e05" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Stem nub & peel tips -->
  <path d="M52 24 L53 8 C54 5, 62 5, 63 8 L64 24 Z" fill="#6b4410" stroke="#3a2204" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M8 54 C11 55, 13 58, 15 61" stroke="#4a2e05" stroke-width="3" stroke-linecap="round"/>
  <path d="M112 52 C109 54, 107 58, 105 60" stroke="#4a2e05" stroke-width="3" stroke-linecap="round"/>
  <path d="M42 74 C45 72, 48 72, 50 71" stroke="#4a2e05" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const CHAOS_HUMAN_FALLING_SVG = `
<svg class="hell-chaos-svg hell-chaos-svg--human" viewBox="0 0 120 140" aria-hidden="true" focusable="false">
  <g fill="#050406" stroke="#ff424c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <!-- Gender-neutral silhouette: oval head, neutral torso, flailing arms & kicking legs -->
    <circle cx="60" cy="24" r="13"/>
    <!-- Left arm thrown up -->
    <path d="M49 41 L30 28 L16 14 C13 11, 18 6, 22 9 L36 22 L51 35 Z"/>
    <!-- Right arm thrown out -->
    <path d="M71 41 L92 31 L106 18 C110 15, 114 21, 110 25 L96 39 L69 47 Z"/>
    <!-- Torso -->
    <path d="M47 40 C47 36, 73 36, 73 40 L71 78 C71 82, 49 82, 49 78 Z"/>
    <!-- Left leg bent/flailing -->
    <path d="M51 77 L35 103 L22 122 C19 126, 26 131, 30 127 L45 108 L59 81 Z"/>
    <!-- Right leg kicked out -->
    <path d="M62 81 L78 106 L94 128 C97 132, 104 127, 101 122 L86 99 L70 77 Z"/>
  </g>
</svg>`;

// Plays a short comic overlay over the current scene, then removes it.
// Keep this generic: story labels only need showChaosEffect('semi'), etc.
function showChaosEffect(type, duration = 1300) {
    return {
        Function: {
            Apply: function() {
                // Block keyboard/skip advance until this finishes (the engine unblocks when the Promise resolves).
                monogatari.global('block', true);
                return new Promise((resolve) => {
                    const oldOverlay = document.querySelector('.hell-story-chaos-overlay');

                    if (oldOverlay) {
                        oldOverlay.remove();
                    }

                    const overlay = document.createElement('div');
                    overlay.className = `hell-story-chaos-overlay hell-story-chaos--${type}`;
                    const mainHtml = type === 'banana'
                        ? CHAOS_BANANA_PEEL_SVG
                        : type === 'falling'
                            ? CHAOS_HUMAN_FALLING_SVG
                            : '';
                    const fxHtml = type === 'banana'
                        ? CHAOS_HUMAN_FALLING_SVG
                        : '';
                    overlay.innerHTML = `
                        <div class="hell-story-chaos__road"></div>
                        <div class="hell-story-chaos__car"></div>
                        <div class="hell-story-chaos__main">${mainHtml}</div>
                        <div class="hell-story-chaos__fx">${fxHtml}</div>
                        <div class="hell-story-chaos__caption"></div>
                    `;

                    document.body.appendChild(overlay);

                    window.setTimeout(() => {
                        overlay.remove();
                        resolve(true);
                    }, duration);
                });
            },
            Reverse: function() {
                document.querySelector('.hell-story-chaos-overlay')?.remove();
                return true;
            }
        }
    };
}

function showHellStoryLogoSting(duration = 2600) {
    return {
        Function: {
            Apply: function() {
                // Block keyboard/skip advance until this finishes (the engine unblocks when the Promise resolves).
                monogatari.global('block', true);
                return new Promise((resolve) => {
                    document.querySelector('.hell-story-logo-sting')?.remove();

                    const overlay = document.createElement('div');
                    overlay.className = 'hell-story-logo-sting';
                    overlay.innerHTML = `
                        <div class="hell-story-logo-sting__embers">
                            <svg class="hell-story-logo-sting__flames hell-story-logo-sting__flames--back" viewBox="0 0 1600 760" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                                <defs><linearGradient id="sting-fl-soot" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#210d0e"/><stop offset="52%" stop-color="#150809"/><stop offset="100%" stop-color="#0b0405"/></linearGradient></defs><path d="M -50 770 L -45.0 443.8 C -16.5 394.8, -21.1 343.3, -53.1 315.0 C -37.1 344.2, -24.3 407.7, -15.4 401.2 C -6.5 385.0, 8.2 389.7, 18.9 370.2 C 26.0 409.1, 35.1 444.7, 44.0 477.2 C 61.7 404.0, 54.3 326.9, 34.4 284.5 C 42.1 338.1, 87.1 420.5, 99.3 490.6 C 106.7 440.5, 75.7 421.0, 84.6 375.5 C 95.0 398.3, 113.0 413.9, 121.9 400.2 C 138.2 354.7, 131.9 303.9, 163.1 262.9 C 152.7 320.4, 172.1 408.9, 173.6 484.2 C 181.3 415.9, 152.7 367.1, 161.9 305.0 C 172.7 336.1, 185.4 361.9, 194.6 343.3 C 211.5 281.2, 224.2 229.6, 256.5 173.7 C 245.7 258.2, 248.8 388.3, 250.4 498.9 C 281.3 374.0, 270.1 242.5, 235.3 170.1 C 248.8 245.4, 325.7 361.1, 346.9 459.5 C 372.5 342.4, 386.2 219.0, 357.4 151.2 C 371.8 204.1, 372.5 288.8, 380.5 277.0 C 388.5 247.6, 393.8 259.3, 403.4 224.1 C 409.8 294.6, 418.9 386.3, 426.9 445.1 C 452.8 314.2, 442.8 176.4, 413.7 100.6 C 425.0 204.3, 490.0 363.8, 507.8 499.3 C 505.1 351.5, 562.4 195.8, 586.6 110.2 C 577.2 191.8, 573.7 317.2, 575.0 423.8 C 582.6 352.1, 554.1 332.9, 563.2 267.7 C 573.8 300.3, 588.6 314.7, 597.7 295.1 C 614.4 229.9, 631.1 156.6, 662.9 97.9 C 652.3 175.7, 649.2 295.4, 650.7 397.2 C 647.5 311.3, 708.8 220.8, 736.9 171.0 C 726.0 252.3, 727.4 377.4, 728.9 483.7 C 751.5 342.6, 755.4 194.0, 730.0 112.3 C 742.7 165.9, 750.7 273.8, 757.8 261.9 C 764.8 232.2, 780.2 235.3, 788.6 199.7 C 794.3 271.0, 792.4 350.2, 799.5 409.7 C 824.7 284.4, 816.9 152.5, 788.5 80.0 C 802.7 140.9, 819.1 240.6, 827.0 227.1 C 834.9 193.2, 842.0 225.1, 851.5 184.5 C 857.8 265.7, 870.4 350.7, 878.3 418.4 C 875.7 327.7, 929.2 232.1, 952.4 179.6 C 943.4 248.1, 941.4 353.5, 942.7 443.1 C 950.1 373.9, 923.7 326.9, 932.5 263.9 C 942.8 295.4, 958.2 325.7, 967.0 306.8 C 983.2 243.8, 968.8 185.0, 999.7 128.3 C 989.4 197.2, 1014.9 303.3, 1016.4 393.4 C 1012.3 270.3, 1061.1 140.7, 1097.9 69.4 C 1083.6 171.4, 1116.5 328.4, 1118.6 461.9 C 1142.5 354.0, 1139.3 240.6, 1112.4 178.1 C 1125.9 227.7, 1141.7 307.9, 1149.2 296.9 C 1156.6 269.4, 1173.9 274.2, 1182.9 241.2 C 1188.9 307.3, 1185.9 398.5, 1193.4 453.6 C 1219.5 379.8, 1217.1 302.1, 1187.6 259.3 C 1202.3 283.0, 1217.8 320.0, 1226.0 314.8 C 1234.2 301.6, 1242.9 302.3, 1252.7 286.5 C 1259.2 318.1, 1267.0 364.5, 1275.2 390.8 C 1297.6 295.9, 1292.8 196.1, 1267.6 141.1 C 1280.2 204.5, 1294.5 343.6, 1301.5 329.5 C 1308.5 294.3, 1321.2 326.5, 1329.6 284.3 C 1335.2 368.7, 1338.1 422.6, 1345.1 493.0 C 1352.3 450.4, 1321.0 426.2, 1329.7 387.5 C 1339.8 406.9, 1358.0 416.8, 1366.7 405.2 C 1382.6 366.5, 1380.8 334.4, 1411.1 299.6 C 1401.0 319.6, 1415.8 350.3, 1417.2 376.4 C 1423.6 347.8, 1401.1 337.3, 1408.8 311.3 C 1417.7 324.3, 1428.3 335.3, 1435.9 327.6 C 1450.0 301.6, 1451.6 269.8, 1478.4 246.4 C 1469.5 301.8, 1479.8 387.0, 1481.1 459.4 C 1477.1 373.3, 1534.9 282.8, 1570.4 233.0 C 1556.6 272.7, 1577.6 333.8, 1579.5 385.7 C 1600.5 347.3, 1614.9 306.8, 1591.4 284.5 C 1603.2 322.7, 1605.5 406.7, 1612.0 398.2 C 1618.6 376.9, 1625.5 393.2, 1633.3 367.7 C 1638.6 418.7, 1638.5 454.4, 1645.0 496.8 L 1650 770 Z" fill="url(#sting-fl-soot)" opacity="0.85"/>
                                <defs><linearGradient id="sting-fl-crimson-dark" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#3e1513"/><stop offset="55%" stop-color="#280c0b"/><stop offset="100%" stop-color="#170607"/></linearGradient></defs><path d="M -50 770 L -45.0 559.4 C -37.1 518.5, -69.6 504.3, -60.1 467.2 C -49.0 485.7, -27.6 500.6, -18.1 489.5 C -0.6 452.3, -14.9 407.0, 18.4 373.6 C 7.3 416.7, 32.8 483.2, 34.4 539.6 C 40.4 493.2, 14.2 481.4, 21.4 439.2 C 29.8 460.3, 41.6 473.0, 48.8 460.4 C 62.0 418.2, 74.9 366.6, 100.1 328.7 C 91.7 373.2, 93.1 441.8, 94.3 500.0 C 90.8 440.2, 149.3 377.2, 180.9 342.6 C 168.6 383.4, 180.4 446.2, 182.1 499.6 C 207.4 443.6, 206.7 384.6, 178.2 352.2 C 189.3 404.6, 243.8 485.2, 261.2 553.7 C 282.6 441.0, 300.2 322.3, 276.1 257.1 C 288.2 312.8, 291.0 408.9, 297.7 396.6 C 304.4 365.6, 309.7 365.6, 317.8 328.5 C 323.2 402.8, 321.6 504.7, 328.3 566.7 C 347.0 468.4, 342.1 365.0, 321.1 308.1 C 331.6 339.2, 336.5 390.5, 342.4 383.6 C 348.2 366.4, 361.0 368.0, 368.0 347.3 C 372.7 388.8, 380.9 446.3, 386.7 480.9 C 396.1 449.3, 369.2 438.0, 380.5 409.3 C 393.6 423.6, 403.8 436.3, 415.0 427.7 C 435.7 399.0, 449.0 363.3, 488.4 337.5 C 475.3 376.2, 478.7 435.7, 480.6 486.3 C 487.6 416.5, 462.4 383.3, 470.8 319.8 C 480.6 351.5, 490.3 377.3, 498.7 358.2 C 514.1 294.8, 526.2 226.2, 555.6 169.2 C 545.8 258.3, 549.2 395.5, 550.6 512.1 C 568.2 380.1, 575.1 241.2, 555.2 164.8 C 565.2 239.5, 567.7 410.8, 573.2 394.2 C 578.7 352.8, 585.6 370.7, 592.2 320.9 C 596.6 420.4, 600.3 496.6, 605.8 579.5 C 628.0 429.1, 627.0 270.9, 602.0 183.8 C 614.5 234.9, 628.5 321.1, 635.4 309.7 C 642.4 281.3, 659.7 296.4, 668.0 262.3 C 673.6 330.4, 668.4 411.1, 675.3 467.9 C 700.5 369.8, 701.2 266.6, 672.9 209.8 C 687.1 257.4, 693.8 350.4, 701.6 339.8 C 709.5 313.4, 715.2 331.2, 724.6 299.5 C 730.9 362.9, 746.0 421.2, 753.9 474.0 C 760.8 415.4, 738.9 374.7, 747.2 321.4 C 756.8 348.1, 767.1 359.6, 775.3 343.7 C 790.5 290.4, 788.1 255.6, 817.0 207.7 C 807.4 277.4, 821.4 384.8, 822.7 476.0 C 832.1 404.6, 793.7 378.7, 804.9 313.8 C 817.9 346.2, 833.6 373.6, 844.7 354.2 C 865.2 289.3, 876.8 210.1, 915.9 151.7 C 902.8 253.7, 914.0 410.5, 915.9 543.8 C 922.7 457.8, 896.7 397.5, 904.9 319.3 C 914.4 358.4, 928.4 376.5, 936.6 353.1 C 951.6 274.9, 941.4 223.3, 970.0 152.9 C 960.5 250.2, 982.6 399.9, 983.9 527.1 C 1011.5 428.7, 1035.5 325.2, 1004.5 268.2 C 1016.6 332.0, 1051.2 430.1, 1070.1 513.5 C 1086.8 404.6, 1095.0 290.0, 1076.2 227.0 C 1085.6 278.4, 1088.2 386.5, 1093.4 375.1 C 1098.6 346.6, 1108.2 355.1, 1114.5 320.8 C 1118.7 389.4, 1117.0 455.4, 1122.3 512.5 C 1146.5 421.8, 1150.7 326.3, 1123.4 273.8 C 1137.1 313.3, 1144.4 395.6, 1152.0 386.8 C 1159.6 364.9, 1175.4 376.1, 1184.4 349.8 C 1190.5 402.4, 1190.4 449.2, 1198.0 493.0 C 1204.8 441.3, 1179.4 432.0, 1187.5 384.9 C 1197.0 408.5, 1205.8 430.9, 1213.9 416.8 C 1228.9 369.7, 1247.1 300.2, 1275.6 257.9 C 1266.1 318.6, 1264.4 412.1, 1265.8 491.5 C 1275.8 436.1, 1235.3 397.0, 1247.2 346.7 C 1261.2 371.9, 1285.4 385.2, 1297.3 370.1 C 1319.2 319.8, 1337.8 285.1, 1379.6 239.8 C 1365.6 320.1, 1363.4 443.5, 1365.4 548.5 C 1383.8 430.2, 1394.1 305.6, 1373.3 237.2 C 1383.7 288.8, 1391.0 405.0, 1396.7 393.6 C 1402.5 364.9, 1407.6 385.5, 1414.5 351.1 C 1419.1 419.9, 1417.2 466.5, 1423.0 523.8 C 1443.6 419.3, 1442.5 309.2, 1419.3 248.7 C 1430.9 303.1, 1439.5 414.2, 1445.9 402.1 C 1452.4 371.9, 1466.9 386.5, 1474.6 350.2 C 1479.8 422.8, 1480.9 490.5, 1487.4 550.9 C 1510.1 442.8, 1523.0 329.0, 1497.5 266.4 C 1510.2 323.5, 1510.8 448.1, 1517.9 435.4 C 1525.0 403.6, 1535.9 407.3, 1544.4 369.2 C 1550.1 445.4, 1551.3 520.4, 1558.4 584.0 C 1567.1 542.5, 1540.0 536.0, 1550.4 498.4 C 1562.5 517.2, 1569.7 532.6, 1580.1 521.3 C 1599.2 483.6, 1603.4 429.4, 1639.8 395.5 C 1627.7 431.6, 1643.3 487.2, 1645.0 534.4 L 1650 770 Z" fill="url(#sting-fl-crimson-dark)" opacity="0.88"/><path d="M 827.9 87.3 C 833.0 95.6, 834.2 102.5, 831.7 104.6 C 829.2 102.5, 826.1 95.6, 827.9 87.3 Z" fill="#5e2116" opacity="0.65"/><path d="M 171.3 220.7 C 179.5 232.1, 180.8 241.6, 176.5 244.4 C 172.2 241.6, 167.7 232.1, 171.3 220.7 Z" fill="#5e2116" opacity="0.65"/><path d="M 1400.9 123.5 C 1405.3 134.2, 1402.7 143.1, 1398.9 145.8 C 1395.2 143.1, 1394.8 134.2, 1400.9 123.5 Z" fill="#5e2116" opacity="0.65"/><path d="M 1227.8 202.1 C 1231.3 212.1, 1229.1 220.4, 1226.0 222.9 C 1222.9 220.4, 1222.7 212.1, 1227.8 202.1 Z" fill="#5e2116" opacity="0.65"/><path d="M 1038.5 81.2 C 1044.8 89.5, 1047.7 96.5, 1045.4 98.6 C 1043.1 96.5, 1038.4 89.5, 1038.5 81.2 Z" fill="#5e2116" opacity="0.65"/><path d="M 1266.0 148.0 C 1269.4 153.9, 1270.1 158.9, 1268.4 160.4 C 1266.7 158.9, 1264.7 153.9, 1266.0 148.0 Z" fill="#5e2116" opacity="0.65"/><path d="M 198.8 303.5 C 204.7 310.3, 207.0 316.0, 204.6 317.7 C 202.1 316.0, 198.0 310.3, 198.8 303.5 Z" fill="#5e2116" opacity="0.65"/><path d="M 827.7 139.8 C 836.2 149.3, 839.6 157.2, 836.3 159.6 C 832.9 157.2, 826.9 149.3, 827.7 139.8 Z" fill="#5e2116" opacity="0.65"/><path d="M 1077.9 260.5 C 1081.5 266.4, 1082.3 271.4, 1080.5 272.8 C 1078.7 271.4, 1076.6 266.4, 1077.9 260.5 Z" fill="#5e2116" opacity="0.65"/><path d="M 195.3 323.7 C 201.9 331.8, 203.2 338.5, 199.9 340.6 C 196.7 338.5, 192.9 331.8, 195.3 323.7 Z" fill="#5e2116" opacity="0.65"/><path d="M 176.2 190.6 C 177.7 196.6, 175.9 201.5, 174.1 203.0 C 172.2 201.5, 172.7 196.6, 176.2 190.6 Z" fill="#5e2116" opacity="0.65"/><path d="M 955.5 98.3 C 960.1 107.3, 958.2 114.8, 954.6 117.0 C 951.0 114.8, 950.1 107.3, 955.5 98.3 Z" fill="#5e2116" opacity="0.65"/><path d="M 792.1 279.0 C 793.9 287.8, 790.2 295.1, 787.5 297.3 C 784.8 295.1, 786.2 287.8, 792.1 279.0 Z" fill="#5e2116" opacity="0.65"/><path d="M 937.8 195.2 C 941.0 202.7, 940.6 208.9, 938.5 210.8 C 936.4 208.9, 935.2 202.7, 937.8 195.2 Z" fill="#5e2116" opacity="0.65"/><path d="M 1260.7 316.5 C 1261.9 325.7, 1256.4 333.3, 1253.1 335.6 C 1249.8 333.3, 1252.7 325.7, 1260.7 316.5 Z" fill="#5e2116" opacity="0.65"/><path d="M 742.1 200.9 C 746.0 210.3, 745.3 218.1, 742.6 220.5 C 740.0 218.1, 738.7 210.3, 742.1 200.9 Z" fill="#5e2116" opacity="0.65"/><path d="M 987.1 186.7 C 989.5 194.2, 987.8 200.4, 985.7 202.2 C 983.5 200.4, 983.5 194.2, 987.1 186.7 Z" fill="#5e2116" opacity="0.65"/><path d="M 425.0 254.3 C 427.5 260.5, 426.9 265.6, 425.1 267.1 C 423.3 265.6, 422.6 260.5, 425.0 254.3 Z" fill="#5e2116" opacity="0.65"/><path d="M 775.5 223.7 C 778.8 234.5, 775.6 243.6, 772.2 246.3 C 768.8 243.6, 769.3 234.5, 775.5 223.7 Z" fill="#5e2116" opacity="0.65"/><path d="M 857.4 136.6 C 865.3 147.8, 867.7 157.2, 864.2 160.0 C 860.7 157.2, 855.6 147.8, 857.4 136.6 Z" fill="#5e2116" opacity="0.65"/><path d="M 281.1 327.7 C 282.9 335.1, 279.7 341.2, 277.1 343.0 C 274.5 341.2, 275.8 335.1, 281.1 327.7 Z" fill="#5e2116" opacity="0.65"/><path d="M 293.7 186.0 C 298.5 194.2, 297.8 201.1, 294.6 203.1 C 291.5 201.1, 289.8 194.2, 293.7 186.0 Z" fill="#5e2116" opacity="0.65"/><path d="M 1400.1 209.1 C 1401.5 220.1, 1395.7 229.2, 1392.2 231.9 C 1388.6 229.2, 1391.6 220.1, 1400.1 209.1 Z" fill="#5e2116" opacity="0.65"/><path d="M 214.5 200.0 C 220.0 208.2, 221.9 215.0, 219.6 217.1 C 217.2 215.0, 213.5 208.2, 214.5 200.0 Z" fill="#5e2116" opacity="0.65"/><path d="M 1341.9 149.3 C 1346.1 159.8, 1344.8 168.5, 1341.6 171.1 C 1338.4 168.5, 1337.3 159.8, 1341.9 149.3 Z" fill="#5e2116" opacity="0.65"/><path d="M 1334.3 110.1 C 1340.7 117.7, 1343.7 124.1, 1341.4 126.1 C 1339.1 124.1, 1334.3 117.7, 1334.3 110.1 Z" fill="#5e2116" opacity="0.65"/>
                            </svg>
                            <svg class="hell-story-logo-sting__flames hell-story-logo-sting__flames--mid" viewBox="0 0 1600 760" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                                <defs><linearGradient id="sting-fl-crimson-mid" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#662218"/><stop offset="52%" stop-color="#471510"/><stop offset="100%" stop-color="#280a09"/></linearGradient></defs><path d="M -50 770 L -45.0 554.5 C -47.4 487.9, -6.9 417.8, 14.8 379.2 C 6.4 431.3, 14.2 511.5, 15.4 579.6 C 43.6 487.3, 60.0 390.1, 28.3 336.7 C 40.6 401.1, 84.1 500.1, 103.5 584.3 C 123.9 494.1, 131.5 399.1, 108.5 346.9 C 120.0 387.2, 129.9 464.2, 136.3 455.3 C 142.6 432.9, 154.0 443.4, 161.6 416.5 C 166.7 470.2, 160.9 526.0, 167.2 570.7 C 192.8 473.0, 206.4 370.2, 177.6 313.6 C 188.8 397.9, 229.6 527.6, 247.1 637.9 C 253.9 596.2, 232.8 579.0, 240.9 541.1 C 250.3 560.1, 255.9 577.4, 264.0 566.0 C 278.8 528.1, 284.8 482.4, 313.0 448.3 C 303.6 497.7, 313.0 573.7, 314.3 638.4 C 311.7 536.8, 361.8 430.0, 385.9 371.2 C 376.5 427.4, 379.9 513.9, 381.3 587.4 C 388.6 529.1, 356.5 517.4, 365.3 464.4 C 375.5 490.9, 396.0 510.1, 404.8 494.2 C 421.0 441.2, 414.3 370.1, 445.0 322.4 C 434.8 392.7, 453.1 501.0, 454.6 593.0 C 470.6 466.9, 469.2 334.1, 451.1 261.1 C 460.2 312.2, 471.8 418.4, 476.8 407.1 C 481.8 378.7, 487.9 387.8, 493.9 353.8 C 498.0 421.9, 499.7 488.3, 504.8 545.1 C 531.6 458.6, 543.2 367.5, 513.1 317.4 C 524.8 397.4, 570.1 520.6, 588.5 625.3 C 610.4 511.1, 620.5 390.9, 595.8 324.8 C 605.4 388.7, 641.9 487.1, 657.0 570.7 C 654.1 458.7, 696.7 340.9, 722.8 276.1 C 712.6 351.9, 727.9 468.4, 729.4 567.5 C 736.0 515.7, 710.0 503.5, 718.0 456.4 C 727.3 480.0, 739.9 503.5, 747.9 489.4 C 762.6 442.3, 769.7 374.5, 797.7 332.1 C 788.3 413.1, 794.6 537.6, 795.9 643.5 C 819.5 536.2, 840.2 423.3, 813.7 361.2 C 826.9 407.6, 832.9 509.4, 840.2 499.1 C 847.6 473.4, 858.0 491.5, 866.9 460.6 C 872.8 522.4, 862.3 567.0, 869.6 618.5 C 893.4 494.4, 909.5 363.8, 882.8 291.9 C 896.2 343.8, 902.8 425.9, 910.2 414.3 C 917.6 385.5, 929.3 396.9, 938.2 362.2 C 944.1 431.5, 936.4 522.6, 943.9 580.3 C 969.9 473.1, 969.6 360.3, 940.3 298.3 C 954.9 352.4, 960.5 448.1, 968.6 436.0 C 976.7 406.0, 984.3 426.3, 994.1 390.2 C 1000.6 462.4, 1017.1 538.8, 1025.3 598.9 C 1023.3 525.4, 1057.4 448.0, 1074.9 405.5 C 1068.1 461.4, 1073.0 547.4, 1073.9 620.5 C 1071.2 537.6, 1114.6 450.3, 1139.2 402.3 C 1129.6 457.7, 1140.9 543.0, 1142.3 615.5 C 1139.1 543.8, 1187.0 468.3, 1215.5 426.8 C 1204.4 469.1, 1219.8 534.2, 1221.4 589.5 C 1241.3 510.4, 1243.7 427.2, 1221.3 381.4 C 1232.5 428.7, 1239.1 522.3, 1245.3 511.8 C 1251.5 485.5, 1258.5 511.5, 1266.0 480.0 C 1271.0 543.1, 1277.4 591.6, 1283.7 644.2 C 1308.7 515.3, 1323.1 379.7, 1294.9 305.1 C 1305.8 372.2, 1344.8 475.5, 1362.0 563.3 C 1382.9 464.3, 1399.9 360.1, 1376.4 302.8 C 1385.6 377.4, 1413.0 492.1, 1427.4 589.7 C 1434.0 554.3, 1409.9 539.7, 1417.8 507.5 C 1427.0 523.6, 1438.4 536.5, 1446.3 526.9 C 1460.7 494.7, 1452.4 457.8, 1480.0 428.8 C 1470.8 476.8, 1491.7 550.5, 1493.0 613.2 C 1490.2 500.7, 1522.5 382.2, 1547.8 317.1 C 1538.0 395.2, 1562.1 515.5, 1563.5 617.7 C 1589.6 537.4, 1589.4 452.9, 1560.0 406.4 C 1571.4 468.8, 1627.1 564.9, 1645.0 646.5 L 1650 770 Z" fill="url(#sting-fl-crimson-mid)" opacity="0.88"/>
                                <defs><linearGradient id="sting-fl-orange" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#8f3c1d"/><stop offset="50%" stop-color="#6e2915"/><stop offset="100%" stop-color="#47160e"/></linearGradient></defs><path d="M -50 770 L -45.0 645.2 C -22.9 587.4, -9.2 526.5, -34.1 493.0 C -24.4 526.1, 8.8 577.2, 24.0 620.5 C 43.0 546.5, 56.9 468.6, 35.5 425.8 C 46.2 463.2, 51.4 532.4, 57.4 524.1 C 63.3 503.3, 73.0 511.0, 80.2 486.0 C 84.9 535.9, 77.5 592.0, 83.4 633.6 C 106.3 561.4, 117.3 485.5, 91.5 443.7 C 104.4 480.1, 104.7 551.0, 111.9 542.9 C 119.0 522.7, 128.1 526.5, 136.7 502.3 C 142.4 550.7, 147.8 605.2, 154.9 645.6 C 163.2 610.0, 131.3 597.9, 141.3 565.5 C 152.9 581.7, 170.9 595.1, 180.8 585.4 C 199.1 553.1, 208.9 513.0, 243.9 483.9 C 232.2 532.1, 236.4 606.2, 238.1 669.2 C 244.6 613.0, 223.6 593.1, 231.4 542.1 C 240.6 567.6, 251.1 580.8, 259.0 565.5 C 273.4 514.4, 266.3 459.8, 293.8 413.9 C 284.7 481.8, 302.2 586.2, 303.5 675.0 C 301.4 609.4, 336.9 540.5, 356.5 502.6 C 348.9 540.5, 356.9 598.9, 358.0 648.5 C 382.5 559.6, 398.0 466.1, 370.4 414.6 C 381.1 470.8, 417.8 557.4, 434.6 630.9 C 452.6 555.4, 454.2 476.0, 434.1 432.3 C 444.1 479.0, 454.0 566.9, 459.6 556.5 C 465.3 530.5, 472.4 549.5, 479.2 518.3 C 483.6 580.6, 485.1 639.9, 490.7 691.8 C 498.9 628.8, 471.6 603.8, 481.4 546.6 C 492.9 575.2, 503.8 586.9, 513.6 569.8 C 531.6 512.5, 545.0 457.2, 579.4 405.7 C 567.9 474.6, 570.9 580.6, 572.5 670.6 C 579.1 635.3, 556.5 616.8, 564.4 584.6 C 573.7 600.7, 579.3 608.2, 587.2 598.6 C 601.8 566.4, 612.4 538.8, 640.1 509.9 C 630.9 551.5, 637.2 615.7, 638.6 670.2 C 645.6 615.8, 616.2 573.7, 624.6 524.2 C 634.4 548.9, 650.0 561.4, 658.4 546.6 C 673.8 497.1, 671.2 467.5, 700.7 423.0 C 690.9 479.5, 707.4 566.4, 708.8 640.3 C 726.5 566.1, 733.9 487.9, 714.0 445.0 C 721.7 495.9, 752.0 574.3, 764.1 641.0 C 784.3 557.0, 786.2 468.5, 763.5 419.9 C 774.9 464.0, 785.3 539.6, 791.6 529.8 C 797.9 505.3, 813.7 513.5, 821.2 484.1 C 826.3 542.9, 820.9 615.8, 827.2 664.8 C 849.8 567.4, 862.6 464.8, 837.2 408.4 C 849.9 458.4, 858.2 562.4, 865.2 551.3 C 872.3 523.5, 887.8 532.9, 896.3 499.5 C 901.9 566.2, 890.7 630.7, 897.8 686.3 C 895.0 615.6, 946.1 541.2, 971.7 500.3 C 961.8 548.6, 967.5 623.0, 968.9 686.2 C 976.8 622.5, 949.6 587.5, 959.1 529.6 C 970.1 558.6, 983.3 576.6, 992.7 559.2 C 1010.0 501.3, 1009.5 448.8, 1042.5 396.6 C 1031.5 457.3, 1046.0 550.6, 1047.6 630.0 C 1061.9 560.5, 1062.5 487.3, 1046.5 447.0 C 1052.7 492.3, 1082.4 561.9, 1092.2 621.0 C 1120.6 544.4, 1120.1 463.8, 1088.2 419.5 C 1104.1 464.5, 1109.9 548.7, 1118.8 538.7 C 1127.6 513.7, 1147.1 532.3, 1157.7 502.3 C 1164.8 562.3, 1171.9 619.5, 1180.8 669.5 C 1197.8 587.1, 1209.5 500.5, 1190.3 452.9 C 1199.9 489.4, 1204.5 556.6, 1209.8 548.5 C 1215.1 528.2, 1221.1 529.6, 1227.5 505.2 C 1231.7 553.9, 1228.7 615.4, 1234.1 656.0 C 1240.9 617.7, 1214.4 610.3, 1222.6 575.4 C 1232.2 592.9, 1242.9 605.5, 1251.1 595.1 C 1266.3 560.2, 1256.2 513.1, 1285.1 481.7 C 1275.4 528.9, 1301.4 601.6, 1302.8 663.3 C 1310.2 617.0, 1288.6 606.6, 1297.5 564.5 C 1307.9 585.5, 1312.1 596.7, 1321.0 584.1 C 1337.2 541.9, 1342.7 490.5, 1373.8 452.6 C 1363.4 503.2, 1375.3 581.1, 1376.8 647.3 C 1383.6 604.3, 1359.2 581.8, 1367.4 542.7 C 1376.9 562.3, 1384.2 580.1, 1392.4 568.4 C 1407.4 529.3, 1410.0 486.9, 1438.6 451.7 C 1429.1 509.0, 1443.5 597.2, 1444.8 672.1 C 1466.7 582.2, 1477.1 487.5, 1452.5 435.5 C 1462.0 492.7, 1498.2 580.7, 1513.3 655.5 C 1536.1 586.1, 1558.2 513.0, 1532.5 472.8 C 1545.4 503.2, 1550.0 556.0, 1557.2 549.2 C 1564.3 532.3, 1577.7 548.7, 1586.3 528.4 C 1592.0 569.0, 1577.5 607.9, 1584.6 641.7 C 1603.9 590.0, 1615.3 535.7, 1593.6 505.7 C 1604.5 537.9, 1609.8 591.8, 1615.8 584.6 C 1621.8 566.8, 1633.5 581.5, 1640.7 560.1 C 1645.6 603.0, 1639.0 648.8, 1645.0 684.5 L 1650 770 Z" fill="url(#sting-fl-orange)" opacity="0.88"/><path d="M 783.8 253.5 C 784.5 259.1, 781.4 263.7, 779.6 265.1 C 777.8 263.7, 779.4 259.1, 783.8 253.5 Z" fill="#8a4620" opacity="0.65"/><path d="M 85.9 375.2 C 88.7 381.5, 87.0 386.8, 84.5 388.3 C 82.0 386.8, 81.9 381.5, 85.9 375.2 Z" fill="#8a4620" opacity="0.65"/><path d="M 1322.0 422.0 C 1323.3 427.3, 1321.1 431.7, 1319.4 433.0 C 1317.6 431.7, 1318.3 427.3, 1322.0 422.0 Z" fill="#8a4620" opacity="0.65"/><path d="M 487.8 463.7 C 492.6 470.6, 493.0 476.4, 490.4 478.1 C 487.8 476.4, 485.4 470.6, 487.8 463.7 Z" fill="#8a4620" opacity="0.65"/><path d="M 1362.0 481.7 C 1366.0 489.8, 1364.2 496.5, 1361.0 498.5 C 1357.8 496.5, 1357.1 489.8, 1362.0 481.7 Z" fill="#8a4620" opacity="0.65"/><path d="M 170.8 499.9 C 177.8 508.2, 179.9 515.2, 176.7 517.2 C 173.6 515.2, 169.1 508.2, 170.8 499.9 Z" fill="#8a4620" opacity="0.65"/><path d="M 1291.8 441.4 C 1295.6 447.1, 1295.6 451.9, 1293.4 453.3 C 1291.1 451.9, 1289.4 447.1, 1291.8 441.4 Z" fill="#8a4620" opacity="0.65"/><path d="M 967.1 262.3 C 970.1 270.7, 968.7 277.7, 966.2 279.8 C 963.8 277.7, 963.3 270.7, 967.1 262.3 Z" fill="#8a4620" opacity="0.65"/><path d="M 1350.9 389.1 C 1355.5 395.2, 1356.2 400.2, 1353.9 401.7 C 1351.5 400.2, 1349.0 395.2, 1350.9 389.1 Z" fill="#8a4620" opacity="0.65"/><path d="M 685.7 366.7 C 693.6 375.9, 695.6 383.7, 691.9 386.0 C 688.3 383.7, 683.4 375.9, 685.7 366.7 Z" fill="#8a4620" opacity="0.65"/><path d="M 551.8 421.6 C 553.2 430.8, 547.2 438.5, 543.5 440.8 C 539.8 438.5, 542.9 430.8, 551.8 421.6 Z" fill="#8a4620" opacity="0.65"/><path d="M 112.8 470.4 C 114.1 476.5, 110.6 481.7, 108.2 483.2 C 105.8 481.7, 107.4 476.5, 112.8 470.4 Z" fill="#8a4620" opacity="0.65"/><path d="M 1170.6 346.2 C 1173.7 354.6, 1172.0 361.6, 1169.4 363.7 C 1166.8 361.6, 1166.5 354.6, 1170.6 346.2 Z" fill="#8a4620" opacity="0.65"/><path d="M 1455.7 495.5 C 1459.2 502.7, 1458.4 508.8, 1455.9 510.6 C 1453.5 508.8, 1452.4 502.7, 1455.7 495.5 Z" fill="#8a4620" opacity="0.65"/><path d="M 582.1 440.3 C 585.3 445.2, 585.3 449.3, 583.4 450.5 C 581.5 449.3, 580.1 445.2, 582.1 440.3 Z" fill="#8a4620" opacity="0.65"/><path d="M 1367.6 522.0 C 1374.7 530.2, 1377.8 536.9, 1375.2 539.0 C 1372.5 536.9, 1367.4 530.2, 1367.6 522.0 Z" fill="#8a4620" opacity="0.65"/><path d="M 854.7 357.0 C 856.8 365.9, 851.9 373.3, 848.4 375.5 C 844.8 373.3, 846.9 365.9, 854.7 357.0 Z" fill="#8a4620" opacity="0.65"/><path d="M 1006.3 443.6 C 1007.2 449.8, 1003.0 455.0, 1000.6 456.5 C 998.1 455.0, 1000.3 449.8, 1006.3 443.6 Z" fill="#8a4620" opacity="0.65"/><path d="M 163.4 378.0 C 169.9 386.1, 172.6 392.8, 170.0 394.8 C 167.5 392.8, 162.8 386.1, 163.4 378.0 Z" fill="#8a4620" opacity="0.65"/><path d="M 1467.9 361.2 C 1470.0 369.1, 1468.0 375.6, 1465.8 377.5 C 1463.6 375.6, 1463.9 369.1, 1467.9 361.2 Z" fill="#8a4620" opacity="0.65"/><path d="M 1515.5 531.2 C 1518.4 537.7, 1517.3 543.1, 1515.1 544.7 C 1512.8 543.1, 1512.2 537.7, 1515.5 531.2 Z" fill="#8a4620" opacity="0.65"/><path d="M 1141.2 396.1 C 1143.0 402.8, 1140.3 408.4, 1138.0 410.1 C 1135.7 408.4, 1136.6 402.8, 1141.2 396.1 Z" fill="#8a4620" opacity="0.65"/>
                            </svg>
                            <svg class="hell-story-logo-sting__flames hell-story-logo-sting__flames--front" viewBox="0 0 1600 760" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                                <defs><linearGradient id="sting-fl-gold" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#ad662d"/><stop offset="50%" stop-color="#8c4820"/><stop offset="100%" stop-color="#662a14"/></linearGradient></defs><path d="M -50 770 L -45.0 724.9 C -25.2 680.2, -18.5 633.1, -40.7 607.2 C -32.1 629.6, 3.2 664.1, 16.8 693.4 C 14.0 634.6, 47.2 572.7, 72.2 538.6 C 62.5 582.5, 84.9 650.1, 86.3 707.5 C 94.5 667.7, 68.3 641.6, 78.1 605.3 C 89.6 623.4, 96.4 639.7, 106.2 628.8 C 124.1 592.5, 128.5 558.9, 162.8 526.3 C 151.4 582.0, 166.3 667.7, 168.0 740.5 C 176.0 707.8, 152.0 698.4, 161.7 668.7 C 172.9 683.5, 181.2 691.9, 190.8 683.0 C 208.5 653.3, 213.9 618.6, 247.7 591.8 C 236.4 627.6, 246.9 682.6, 248.5 729.4 C 264.1 653.9, 269.8 574.4, 252.2 530.7 C 259.0 581.9, 286.6 660.6, 297.3 727.4 C 322.2 689.0, 324.2 648.6, 296.2 626.4 C 307.1 648.8, 357.9 683.2, 375.0 712.5 C 398.8 678.1, 406.9 642.0, 380.1 622.1 C 390.5 646.9, 432.9 685.0, 449.3 717.3 C 446.2 659.8, 490.3 599.2, 517.7 565.9 C 507.0 602.2, 523.9 657.9, 525.5 705.3 C 532.1 679.0, 505.8 672.1, 513.7 648.1 C 523.0 660.1, 534.5 670.8, 542.4 663.6 C 556.9 639.7, 558.9 607.2, 586.6 585.7 C 577.4 626.0, 590.2 688.0, 591.6 740.7 C 597.0 690.0, 576.9 653.9, 583.4 607.9 C 591.0 630.9, 598.7 647.0, 605.2 633.2 C 617.1 587.1, 613.7 551.9, 636.4 510.4 C 628.9 560.6, 644.5 637.7, 645.6 703.2 C 669.1 632.3, 676.2 557.6, 649.8 516.6 C 663.0 557.1, 674.9 623.9, 682.3 614.9 C 689.6 592.4, 707.6 612.0, 716.4 584.9 C 722.3 639.0, 711.7 696.9, 719.1 741.9 C 740.8 691.7, 741.2 638.8, 716.8 609.7 C 726.3 632.9, 772.0 668.6, 786.9 699.0 C 783.6 660.0, 839.2 619.0, 869.1 596.5 C 857.5 622.9, 868.4 663.6, 870.0 698.2 C 875.8 660.9, 851.1 645.2, 858.1 611.3 C 866.2 628.3, 880.9 643.3, 887.9 633.1 C 900.6 599.3, 901.4 559.3, 925.7 528.8 C 917.6 577.5, 926.8 652.4, 927.9 716.0 C 924.4 666.4, 982.6 614.1, 1014.4 585.4 C 1002.0 617.9, 1014.5 667.9, 1016.2 710.4 C 1033.8 633.6, 1044.0 552.9, 1024.2 508.4 C 1031.9 559.6, 1059.0 638.4, 1071.1 705.4 C 1095.4 672.1, 1120.3 637.1, 1092.9 617.8 C 1106.6 637.9, 1106.8 681.2, 1114.4 676.7 C 1122.0 665.6, 1140.8 667.7, 1149.9 654.3 C 1156.0 681.1, 1139.6 707.0, 1147.2 729.2 C 1172.1 676.6, 1172.9 621.1, 1144.8 590.6 C 1158.9 613.3, 1164.7 666.0, 1172.5 661.0 C 1180.3 648.4, 1197.6 657.5, 1207.0 642.4 C 1213.2 672.6, 1217.4 691.3, 1225.2 716.5 C 1222.1 671.8, 1266.7 624.8, 1294.7 598.9 C 1283.8 628.9, 1301.6 675.0, 1303.2 714.3 C 1300.8 656.8, 1331.5 596.3, 1352.3 563.0 C 1344.2 602.1, 1359.8 662.2, 1360.9 713.2 C 1358.3 666.7, 1392.5 617.8, 1416.2 590.8 C 1407.0 625.1, 1425.6 678.0, 1426.9 722.8 C 1450.0 682.4, 1451.0 639.8, 1425.0 616.4 C 1435.1 641.0, 1483.3 678.7, 1499.2 710.8 C 1526.1 646.7, 1537.9 579.2, 1507.7 542.0 C 1519.4 586.4, 1564.7 654.7, 1583.2 712.7 C 1580.7 672.7, 1604.8 630.6, 1627.1 607.4 C 1618.4 642.9, 1643.8 697.4, 1645.0 743.8 L 1650 770 Z" fill="url(#sting-fl-gold)" opacity="0.90"/>
                            </svg>
                        </div>
                        <div class="hell-story-logo-sting__seal"></div>
                        <img class="hell-story-logo-sting__logo" src="assets/images/hellstorylogo.png" alt="Hell Story">
                    `;

                    document.body.appendChild(overlay);

                    window.setTimeout(() => {
                        overlay.remove();
                        resolve(true);
                    }, duration);
                });
            },
            Reverse: function() {
                document.querySelector('.hell-story-logo-sting')?.remove();
                return true;
            }
        }
    };
}

// Runs a stat check and saves the result in _lastRoll/_lastTotal/etc.
// Example: statCheck('STRENGTH', 5),
function statCheck(statName, difficulty) {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                const rawStat = Number(storage[statName]);
                const statValue = Number.isFinite(rawStat) ? rawStat : 1;
                const roll = Math.floor(Math.random() * 5) + 1;
                const total = statValue + roll;
                
                Object.assign(storage, {
                    _lastRoll: roll,
                    _lastStat: statValue,
                    _lastTotal: total,
                    _lastDifficulty: difficulty,
                    _lastSuccess: total >= difficulty,
                    _lastStatName: statName,
                    _lastCheckText: `${statName} Check: ${statValue} + ${roll} = ${total} vs ${difficulty} (${total >= difficulty ? 'SUCCESS' : 'FAIL'})`
                });
                
                monogatari.storage(storage);
                return true;
            },
            Reverse: () => true
        }
    };
}

// Resets activity flags and stamina at the end of a day.
function resetDailyActivities() {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                Object.assign(storage, {
                    didGymToday: false,
                    didReadToday: false,
                    didChillToday: false,
                    didWorkToday: false,
                    didParkourToday: false,
                    didPoolToday: false,
                    didPartyToday: false,
                    dayStamina: 3,
                    boughtItemToday: false,
                    activeItemName: '',
                    activeItemBuffs: {}
                });
                storage.dailyShopItems = pickDailyShopItems();
                monogatari.storage(storage);
                return true;
            },
            Reverse: () => true
        }
    };
}

// Sends the player to night if stamina is gone, otherwise back to day choices.
function checkStaminaAndRoute() {
    return {
        Conditional: {
            Condition: () => monogatari.storage().dayStamina <= 0,
            True: 'jump Night1Texting',
            False: 'jump DayNext'
        }
    };
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function hphonePlayOpenSound() {
    return {
        Function: {
            Apply: function() {
                window.playStatAllocationSfx?.('hphoneOpen');
                return true;
            },
            Reverse: () => true
        }
    };
}

function removeHPhoneNodes() {
    document.getElementById('hell-story-hphone')?.remove();
    document.querySelectorAll('.hell-story-hphone').forEach((phone) => phone.remove());
    document.body.classList.remove('hell-story-center-phone-open', 'hell-story-received-phone-open');
}

/* ===== HELL SOCIALS FEED FRAMEWORK =====
 * Easter egg selfie/post gallery for H-Phone -> Hell Socials.
 * To add more posts, drop the image into assets/images/socials/ and append
 * an object below. Each visit picks a random entry without repeating back-to-back.
 */
const HELL_SOCIAL_POSTS = [
    {
        id: 'lily_1',
        character: 'Lily',
        initial: 'L',
        accent: '#ff6f9c',
        handle: '@lily.afterhours',
        location: 'Brimstone & Chill',
        image: 'assets/images/socials/lily_selfie_1.png',
        likes: '666 likes',
        caption: 'Fresh out of sulfur conditioning and still cuter than your entire tax bracket.',
        reaction: 'Half of the comments on Lily\'s post are fire emojis and the other half are cursed.'
    },
    {
        id: 'lucy_1',
        character: 'Lucy',
        initial: 'LU',
        accent: '#ff525a',
        handle: '@lucy.agenda666',
        location: 'Records · Floor -9',
        image: 'assets/images/socials/lucy_selfie_1.png',
        likes: '404 likes',
        caption: 'Desk coffee #7. If anyone asks, this binder is legally on fire.',
        reaction: 'Lucy somehow framed seventeen OSHA violations into an aesthetic flat-lay.'
    },
    {
        id: 'sam_1',
        character: 'Sam',
        initial: 'S',
        accent: '#63d471',
        handle: '@general.sam.lifts',
        location: 'The Iron Pit',
        image: 'assets/images/socials/sam_selfie_1.png',
        likes: '912 likes',
        caption: 'Light warmup. The barbell screamed first, so technically it forfeited.',
        reaction: 'Even Molly liked this one, though Molly\'s comment is just flexing biceps.'
    },
    {
        id: 'belle_1',
        character: 'Belle',
        initial: 'B',
        accent: '#a98bff',
        handle: '@belle.redacted',
        location: 'Abyssal Archives',
        image: 'assets/images/socials/belle_selfie_1.png',
        likes: '187 likes',
        caption: 'Found a ledger listing every person who clapped when the plane landed.',
        reaction: 'The top comment is someone begging Belle to delete page 412.'
    },
    {
        id: 'molly_1',
        character: 'Molly',
        initial: 'M',
        accent: '#ff963c',
        handle: '@molly.kaboom',
        location: 'Unlicensed Alley',
        image: 'assets/images/socials/molly_selfie_1.png',
        likes: '1,337 likes',
        caption: 'Found a cool pipe! Might throw it at a demon later, idk lol.',
        reaction: 'The City of Dis Public Safety account commented: "MOLLY PUT THAT DOWN."'
    }
];

function getActiveHellSocialPost(storage) {
    const activeId = storage && storage._activeSocialPostId;
    return HELL_SOCIAL_POSTS.find((post) => post.id === activeId) || HELL_SOCIAL_POSTS[0];
}

const HPHONE_THREAD_NAMES = {
    lily: 'Lily',
    lucy: 'Lucy',
    sam: 'Sam',
    belle: 'Belle',
    molly: 'Molly'
};

const CENTER_HPHONE_META = {
    'center-unknown': { title: 'UNKNOWN', subtitle: 'Encrypted Sender', thread: 'Unknown', banner: 'Incoming encrypted thread' },
    'center-group': { title: 'HELL SQUAD', subtitle: 'Agenda-666 · 6 Members', thread: 'HELL SQUAD', banner: 'Agenda-666 group chat' },
    'center-messages': { title: 'MESSAGES', subtitle: 'Agenda-666 Threads', thread: 'Unknown', banner: 'Thread · Unknown' },
    'center-socials': { title: 'HELL SOCIALS', subtitle: 'Inferno Feed', thread: 'HELL SQUAD', banner: '' }
};

function showHPhoneUI(mode = 'home') {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                const existing = Boolean(document.getElementById('hell-story-hphone'));
                removeHPhoneNodes();

                const phone = document.createElement('aside');
                phone.id = 'hell-story-hphone';
                phone.dataset.hphoneMode = mode; // read by js/main.js so saves can restore the phone

                const playerName = escapeHtml((storage.player && storage.player.name) ? storage.player.name : 'Soul');
                const activeBuffText = storage.activeItemName ? ` | Buff: ${escapeHtml(storage.activeItemName)}` : '';
                const devilHardware = typeof window.getHPhoneDevilHardwareMarkup === 'function'
                    ? window.getHPhoneDevilHardwareMarkup()
                    : '';
                const centerMeta = CENTER_HPHONE_META[mode];

                if (centerMeta) {
                    phone.className = `hell-story-hphone hell-story-hphone--center hell-story-hphone--${mode}`;
                    const msgGirl = mode === 'center-messages' ? (HPHONE_THREAD_NAMES[storage._activeMessageThread] || '') : '';
                    const resolvedTitle = centerMeta.title;
                    const resolvedSubtitle = msgGirl ? `Direct Thread · ${msgGirl}` : centerMeta.subtitle;
                    const resolvedThread = msgGirl || centerMeta.thread;
                    const resolvedBanner = msgGirl ? `Unread messages · ${msgGirl}` : centerMeta.banner;

                    const centerThreads = [
                        { label: msgGirl || 'Unknown', active: mode === 'center-unknown' || mode === 'center-messages' },
                        { label: 'HELL SQUAD', active: mode === 'center-group' },
                        { label: 'Agenda-666', active: false }
                    ];
                    const threadBarMarkup = centerThreads.map((thread) => `
                        <div class="hell-story-hphone__thread-pill${thread.active ? ' hell-story-hphone__thread-pill--active' : ''}">
                            ${escapeHtml(thread.label)}
                        </div>
                    `).join('');

                    let centerBodyMarkup;
                    if (mode === 'center-socials') {
                        const post = getActiveHellSocialPost(storage);
                        centerBodyMarkup = `
                            <div class="hell-story-hphone__socials-body">
                                <div class="hell-story-hphone__socials-post-head">
                                    <span class="hell-story-hphone__socials-avatar" style="background:${post.accent};">${escapeHtml(post.initial)}</span>
                                    <div class="hell-story-hphone__socials-who">
                                        <span class="hell-story-hphone__socials-handle">${escapeHtml(post.handle)}</span>
                                        <span class="hell-story-hphone__socials-location">${escapeHtml(post.location)}</span>
                                    </div>
                                    <span class="hell-story-hphone__socials-likes">${escapeHtml(post.likes)}</span>
                                </div>
                                <div class="hell-story-hphone__socials-canvas">
                                    <img class="hell-story-hphone__socials-img" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.character)} Hell Socials post">
                                </div>
                                <div class="hell-story-hphone__socials-meta">
                                    <span class="hell-story-hphone__socials-cap-handle">${escapeHtml(post.handle)}</span>
                                    <span class="hell-story-hphone__socials-cap-text">${escapeHtml(post.caption)}</span>
                                </div>
                                <div id="hell-story-hphone-live-caption" class="hell-story-hphone__caption"></div>
                            </div>
                        `;
                    } else {
                        centerBodyMarkup = `
                            <div class="hell-story-hphone__text-ui hell-story-hphone__text-ui--center">
                                <section class="hell-story-hphone__thread-bar">
                                    ${threadBarMarkup}
                                </section>
                                <section id="hell-story-hphone-live-chat" class="hell-story-hphone__chat" data-thread="${escapeHtml(resolvedThread)}">
                                    <div class="hell-story-hphone__system-pill">${escapeHtml(resolvedBanner)}</div>
                                </section>
                            </div>
                        `;
                    }

                    phone.innerHTML = `
                        <div class="hell-story-hphone__bezel">
                            ${devilHardware}
                            <div class="hphone-device__top">
                                <div class="hphone-device__earpiece"><span class="hphone-device__camera"></span></div>
                                <div class="hphone-device__status">
                                    <span>HELL LLC · 666G</span>
                                    <span>66%</span>
                                </div>
                                <div class="hphone-device__header">
                                    <div class="hphone-device__sigil"></div>
                                    <div class="hphone-device__title-wrap">
                                        <div class="hphone-device__title">${resolvedTitle}</div>
                                        <div class="hphone-device__subtitle">${escapeHtml(resolvedSubtitle)}</div>
                                    </div>
                                </div>
                            </div>
                            <div class="hell-story-hphone__screen">
                                ${centerBodyMarkup}
                            </div>
                            <div class="hphone-device__bottom">
                                <div class="hphone-device__homebar"></div>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(phone);
                    document.body.classList.add('hell-story-center-phone-open');
                    if (!existing) {
                        window.playStatAllocationSfx?.('hphoneOpen');
                    }
                    return true;
                }

                if (mode === 'received') {
                    phone.className = 'hell-story-hphone hell-story-hphone--received';
                    phone.innerHTML = `
                        <div class="hell-story-hphone__bezel">
                            ${devilHardware}
                            <div class="hphone-device__top hphone-lock__top">
                                <div class="hphone-device__earpiece"><span class="hphone-device__camera"></span></div>
                                <div class="hphone-device__status">
                                    <span>HELL LLC · 666G</span>
                                    <span>66%</span>
                                </div>
                            </div>
                            <div class="hell-story-hphone__screen hell-story-hphone__screen--locked">
                                <div class="hphone-lock__hero">
                                    <div class="hphone-lock__padlock" aria-hidden="true">
                                        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 1 1 4 0v2h-4V7zm2 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>
                                    </div>
                                    <div class="hphone-lock__time">6:66</div>
                                    <div class="hphone-lock__date">INFERNO OS · DAY 1</div>
                                    <div class="hphone-lock__owner">BOUND TO: ${playerName}</div>
                                </div>
                                <div class="hphone-lock__notices">
                                    <div class="hphone-lock__notice">
                                        <div class="hphone-lock__notice-head">
                                            <span class="hphone-lock__badge">H-PHONE</span>
                                            <span>now</span>
                                        </div>
                                        <p>Obsidian glass &amp; legion casing synced. Warranty void in all realms.</p>
                                    </div>
                                    <div class="hphone-lock__notice">
                                        <div class="hphone-lock__notice-head">
                                            <span class="hphone-lock__badge">AGENDA-666</span>
                                            <span>tonight</span>
                                        </div>
                                        <p>Affinity invitations locked until morning.</p>
                                    </div>
                                </div>
                                <div class="hphone-lock__footer">
                                    <span>LOCKED · SOULS: ${storage.money ?? 0}</span>
                                </div>
                            </div>
                            <div class="hphone-device__bottom">
                                <div class="hphone-device__homebar"></div>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(phone);
                    document.body.classList.add('hell-story-received-phone-open');
                    if (!existing) {
                        window.playStatAllocationSfx?.('hphoneOpen');
                    }
                    return true;
                }

                phone.className = `hell-story-hphone hell-story-hphone--${mode}`;
                const sideModes = {
                    received: {
                        title: 'H-PHONE',
                        subtitle: 'NEW DEVICE BOUND',
                        body: 'Soul signature linked. Warranty void in all known realms.',
                        threads: [
                            { name: 'System', preview: 'Inferno OS setup complete.', active: true },
                            { name: 'HELL SQUAD', preview: 'Group chat invite pending.', active: false }
                        ],
                        chat: [
                            { you: false, text: 'Welcome to Inferno OS.' },
                            { you: false, text: `Device owner: ${playerName}` },
                            { you: true, text: 'Why is it warm?' },
                            { you: false, text: 'Feature, not bug.' }
                        ]
                    },
                    shop: {
                        title: 'Hell-Mazon',
                        subtitle: 'Spiritually binding cart',
                        body: 'Recommended for you: cursed subscriptions, suspicious tonics, and one-click regret.',
                        threads: [
                            { name: 'Hell-Mazon', preview: 'Cart empty. Temptation full.', active: true },
                            { name: 'Deals', preview: 'Buy one soul waiver, get one curse.', active: false }
                        ],
                        chat: [
                            { you: false, text: 'Hell-Mazon is loading.' },
                            { you: false, text: 'Please accept spiritually binding cookies.' },
                            { you: true, text: 'Absolutely not.' }
                        ]
                    },
                    socials: {
                        title: 'Hell Socials',
                        subtitle: 'Thirst traps & municipal warnings',
                        body: 'Trending in the Ninth Circle: #BananaPeelJustice',
                        threads: [
                            { name: 'HELL SQUAD', preview: 'Molly posted: DATE NIGHT wall.', active: true },
                            { name: 'Municipal', preview: 'Warning: sinkhole season is year-round.', active: false },
                            { name: 'Agenda-666', preview: 'Your vibe has been flagged for review.', active: false }
                        ],
                        chat: [
                            { you: false, text: 'Molly: DATE NIGHT wall is up. You are all invited. Banned people too.' },
                            { you: true, text: 'Define banned.' },
                            { you: false, text: 'Molly: You. Me. Everyone in this thread.' }
                        ]
                    },
                    message: {
                        title: 'Messages',
                        subtitle: 'Agenda-666 Threads',
                        body: `Souls: ${storage.money ?? 0} | Blocks: ${storage.dayStamina ?? 0}${activeBuffText}`,
                        threads: [
                            { name: 'Unknown', preview: mode === 'message' ? 'Enjoying orientation?' : 'Encrypted sender detected.', active: true },
                            { name: 'HELL SQUAD', preview: 'Lily, Lucy, Sam, Belle, Molly', active: false },
                            { name: 'Agenda-666', preview: 'Nightly affinity stabilization required.', active: false }
                        ],
                        chat: [
                            { you: false, text: 'Enjoying orientation?' },
                            { you: true, text: 'Absolutely not.' },
                            { you: false, text: 'Good. Honest answers are rare down here.' }
                        ]
                    }
                };
                const side = sideModes[mode] || sideModes.message;
                const threadMarkup = side.threads.map((thread) => `
                    <div class="hell-story-hphone__thread${thread.active ? ' hell-story-hphone__thread--active' : ''}">
                        <div class="hell-story-hphone__avatar">${thread.name.charAt(0)}</div>
                        <div>
                            <strong>${thread.name}</strong>
                            <span>${thread.preview}</span>
                        </div>
                    </div>
                `).join('');
                const chatMarkup = side.chat.map((msg) => `
                    <div class="hell-story-hphone__bubble hell-story-hphone__bubble--${msg.you ? 'you' : 'them'}">${msg.text}</div>
                `).join('');
                const appMarkup = ['Log', 'Save', 'Load', 'Settings', 'Quit'].map((app) => `
                    <button type="button" class="hell-story-hphone__app" data-hphone-app="${app}">${app}</button>
                `).join('');

                phone.innerHTML = `
                    <div class="hell-story-hphone__bezel">
                        ${devilHardware}
                        <div class="hell-story-hphone__speaker"></div>
                        <div class="hell-story-hphone__screen">
                            <div class="hell-story-hphone__status">
                                <span>HELL LLC</span>
                                <span>66%</span>
                            </div>
                            <header class="hell-story-hphone__header">
                                <div class="hell-story-hphone__sigil"></div>
                                <div>
                                    <h2>${side.title}</h2>
                                    <p class="hell-story-hphone__subtitle">${side.subtitle}</p>
                                </div>
                            </header>
                            <p class="hell-story-hphone__body">${side.body}</p>
                            <div class="hell-story-hphone__text-ui">
                                <section class="hell-story-hphone__threads">
                                    ${threadMarkup}
                                </section>
                                <section class="hell-story-hphone__chat">
                                    ${chatMarkup}
                                </section>
                            </div>
                            <nav class="hell-story-hphone__apps">
                                ${appMarkup}
                            </nav>
                        </div>
                        <div class="hell-story-hphone__home"></div>
                    </div>
                `;

                document.body.appendChild(phone);
                if (!existing) {
                    window.playStatAllocationSfx?.('hphoneOpen');
                }
                phone.querySelectorAll('[data-hphone-app]').forEach((button) => {
                    button.addEventListener('click', () => {
                        const app = button.dataset.hphoneApp.toLowerCase();
                        const quickMenuButtons = [...document.querySelectorAll('[data-component="quick-menu"] span')];
                        const target = quickMenuButtons.find((item) => item.textContent.trim().toLowerCase().includes(app));

                        if (target) {
                            if (app === 'quit') {
                                phone.style.display = 'none';
                            }
                            target.click();
                        }
                    });
                });
                return true;
            },
            Reverse: function() {
                removeHPhoneNodes();
                return true;
            }
        }
    };
}

function hideHPhoneUI() {
    return {
        Function: {
            Apply: function() {
                const hadPhone = Boolean(document.getElementById('hell-story-hphone') || document.querySelector('.hell-story-hphone'));
                removeHPhoneNodes();
                if (hadPhone) {
                    window.playStatAllocationSfx?.('hphoneClose');
                }
                return true;
            },
            Reverse: () => true
        }
    };
}

/* ===== SHOP SYSTEM =====
 * To add an item, copy one item line and change name/price/buffs/debuffs/desc.
 * Stat names must match storage exactly:
 * STRENGTH, DEXTERITY, CONSTITUTION, INTELLIGENCE, WISDOM, RIZZ
 */
const SHOP_ITEM_POOLS = {
    day1: [
        { id: 'burrito', name: 'Microwaved Sinner Burrito', price: 3, buffs: { CONSTITUTION: 1 }, debuffs: { RIZZ: -1 }, desc: '+1 CON, -1 RIZZ' },
        { id: 'adderall', name: 'Off-Brand Demon Adderall', price: 4, buffs: { INTELLIGENCE: 1, DEXTERITY: 1 }, debuffs: { WISDOM: -1 }, desc: '+1 INT, +1 DEX, -1 WIS' },
        { id: 'cologne', name: 'Confidence Cologne: Brimstone Noir', price: 4, buffs: { RIZZ: 2 }, debuffs: { CONSTITUTION: -1 }, desc: '+2 RIZZ, -1 CON' }
    ],
    default: [
        { id: 'energyDrink', name: 'Expired Hellfire Energy Drink', price: 3, buffs: { STRENGTH: 1, CONSTITUTION: 1 }, debuffs: { WISDOM: -1 }, desc: '+1 STR, +1 CON, -1 WIS' },
        { id: 'incense', name: 'Meditation Incense (Slightly Toxic)', price: 3, buffs: { WISDOM: 1, RIZZ: 1 }, debuffs: { DEXTERITY: -1 }, desc: '+1 WIS, +1 RIZZ, -1 DEX' },
        { id: 'coffee', name: 'Shady Coffee from the 9th Circle', price: 3, buffs: { DEXTERITY: 1, INTELLIGENCE: 1 }, debuffs: { RIZZ: -1 }, desc: '+1 DEX, +1 INT, -1 RIZZ' }
    ]
};

const ALL_SHOP_ITEMS = [...SHOP_ITEM_POOLS.day1, ...SHOP_ITEM_POOLS.default];
const SHOP_ITEM_BY_ID = Object.fromEntries(ALL_SHOP_ITEMS.map((item) => [item.id, item]));

function allShopItems() {
    return ALL_SHOP_ITEMS;
}

function getShopItemById(id) {
    return SHOP_ITEM_BY_ID[id] || null;
}

function isShopItemOffered(id, mustAfford) {
    const storage = monogatari.storage();
    const offered = Array.isArray(storage.dailyShopItems) ? storage.dailyShopItems : [];
    const item = offered.find((entry) => entry && (entry.id === id || entry.name === getShopItemById(id)?.name));
    if (!item) {
        return false;
    }
    const canAfford = (Number(storage.money) || 0) >= item.price;
    return mustAfford ? canAfford : !canAfford;
}

function buildShopChoiceEntries() {
    const entries = {};
    allShopItems().forEach((item) => {
        entries[`Buy_${item.id}`] = {
            Class: 'hell-story-hphone-shop-item',
            Text: `<span class="hphone-shop-item__title">${item.name}</span><span class="hphone-shop-item__meta">${item.price} Souls · ${item.desc}</span><span class="hphone-shop-item__cta">Buy · Instant Delivery</span>`,
            Do: 'jump ProcessPurchase',
            Condition: () => isShopItemOffered(item.id, true),
            onChosen: () => {
                const storage = monogatari.storage();
                storage._purchasedItem = item;
                monogatari.storage(storage);
                return true;
            },
            onRevert: () => true
        };
        entries[`Locked_${item.id}`] = {
            Class: 'hell-story-hphone-shop-item hell-story-hphone-shop-item--locked',
            Text: `<span class="hphone-shop-item__title">${item.name}</span><span class="hphone-shop-item__meta">${item.price} Souls · ${item.desc}</span><span class="hphone-shop-item__cta">Not Enough Souls</span>`,
            Do: 'jump CantAfford',
            Condition: () => isShopItemOffered(item.id, false)
        };
    });
    return entries;
}

function pickDailyShopItems() {
    const storage = monogatari.storage();
    const pool = SHOP_ITEM_POOLS[`day${storage.currentDay || 1}`] || SHOP_ITEM_POOLS.default;
    return [pool[Math.floor(Math.random() * pool.length)]];
}

function generateDailyShopItems() {
    const storage = monogatari.storage();
    storage.dailyShopItems = pickDailyShopItems();
    monogatari.storage(storage);
}

// Builds the stat allocation popup. This is interface code, not story text.
function showStatAllocation() {
    return {
        Function: {
            Apply: function() {
                // Block keyboard/skip advance while the stat popup is open (the engine unblocks when the Promise resolves).
                monogatari.global('block', true);
                return new Promise((resolve) => {
                    document.getElementById('stat-allocation-overlay')?.remove();

                    const overlay = document.createElement('div');
                    overlay.id = 'stat-allocation-overlay';
                    overlay.className = 'hell-story-stat-overlay';

                    const STATS = ['STRENGTH', 'DEXTERITY', 'CONSTITUTION', 'INTELLIGENCE', 'WISDOM', 'RIZZ'];
                    const statLabels = { STRENGTH: 'STR', DEXTERITY: 'DEX', CONSTITUTION: 'CON', INTELLIGENCE: 'INT', WISDOM: 'WIS', RIZZ: 'RIZZ' };

                    const statBoxes = STATS.map(stat => `
                        <div class="hell-story-stat-card">
                            <p><strong>${statLabels[stat]}:</strong> <span data-stat-value="${stat}">1</span></p>
                            <button type="button" data-add="${stat}">+</button>
                            <button type="button" data-sub="${stat}">-</button>
                        </div>
                    `).join('');

                    overlay.innerHTML = `
                        <div id="stat-screen" class="hell-story-stat-screen">
                            <h2>Allocate Your Stats</h2>
                            <p class="hell-story-stat-points">You have <span id="points-left">10</span> points remaining</p>
                            <div class="hell-story-stat-grid">${statBoxes}</div>
                            <div class="hell-story-stat-confirm-row">
                                <button type="button" id="confirm-stats" disabled>Confirm Stats</button>
                            </div>
                        </div>
                    `;

                    document.body.appendChild(overlay);

                    const pointsLeftEl = overlay.querySelector('#points-left');
                    const confirmBtn = overlay.querySelector('#confirm-stats');
                    const refs = Object.fromEntries(STATS.map((stat) => [
                        stat,
                        {
                            valueEl: overlay.querySelector(`[data-stat-value="${stat}"]`),
                            addBtn: overlay.querySelector(`[data-add="${stat}"]`),
                            subBtn: overlay.querySelector(`[data-sub="${stat}"]`)
                        }
                    ]));

                    const stats = {};
                    const storage = monogatari.storage();
                    STATS.forEach((s) => { stats[s] = storage[s] || 1; });

                    const getRemainingPoints = () => 10 - STATS.reduce((sum, key) => sum + (stats[key] - 1), 0);

                    const update = () => {
                        const points = getRemainingPoints();
                        pointsLeftEl.textContent = points;

                        STATS.forEach((s) => {
                            const { valueEl, addBtn, subBtn } = refs[s];
                            valueEl.textContent = stats[s];
                            addBtn.disabled = points <= 0 || stats[s] >= 6;
                            subBtn.disabled = stats[s] <= 1;
                        });

                        confirmBtn.disabled = points !== 0;
                        confirmBtn.textContent = points === 0 ? 'Confirm Stats' : `Use all ${points} points`;
                    };

                    let lastHoveredButton = null;
                    overlay.addEventListener('mouseover', (event) => {
                        const btn = event.target.closest('button');
                        if (!btn || btn.disabled || btn === lastHoveredButton) {
                            return;
                        }
                        lastHoveredButton = btn;
                        window.playStatAllocationSfx?.('hover');
                    });
                    overlay.addEventListener('mouseout', (event) => {
                        if (lastHoveredButton && !lastHoveredButton.contains(event.relatedTarget)) {
                            lastHoveredButton = null;
                        }
                    });

                    STATS.forEach((s) => {
                        const { addBtn, subBtn } = refs[s];
                        addBtn.addEventListener('click', () => {
                            const remaining = getRemainingPoints();
                            if (remaining <= 0 || stats[s] >= 6) return;
                            stats[s]++;
                            update();
                            window.playStatAllocationSfx?.('add', { statValue: stats[s] });
                            if (remaining - 1 === 0) {
                                window.playStatAllocationSfx?.('ready');
                            }
                        });
                        subBtn.addEventListener('click', () => {
                            if (stats[s] <= 1) return;
                            stats[s]--;
                            update();
                            window.playStatAllocationSfx?.('sub', { statValue: stats[s] });
                        });
                    });

                    confirmBtn.addEventListener('click', () => {
                        if (getRemainingPoints() !== 0) return;
                        window.playStatAllocationSfx?.('confirm');
                        STATS.forEach((s) => { storage[s] = stats[s]; });
                        storage.completedStatSpread = true;
                        monogatari.storage(storage);
                        overlay.remove();
                        resolve();
                    });

                    update();
                });
            },
            Reverse: function() {
                document.getElementById('stat-allocation-overlay')?.remove();
                return true;
            }
        }
    };
}

/* ===== PLAYABLE DAY 1 SCRIPT =====
 * Main Day 1 demo script.
 * Named backgrounds like hellMorning/dateLilyRoom are registered at the top of this file.
 * Plain color scenes like #000000 are intentional transition cards, not missing art slots.
 */
monogatari.script({
    'Start': [
        'stop music menu',
        'stop music traffic',
        'stop music hellAmbient',
        'stop music dayFreeTime',
        'stop music nightText',
        'stop music dateLily',
        'stop music dateLucy',
        'stop music dateSam',
        'stop music dateBelle',
        'stop music dateMolly',
        'show scene office with fadeIn',
        'play music office with loop',
        'The fluorescent lights buzz like trapped insects above a maze of beige cubicles.',
        'Your monitor displays a spreadsheet so dense it seems less like data and more like a curse.',
        // Warning text shows when the name is left blank (without it the engine threw a JS error).
        { Input: { Text: 'What is your name?', Warning: 'Please enter a name to continue.', Validation: input => input.trim().length > 0, Save: input => { const storage = monogatari.storage(); storage.player.name = input.trim(); monogatari.storage(storage); return true; }}},
        'jump PronounPicker'
    ],

    /* ===== PRONOUN PICKER =====
     * Runs once, right after the name prompt. The choice is saved in storage.player
     * (see js/pronouns.js), and the story reads it with {{player.they}}, {{player.them}},
     * {{player.s}} and friends. To offer another set, add it to PRONOUN_SETS in
     * js/pronouns.js and copy one of the three small labels below.
     */
    'PronounPicker': [{
        Choice: {
            Dialog: 'Which pronouns should the story use for you?',
            HeHim: { Text: 'He/Him', Do: 'jump PronounsHe' },
            SheHer: { Text: 'She/Her', Do: 'jump PronounsShe' },
            TheyThem: { Text: 'They/Them', Do: 'jump PronounsThey' }
        }
    }],
    'PronounsHe': [setPlayerPronouns('he'), 'jump OfficeCall'],
    'PronounsShe': [setPlayerPronouns('she'), 'jump OfficeCall'],
    'PronounsThey': [setPlayerPronouns('they'), 'jump OfficeCall'],

    'OfficeCall': [
        'y Thanks for holding, this is {{player.name}} with Aeroplex Supply Solutions. One moment while I pull up your account details.',
        'This is unacceptable! I need those EKG leads by tomorrow and you people never have anything in stock!',
        'y Absolutely, I understand how frustrating that must be.',
        'You do not understand. You have not understood anything for roughly three fiscal quarters.',
        'y Six more hours.',
        'Six hours later, you remove your headset with the haunted delicacy of a bomb technician.',
        'y Freedom. Temporary, legally distinct freedom.',
        'Outside, a wild-eyed street preacher shoves a hand-painted sign in your face.',
        'Street Preacher: Sinners! Blasphemers! Hell awaits! Eternal punishment!',
        'y Buddy, I just got out of a nine-hour headset shift. You are going to have to sell me on the downside.',
        'jump CommuteToDamnation'
    ],

    'CommuteToDamnation': [
        'stop music office',
        'show scene traffic with fadeIn',
        'play music traffic with loop',
        'Your beat-up sedan tears down the interstate, music blaring, windshield wipers losing a war against the rain.',
        'y Okay. Home. Shower. Food. Maybe stare at a wall for two hours and call it self-care.',
        'Ahead, a semi-truck jackknifes across four lanes.',
        'play sound semi_horn with volume 70',
        showChaosEffect('semi', 1200),
        'y Whoa, shit!',
        'You swerve at the last second. The car lifts onto two wheels, threads through flying sparks, and lands clean.',
        'y Okay. Cool. Normal Tuesday.',
        'The highway collapses into a sinkhole.',
        'play sound sinkhole with volume 75',
        showChaosEffect('sinkhole', 1250),
        'y That is less normal.',
        'You floor it. For one impossible second, a trail of hellfire burns under your tires and carries you across.',
        'y What the actual fu-',
        'A biker gang bursts out of the rain behind you, guns blazing.',
        'play sound bikers with volume 70',
        showChaosEffect('bikers', 1200),
        'y I AM SORRY! I DID NOT MEAN TO CUT YOU OFF OR WHATEVER!',
        'Explosions. Drifts. Screaming. A brief moment where reality pixelates like the universe is buffering.',
        'play sound glitch with volume 65',
        showChaosEffect('glitch', 800),
        'y No no no. I am not dying to lag.',
        'stop music traffic',
        'show scene #000000 with fadeIn',
        'Somehow, you make it home.',
        'y I made it. I actually made it through that entire impossible gauntlet of bullsh-',
        'Your foot hits a banana peel on the welcome mat.',
        'play sound banana_slip with volume 75',
        showChaosEffect('banana', 1150),
        'y ...No.',
        'Concrete rushes up to greet you with professional enthusiasm.',
        'play sound fall_thud with volume 75',
        showChaosEffect('falling', 1600),
        'show scene #000000 with fadeIn',
        showHellStoryLogoSting(2800),
        'jump CrashLanding'
    ],

    'CrashLanding': [
        'wait 1000',
        'show scene hellLanding with fadeIn',
        'You fall through smoke, heat, screaming wind, and at least three layers of municipal zoning violation.',
        'play sound table_crash with volume 75',
        'You crash through a wooden announcer table in an explosion of splinters and demonic confetti.',
        'play sound confetti with volume 70',
        showChaosEffect('confetti', 1250),
        'show character m normal at introFarLeft with fadeIn',
        'show character s normal at introLeft with fadeIn',
        'show character li normal at introCenter with fadeIn',
        'show character b normal at introRight with fadeIn',
        'show character lu normal at introFarRight with fadeIn',
        'm OH YEAH! Did everybody see that supreme spitfire bomb through my custom announcer table?!',
        's For the last time, Molly, this is not one of your ridiculous wrestling exhibitions. That was an actual soul.',
        'li And still intact. Impressive. Also potentially snack material.',
        'b A human soul crash-landed directly into the Ninth Circle? That defies every trans-dimensional intake ordinance I have ever catalogued.',
        'lu Or it means our onboarding department finally processed my VIP requisition.',
        's {{player.They}} {{player.does}} not look VIP. {{player.They}} look{{player.s}} like raw recruitment material.',
        'm {{player.They}} look{{player.s}} like {{player.they}} owe{{player.s}} me one announcer table.',
        'y Am I dead?',
        'lu Technically, yes.',
        'y Am I in Hell?',
        'li Technically, deliciously yes.',
        'y Am I supposed to be on fire?',
        'b That is actually an excellent question, and I hate that I do not have the answer.',
        'For the first time, all five demons look worried.',
        'hide character m with fadeOut',
        'hide character s with fadeOut',
        'hide character li with fadeOut',
        'hide character b with fadeOut',
        'hide character lu with fadeOut',
        'jump DemonIntroductions'
    ],

    'DemonIntroductions': [
        'clear',
        'show scene hellLanding with fadeIn',
        'show character lu normal at bigLeft with fadeIn',
        'lu Lucy. Executive authority, strategic oversight, infernal operations. If something in Hell is broken, it is usually because someone failed to obey my very clear memo.',
        'y So you are in charge?',
        'lu Obviously.',
        'hide character lu with fadeOut',
        'show character s normal at bigLeft with fadeIn',
        's Sam. Field Marshal of the Fallen Host. You will address me with respect, posture, and a basic willingness to survive.',
        'y Do I get a helmet?',
        's Not with that tone.',
        'hide character s with fadeOut',
        'show character li normal at bigLeft with fadeIn',
        'li Lily. Vice, temptation, pleasure, bad decisions, good stories. I make eternity bearable, or at least memorable.',
        'y That sounds like a warning.',
        'li That was me being polite.',
        'hide character li with fadeOut',
        'show character b normal at bigLeft with fadeIn',
        'b Belle. Archivist, compliance researcher, custodian of arcane records. I am sorry about all of this, unless you caused it, in which case I am still sorry but more judgmental.',
        'hide character b with fadeOut',
        'show character m normal at bigLeft with fadeIn',
        'm Molly! Demolition sweetheart, wrestling menace, certified chaos enthusiast. If it explodes, suplexes, or screams, I probably know a guy.',
        'y I have never been more afraid of the phrase sweetheart.',
        'm Aww, you are learning already!',
        'hide character m with fadeOut',
        'jump InfernalOrientation'
    ],

    'InfernalOrientation': [
        'clear',
        'show scene hellOrientation with fadeIn',
        'show character b normal at bigLeft with fadeIn',
        'b Before anything else, we need to classify you.',
        'y As what?',
        'b That is the problem.',
        'hide character b with fadeOut',
        'show character lu normal at bigLeft with fadeIn',
        'lu Every soul has a category. Gluttons, tyrants, frauds, influencers who filmed apology videos in parked cars.',
        'hide character lu with fadeOut',
        'show character li normal at bigLeft with fadeIn',
        'li People who say we should hang sometime and never mean it.',
        'hide character li with fadeOut',
        'show character s normal at bigLeft with fadeIn',
        's Men who leave shopping carts loose in parking lots.',
        'hide character s with fadeOut',
        'show character b normal at bigLeft with fadeIn',
        'b That is actually one of our largest archive wings.',
        'y So what am I?',
        'b Unclear. The system lists you as: Pending, unstable, probably expensive.',
        'hide character b with fadeOut',
        'show character lu normal at bigLeft with fadeIn',
        'lu That is not a category. That is a budget meeting.',
        'hide character lu with fadeOut',
        'show character b normal at bigLeft with fadeIn',
        'b I am going to run a manual aptitude spread. Strength, Dexterity, Constitution, Intelligence, Wisdom, and...',
        'hide character b with fadeOut',
        'show character li normal at bigLeft with fadeIn',
        'li Rizz.',
        'hide character li with fadeOut',
        'show character b normal at bigLeft with fadeIn',
        'b I hate that the official form says Rizz.',
        'b Put points into these six stats carefully—they decide whether you pass daytime activity checks and win over your hosts.',
        'hide character b with fadeOut',
        'jump StatAllocation_Screen'
    ],

    'StatAllocation_Screen': [
        showStatAllocation(),
        'show character b unhappy at bigLeft with fadeIn', // EXPRESSION: Belle unhappy — swap in belle_unhappy.png when drawn.
        'b Okay. That is...not good, but it is data.',
        'y Do I pass?',
        'hide character b with fadeOut',
        'show character lu normal at bigLeft with fadeIn',
        'lu Nobody passes Hell. They merely become actionable.',
        'hide character lu with fadeOut',
        'jump HotelAndPhone'
    ],

    'HotelAndPhone': [
        'show scene hellLanding with fadeIn',
        'show character m normal at introFarLeft with fadeIn',
        'show character s normal at introLeft with fadeIn',
        'show character li normal at introCenter with fadeIn',
        'show character b normal at introRight with fadeIn',
        'show character lu normal at introFarRight with fadeIn',
        'lu We need to get our little anomaly settled before the Celestial Bureaucracy Administration gets a whiff of this.',
        'y The what?',
        's The CBA. Heaven auditors. Merciless. Humorless. Armed with clipboards capable of severing immortal essence.',
        'b If they discover an unprocessed mortal in the Ninth Circle, they could relocate all of us.',
        'm And not fun relocate. Clipboard relocate.',
        'li Which is tragic, because I have outfits that deserve better lighting than a compliance hearing.',
        'lu For now, you are a VIP guest of Hell LLC.',
        'y That sounds expensive.',
        'b Technically, your soul is collateral.',
        'y That sounds expensive.',
        's You will need this.',
        setVar('receivedHPhone', true),
        showHPhoneUI('received'),
        'Sam hands you a black glass phone. It is warm, heavy, and faintly screaming.',
        's H-Phone. Obsidian glass. Recycled legion armor casing. Inferno OS.',
        'li The screen is powered by tortured souls, but in a cute way.',
        'b The in-app purchases also drain your soul.',
        'y Also in a cute way?',
        'b No.',
        'lu Every night, you will receive invitations through Agenda-666. Choose one of us. We gather affinity data and stabilize your entropy.',
        'y You are making dating sound like a tax audit.',
        'lu Most intimacy is.',
        hideHPhoneUI(),
        'jump UnknownMessage1'
    ],

    'UnknownMessage1': [
        'clear',
        'show scene #000000 with fadeIn',
        'Drew, the three-headed hyena clerk, shoves you into your suite and growls something about complimentary suffering.',
        'The room is luxurious in the way a haunted casino is luxurious. Velvet sheets. Bone chandelier. A minibar labeled DO NOT MAKE EYE CONTACT.',
        'y Okay. Dead. Hell. Hot demons. Government problem. Phone made of screaming.',
        'play sound buzz with volume 75',
        'y *BUZZ*',
        showHPhoneUI('center-unknown'),
        'Unknown: Ah, there you are.',
        'y Who is this?',
        'Unknown: Someone with a vested interest in your continued instability.',
        'y That is an insane way to introduce yourself.',
        'Unknown: You are not here by accident. You are also not here by ordinary damnation. The reason you are not burning will become clear.',
        'Unknown: For now, let Hell\'s finest try to stabilize you. It will be funny.',
        'y Is this a threat?',
        'Unknown: Think of it as paternal encouragement from a stranger.',
        'play sound msg_delete with volume 70',
        'The message deletes itself.',
        hideHPhoneUI(),
        'y I hate that paternal was the worst word in there.',
        'jump NextMorning'
    ],

    'NextMorning': [
        'clear',
        'stop music hellAmbient',
        'show scene hellMorning with fadeIn',
        setVar('dayStamina', 3),
        'show character m normal at introFarLeft with fadeIn',
        'show character s normal at introLeft with fadeIn',
        'show character li normal at introCenter with fadeIn',
        'show character b normal at introRight with fadeIn',
        'show character lu normal at introFarRight with fadeIn',
        'Morning arrives in Hell without sunlight. Instead, the sky turns from black-red to slightly more judgmental red.',
        'y I slept maybe forty minutes and dreamed about my W-2 biting me.',
        'H-Phone: AGENDA-666 NOTICE: Day 1 Orientation — How Your Day Works.',
        'H-Phone: You start each day with 3 Daytime Blocks (tracked under STAMINA in the top-right Status box). Once all 3 are used, Night falls.',
        'lu Six Day Hangouts train your stats with us: Sam (STR), Lucy (DEX), Lily (CON or RIZZ), Belle (INT), and Molly (WIS).',
        'b Each hangout always gives +1 to that stat—and if your stat + a 1-to-5 roll hits 5 or more, you also earn +1 Affection.',
        's Need cash? Hell Temp Work trades 1 block for +5 Souls guaranteed, no stat check needed.',
        'li Checking your H-Phone is completely FREE (0 blocks!). Use Hell-Mazon inside it to buy 1 Daily Deal buff per day before you train, or check Messages and Hell Socials.',
        'lu When all 3 blocks are spent, we text you through Agenda-666 and you pick ONE demon to take out on a Night Date.',
        'm TRANSLATION: TRAIN STATS, GRIND SOULS, BUY CURSED BUFFS, THEN TAKE ONE OF US OUT TONIGHT! HEY, WANNA DO SOMETHING STUPID?',
        'jump DayChoice_All'
    ],

    'DayChoice_All': [{
        Choice: {
            Dialog: 'Pick a daytime activity (Blocks left: {{dayStamina}} · Once blocks hit 0, pick a Night Date)',
            Gym: { Text: 'Gym w/ Sam (STR · 1 Block)', Do: 'jump DayGym', Condition: () => !monogatari.storage().didGymToday },
            Parkour: { Text: 'Obstacle Course w/ Lucy (DEX · 1 Block)', Do: 'jump DayParkour', Condition: () => !monogatari.storage().didParkourToday },
            Pool: { Text: 'Lava Pool w/ Lily (CON · 1 Block)', Do: 'jump DayPool', Condition: () => !monogatari.storage().didPoolToday },
            Read: { Text: 'Archives w/ Belle (INT · 1 Block)', Do: 'jump DayRead', Condition: () => !monogatari.storage().didReadToday },
            Chill: { Text: 'Meditation w/ Molly (WIS · 1 Block)', Do: 'jump DayChill', Condition: () => !monogatari.storage().didChillToday },
            Party: { Text: 'Social Club w/ Lily (RIZZ · 1 Block)', Do: 'jump DayParty', Condition: () => !monogatari.storage().didPartyToday },
            Work: { Text: 'Hell Temp Work (+5 Souls · 1 Block)', Do: 'jump DayWork', Condition: () => !monogatari.storage().didWorkToday },
            Phone: { Text: 'Check H-Phone / Hell-Mazon (Free · 0 Blocks)', Do: 'jump HPhone' }
        }
    }],

    'DayNext': [
        'clear',
        'show scene hellMorning with fadeIn',
        'H-Phone: Daytime blocks left: {{dayStamina}}. Hangouts & Temp Work spend 1 block; checking H-Phone is free. Night Date begins at 0.',
        'jump DayChoice_All'
    ],
    'DayChoiceRouter': ['jump DayChoice_All'],

    'DayWork': [
        'show scene dayWork with fadeIn',
        setVar('didWorkToday', true),
        'A Hell temp agency makes you alphabetize screams by urgency.',
        'y Earned 5 souls and one new stress twitch.',
        changeVar('money', 5),
        'H-Phone: {{_lastChangeText}}.',
        changeVar('dayStamina', -1),
        checkStaminaAndRoute()
    ],

    'DayGym': [
        'show scene dayGym with fadeIn',
        setVar('didGymToday', true),
        'show character s normal at bigLeft with fadeIn',
        's Spot me, recruit. If the weights scream, scream louder.',
        'play sound weights_clang with volume 65',
        'A barbell chained in silver rattles on the rack. Every plate has a tiny face and every tiny face looks judgmental.',
        's Lift clean. Breathe correctly. Do not flirt with spinal injury.',
        'y That was my whole plan.',
        statCheck('STRENGTH', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayGymGood', False: 'jump DayGymFail' }}
    ],
    'DayGymGood': ['H-Phone: {{_lastCheckText}}.', changeVar('STRENGTH', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('samAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'play sound weights_clang with volume 55', 'You get the bar up. The screaming weights go briefly silent, like they are embarrassed on your behalf.', 's Adequate. Disturbingly adequate.', 'y Was that a compliment?', 's It was a tactical observation. Treasure it quietly.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayGymFail': ['H-Phone: {{_lastCheckText}}.', changeVar('STRENGTH', 1), 'H-Phone: {{_lastChangeText}}.', 'play sound weights_clang with volume 70', 'The barbell rises three inches, makes direct eye contact, and returns to the rack with legal authority.', 'show character s unhappy at bigLeft with fadeIn', /* EXPRESSION: Sam unhappy — swap in sam_unhappy.png when drawn. */ 's You survived. That is the lowest possible form of victory.', 'y I will put it on my resume.', 's Do not. I will check.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'DayParkour': [
        'show scene dayParkour with fadeIn',
        setVar('didParkourToday', true),
        'show character lu normal at bigLeft with fadeIn',
        'lu The obstacle course is legally distinct from a murder maze.',
        'The course unfolds across rooftops, swinging chains, tax forms, and one rotating saw labeled TEAM BUILDING.',
        'lu Fast is useful. Controlled is rare. Try to be both, or at least entertaining.',
        statCheck('DEXTERITY', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayParkourGood', False: 'jump DayParkourFail' }}
    ],
    'DayParkourGood': ['H-Phone: {{_lastCheckText}}.', changeVar('DEXTERITY', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('lucyAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'You clear the last gap, land badly, recover worse, and somehow make it look intentional.', 'lu Efficient. I may put that in a memo.', 'y Please title it: Mortal Briefly Useful.', 'lu Already drafted.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayParkourFail': ['H-Phone: {{_lastCheckText}}.', changeVar('DEXTERITY', 1), 'H-Phone: {{_lastChangeText}}.', 'You miss a platform and are caught by a safety net made of disappointed hands.', 'show character lu unhappy at bigLeft with fadeIn', /* EXPRESSION: Lucy unhappy — swap in lucy_unhappy.png when drawn. */ 'lu You fell with memorable commitment.', 'y That sounds almost positive.', 'lu It is not. But it is memorable.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'DayPool': [
        'show scene dayPool with fadeIn',
        setVar('didPoolToday', true),
        'show character li normal at bigLeft with fadeIn',
        'li Welcome to the Infernal Wellness Annex. 100 laps in the lava pool—or at least try not to evaporate.',
        'play sound splash_lava with volume 60',
        'Steam curls off an obsidian lap pool glowing like a neon sign. A lifeguard skeleton waves lazily from a melted folding chair.',
        'li Endurance is underrated, babe. Last long enough and I might actually remember your name.',
        'y Is that a challenge or a threat?',
        'li Why pick one?',
        statCheck('CONSTITUTION', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayPoolGood', False: 'jump DayPoolFail' }}
    ],
    'DayPoolGood': ['H-Phone: {{_lastCheckText}}.', changeVar('CONSTITUTION', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('lilyAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'You power through the heat without blistering, which visibly surprises even Lily.', 'li Look at you. Still intact and barely steaming. Dangerous.', 'y That is the nicest thing anyone has said about my survival rate.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayPoolFail': ['H-Phone: {{_lastCheckText}}.', changeVar('CONSTITUTION', 1), 'H-Phone: {{_lastChangeText}}.', 'play sound splash_lava with volume 65', 'You make it half a lap before scrambling onto the tile with the dignity of boiled spaghetti.', 'show character li unhappy at bigLeft with fadeIn', /* EXPRESSION: Lily unhappy — swap in lily_unhappy.png when drawn. */ 'li A for effort, darling. Next time, hydrate before touching magma.', 'y I hate premium wellness.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'DayRead': [
        'show scene dayLibrary with fadeIn',
        setVar('didReadToday', true),
        'show character b normal at bigLeft with fadeIn',
        'b Please do not breathe on the cursed indexes. They are sensitive.',
        'Belle places three books in front of you. One whispers your name, one bites the table, and one has already filed a complaint.',
        'b We are looking for a missing clause in your damnation record. If it screams, cite it properly.',
        statCheck('INTELLIGENCE', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayReadGood', False: 'jump DayReadFail' }}
    ],
    'DayReadGood': ['H-Phone: {{_lastCheckText}}.', changeVar('INTELLIGENCE', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('belleAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'You spot a recursive footnote hiding inside another footnote like a coward.', 'b Oh. That was actually a very good observation.', 'y I understood half of it.', 'b In Archives work, that is basically fluency.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayReadFail': ['H-Phone: {{_lastCheckText}}.', changeVar('INTELLIGENCE', 1), 'H-Phone: {{_lastChangeText}}.', 'You open a book upside down. The book takes this personally and turns your bookmark into ash.', 'show character b unhappy at bigLeft with fadeIn', /* EXPRESSION: Belle unhappy — swap in belle_unhappy.png when drawn. */ 'b That answer is wrong, but in an educational direction.', 'y Is that better than regular wrong?', 'b Marginally. Please cherish marginally.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'DayChill': [
        'show scene dayMeditation with fadeIn',
        setVar('didChillToday', true),
        'show character m normal at bigLeft with fadeIn',
        'm Meditation means sitting still until the urge to body-slam destiny passes.',
        'The garden is quiet except for distant screams, wind chimes made of tiny ribs, and Molly cracking her knuckles at enlightenment.',
        'm Close your eyes. If you see your inner demon, suplex it with kindness.',
        statCheck('WISDOM', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayChillGood', False: 'jump DayChillFail' }}
    ],
    'DayChillGood': ['H-Phone: {{_lastCheckText}}.', changeVar('WISDOM', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('mollyAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'For one impossible moment, Hell goes quiet. Even Molly whispers.', 'm Whoa. You got inner peace hands.', 'y I do not know what that means.', 'm Me neither, but I felt it in my punching soul.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayChillFail': ['H-Phone: {{_lastCheckText}}.', changeVar('WISDOM', 1), 'H-Phone: {{_lastChangeText}}.', 'Your mind clears completely, then immediately fills with the phrase bone chandelier on repeat.', 'show character m unhappy at bigLeft with fadeIn', /* EXPRESSION: Molly unhappy — swap in molly_unhappy.png when drawn. */ 'm Your aura fell down the stairs, but it got back up.', 'y Inspirational?', 'm Injured, but inspirational.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'DayParty': [
        'show scene daySocialClub with fadeIn',
        setVar('didPartyToday', true),
        'show character li normal at bigLeft with fadeIn',
        'li Rizz is not about lines, sweetheart. It is about making bad ideas sound like destiny.',
        'The social club is packed with demons exchanging gossip, drinks, and eye contact with dangerous financial terms.',
        'li Go charm someone. If they offer your soul a timeshare, smile and walk away.',
        statCheck('RIZZ', 5),
        { Conditional: { Condition: () => monogatari.storage()._lastSuccess, True: 'jump DayPartyGood', False: 'jump DayPartyFail' }}
    ],
    'DayPartyGood': ['H-Phone: {{_lastCheckText}}.', changeVar('RIZZ', 1), 'H-Phone: {{_lastChangeText}}.', changeVar('lilyAffection', 1), 'H-Phone: {{_lastChangeText}}.', 'You work the room so well a duke of pestilence asks if you have representation.', 'li Look at you. Charming without immediately requiring legal counsel.', 'y Is that rare?', 'li In Hell? That is basically marriage material. Do not panic.', changeVar('dayStamina', -1), checkStaminaAndRoute()],
    'DayPartyFail': ['H-Phone: {{_lastCheckText}}.', changeVar('RIZZ', 1), 'H-Phone: {{_lastChangeText}}.', 'You deliver a compliment so awkward it somehow becomes a minor haunting.', 'show character li unhappy at bigLeft with fadeIn', /* EXPRESSION: Lily unhappy — swap in lily_unhappy.png when drawn. */ 'li Rough landing, but cute debris field.', 'y I died less dramatically than that sentence.', 'li Good. Then we can rebuild you with better lighting.', changeVar('dayStamina', -1), checkStaminaAndRoute()],

    'HPhone': [
        'show scene hellOrientation with fadeIn',
        hideHPhoneUI(),
        hphonePlayOpenSound(),
        'y The H-Phone opens to a glowing message thread list.',
        { Conditional: { Condition: () => monogatari.storage().activeItemName !== '', True: 'jump HPhone_WithItem', False: 'jump HPhone_NoItem' }}
    ],
    'HPhone_WithItem': [
        'y Money: {{money}} souls. Active buff: {{activeItemName}}.',
        'jump HPhone_Menu'
    ],
    'HPhone_NoItem': [
        'y Money: {{money}} souls.',
        'jump HPhone_Menu'
    ],
    'HPhone_Menu': [{
        Choice: {
            Class: 'hell-story-hphone-device',
            Dialog: 'H-Phone',
            Shop: {
                Class: 'hell-story-hphone-app hell-story-hphone-app--shop',
                Text: '<span class="hphone-app__tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.16 14.26l.03-.12.9-1.64h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 3.5H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.24z"/></svg></span><span class="hphone-app__name">Hell-Mazon</span><span class="hphone-app__sub">Daily Deal</span>',
                Do: 'jump HellMazon'
            },
            Messages: {
                Class: 'hell-story-hphone-app hell-story-hphone-app--messages',
                Text: '<span class="hphone-app__tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 9H7V9h10v2zm-4 4H7v-2h6v2zm4-8H7V5h10v2z"/></svg></span><span class="hphone-app__name">Messages</span><span class="hphone-app__sub">Threads</span>',
                Do: 'jump HPhoneMessages'
            },
            Socials: {
                Class: 'hell-story-hphone-app hell-story-hphone-app--socials',
                Text: '<span class="hphone-app__tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 2.5c.4 2.5-.8 4.4-2.1 5.7-1.2 1.2-1.9 2.5-1.9 4.3 0 1.6 1 3 2.5 3.5-.5-.9-.6-2.1.1-3.1.5-.8 1.4-1.4 1.8-2.4.7 1.1 1.6 2.1 1.6 3.7 0 2.3-1.8 4.3-4.3 4.8 3.7-.3 6.8-3.3 6.8-7.2 0-3.7-2.2-6.8-4.5-9.3zM8.2 10.6C6.3 12 5 14.1 5 16.4 5 19.6 7.7 22 11 22c-2-.9-3.2-2.7-3.2-4.8 0-1.6.7-3.1 1.7-4.2-.6-.7-1.1-1.5-1.3-2.4z"/></svg></span><span class="hphone-app__name">Hell Socials</span><span class="hphone-app__sub">Feed</span>',
                Do: 'jump HPhoneSocials'
            },
            Return: {
                Class: 'hell-story-hphone-app hell-story-hphone-app--close',
                Text: '<span class="hphone-app__tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.05.88-3.89 2.29-5.17L5.88 5.41A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/></svg></span><span class="hphone-app__name">Put Away</span><span class="hphone-app__sub">Lock</span>',
                Do: 'jump HPhoneClose'
            }
        }
    }],
    'HPhoneClose': [hideHPhoneUI(), 'jump DayNext'],
    'HPhoneMessages': [
        {
            Function: {
                Apply: function() {
                    const storage = monogatari.storage();
                    const routes = ['lily', 'lucy', 'sam', 'belle', 'molly'];
                    const pool = routes.filter((route) => route !== storage._lastMessageThread);
                    const pick = pool[Math.floor(Math.random() * pool.length)] || routes[0];
                    storage._activeMessageThread = pick;
                    storage._lastMessageThread = pick;
                    monogatari.storage(storage);
                    return true;
                },
                Reverse: () => true
            }
        },
        {
            Conditional: {
                Condition: () => monogatari.storage()._activeMessageThread || 'lily',
                lily: 'jump HPhoneMessages_Lily',
                lucy: 'jump HPhoneMessages_Lucy',
                sam: 'jump HPhoneMessages_Sam',
                belle: 'jump HPhoneMessages_Belle',
                molly: 'jump HPhoneMessages_Molly'
            }
        }
    ],
    'HPhoneMessages_Lily': [
        showHPhoneUI('center-messages'),
        'li Quick question: if someone accidentally summons a minor tax auditor in their bathtub, do I charge a cleaning fee or a consulting fee?',
        'y Why is "in their bathtub" part of this sentence?',
        'li It was a very relaxed audit, darling. Relaxed and slightly damp.',
        'jump HPhone'
    ],
    'HPhoneMessages_Lucy': [
        showHPhoneUI('center-messages'),
        'lu Reminder: screaming in hallways is permitted between 9:00 and 5:00. After 5:00 please scream inside your designated weeping cube.',
        'y Is this an official policy or are you just subtweeting Molly?',
        'lu Both. Also your orientation feedback form is three hours late.',
        'jump HPhone'
    ],
    'HPhoneMessages_Sam': [
        showHPhoneUI('center-messages'),
        's Did you hydrate today.',
        'y There is literally lava in the pool.',
        's That was not a no-hydrating excuse. Drink sulfur water and stand up straight.',
        'jump HPhone'
    ],
    'HPhoneMessages_Belle': [
        showHPhoneUI('center-messages'),
        'b Good news: your permanent record has seven fewer curses than it did this morning.',
        'y Did you actually clean up my file?',
        'b No. I reorganized them into a cleaner font so the dread reads better.',
        'jump HPhone'
    ],
    'HPhoneMessages_Molly': [
        showHPhoneUI('center-messages'),
        'm HEY SO HYPOTHETICALLY HOW FAST CAN YOU RUN IF AN AXE STARTS SPINNING BY ITSELF',
        'y Molly, why are all the letters capital?',
        'm NO REASON STOP TYPING AND LOOK OUT YOUR WINDOW LOL',
        'jump HPhone'
    ],

    'HPhoneSocials': [
        {
            Function: {
                Apply: function() {
                    const storage = monogatari.storage();
                    const pool = HELL_SOCIAL_POSTS.filter((post) => post.id !== storage._lastSocialPostId);
                    const pick = pool[Math.floor(Math.random() * pool.length)] || HELL_SOCIAL_POSTS[0];
                    storage._activeSocialPostId = pick.id;
                    storage._lastSocialPostId = pick.id;
                    storage._socialReaction = pick.reaction;
                    monogatari.storage(storage);
                    return true;
                },
                Reverse: () => true
            }
        },
        showHPhoneUI('center-socials'),
        'y {{_socialReaction}}',
        'jump HPhone'
    ],

    'HellMazon': [
        'show scene hellmazon with fadeIn',
        hideHPhoneUI(),
        'y Hell-Mazon loads a suspicious black market page.',
        { Conditional: { Condition: () => monogatari.storage().boughtItemToday, True: 'jump HellMazon_AlreadyBought', False: 'jump HellMazon_Shop' }}
    ],
    'HellMazon_AlreadyBought': ['y Already bought an item today!', 'jump HPhone'],
    'HellMazon_Shop': [
        'y Money: {{money}} souls.',
        {
            Function: {
                Apply: function() {
                    if (!monogatari.storage().dailyShopItems?.length) {
                        generateDailyShopItems();
                    }
                    return true;
                },
                Reverse: () => true
            }
        },
        {
            Choice: {
                Class: 'hell-story-hphone-device hell-story-hphone-device--shop',
                Dialog: 'Hell-Mazon Daily Deal',
                ...buildShopChoiceEntries(),
                Exit: { Class: 'hell-story-hphone-shop-close', Text: 'Back to H-Phone', Do: 'jump HPhone' }
            }
        }
    ],
    'CantAfford': ['y Cannot afford it!', 'jump HellMazon_Shop'],
    'ProcessPurchase': [
        {
            Function: {
                Apply: function() {
                    const storage = monogatari.storage();
                    const item = storage._purchasedItem;
                    if (!item) {
                        storage._effectText = 'No item selected.';
                        monogatari.storage(storage);
                        return true;
                    }

                    storage.activeItemName = item.name;
                    storage.activeItemBuffs = { buffs: item.buffs, debuffs: item.debuffs };

                    [...Object.entries(item.buffs), ...Object.entries(item.debuffs)].forEach(([stat, val]) => {
                        const current = Number(storage[stat]);
                        storage[stat] = (Number.isFinite(current) ? current : 1) + val;
                    });

                    storage.boughtItemToday = true;
                    storage.money -= item.price;
                    removeHPhoneNodes();

                    const effects = [
                        ...Object.entries(item.buffs).map(([s, v]) => `${s} +${v}`),
                        ...Object.entries(item.debuffs).map(([s, v]) => `${s} ${v}`)
                    ];
                    storage._effectText = effects.join(', ');

                    monogatari.storage(storage);
                    return true;
                },
                Reverse: () => true
            }
        },
        'show scene hellmazon with fadeIn',
        'play sound hellmazon_pop with volume 70',
        'y PURCHASED! Hell-Mazon instant delivery detonates politely in your hand.',
        'y Consumed: {{_purchasedItem.name}}',
        'y {{_effectText}}',
        'y Money: {{money}}',
        hideHPhoneUI(),
        'jump DayNext'
    ],

    'Night1Texting': [
        'clear',
        'stop music dayFreeTime',
        'show scene hellOrientation with fadeIn',
        showHPhoneUI('center-group'),
        'H-Phone: AGENDA-666: Nightly Affinity Stabilization Required (all 3 daytime blocks spent).',
        'lu Translation: daytime prep is done. Pick ONE of us for tonight\'s date—your choices during the date earn Affection and unlock her route.',
        'li Pick someone fun.',
        's Pick someone competent.',
        'b Pick someone who has prepared a reasonable itinerary.',
        'm PICK VIOLENCE. ROMANTIC VIOLENCE.',
        // Put the phone away before the date picker: at laptop sizes the phone
        // sat on top of the fifth button, so Molly's date could not be clicked.
        hideHPhoneUI(),
        { Choice: {
            Dialog: 'Pick your Night 1 date (1 tonight — deepens Affection & plays her date scene):',
            Lily: { Text: 'Lily - Hell Chilis', Do: 'jump DateLily1' },
            Lucy: { Text: 'Lucy - Office/Diner', Do: 'jump DateLucy1' },
            Sam: { Text: 'Sam - Imp Bowling', Do: 'jump DateSam1' },
            Belle: { Text: 'Belle - Abyssal Archives', Do: 'jump DateBelle1' },
            Molly: { Text: 'Molly - Axe Throwing', Do: 'jump DateMolly1' }
        }}
    ],

    /* ===== LILY NIGHT 1 ROUTE =====
     * Design goal:
     * - Lily can sleep with the player on Night 1, which subverts dating-sim pacing.
     * - The flag sleptWithLilyNight1 records that physical intimacy happened.
     * - Future Lily scenes should use that flag for callbacks/emotional texture, not a separate route.
     */
    'DateLily1': [
        'clear',
        hideHPhoneUI(),
        'stop music nightText',
        'show scene dateLilyRoom with fadeIn',
        'play music dateLily with loop',
        'show character li normal at bigLeft with fadeIn',
        'y So this is where you wanted to meet?',
        'li Obviously. Hell Chilis. Technically condemned, spiritually franchised, and emotionally unsafe after 9 PM.',
        'You look up at the sign. It was clearly supposed to say Hell Chilis, but half the letters are burned out. It now reads: HEHIS.',
        'y It says Hehis.',
        'li It says whatever you need it to say, babe.',
        'Inside, the restaurant glows with red neon, fake leather booths, and the quiet despair of a thousand first dates pretending not to check their phones.',
        'Hellbilly Server: Welcome to Hehis. Our specials tonight are screaming fajitas, bottomless sin-chips, and molten chocolate regret cake.',
        'li Two drinks. Something pink, dangerous, and financially irresponsible.',
        'y You come here often?',
        'li Only when I want something cheap, loud, and bad for me.',
        'She smiles like the punchline already happened.',
        'show character li happy at bigLeft with fadeIn', // EXPRESSION: Lily happy — swap in lily_happy.png when drawn.
        'li So. Tell me something honest.',
        { Choice: {
            Dialog: 'What do you give Lily?',
            Sincere: { Text: 'Admit this is overwhelming.', Do: 'jump LilySincere' },
            Flirt: { Text: 'Flirt back and keep it light.', Do: 'jump LilyFlirt' }
        }}
    ],

    // Sincere opening: higher affection because the player meets Lily with honesty early.
    'LilySincere': [
        changeVar('lilyAffection', 2),
        'y Honestly? This is overwhelming.',
        'li Hell Chilis?',
        'y Hell. Dying. You. The phone. The fact that my afterlife has scheduling software.',
        'li Mm. Fair. Most people panic louder.',
        'y Is that good?',
        'li It is quieter.',
        'For a second, Lily’s smile softens into something less polished.',
        'li Careful. Keep listening like that and I might develop standards.',
        'jump LilyDinner'
    ],

    // Flirty opening: still positive, but Lily stays more in her comfortable performance mode.
    'LilyFlirt': [
        changeVar('lilyAffection', 1),
        'y Honestly? I think you brought me here because the lighting makes me look edible.',
        'li It does. Tragically edible.',
        'y Tragically?',
        'li I have a type. It usually ends badly.',
        'y For them?',
        'li For the furniture.',
        'Lily raises her glass.',
        'li To doomed chemistry.',
        'y To whatever this is.',
        'jump LilyDinner'
    ],

    // Shared dinner beat. Both openings converge here so the route stays clean.
    'LilyDinner': [
        'The screaming fajitas arrive. They are, unfortunately, screaming.',
        'y What is screaming about the fajitas?',
        'Hellbilly Server: The fajitas.',
        'li Ignore it. Food gets dramatic here.',
        'You try to eat normally. Lily does not. Lily eats like rules are suggestions made by cowards.',
        'li So what do you want tonight?',
        'y That is a very broad question.',
        'li I am a very broad woman.',
        'y That came out wrong.',
        'li Did it?',
        'The air between you changes. It has probably been changing since she picked this place.',
        'y I know what I am supposed to say.',
        'li Boring already.',
        'y I am supposed to say I want to get to know you.',
        'li Terrible. Predictable. Four out of ten.',
        'y But true.',
        'That catches her. Not much. Just enough.',
        'li Careful.',
        { Choice: {
            Dialog: 'What do you tell Lily?',
            Tonight: { Text: 'Tell her you want her tonight.', Do: 'jump LilyHotelInvite' },
            Real: { Text: 'Ask what she actually wants.', Do: 'jump LilyAskReal' },
            Slow: { Text: 'Say you want to slow down.', Do: 'jump LilyGoodnight' }
        }}
    ],

    // Asking the real question does not branch away; it reframes the same hotel decision with more vulnerability.
    'LilyAskReal': [
        changeVar('lilyAffection', 1),
        'y I want to know what you actually want.',
        'Lily laughs too loud.',
        'li Oh, gross. Emotional accuracy. In public. At a Hehis.',
        'y You asked for honesty.',
        'li I asked you for honesty. Do not weaponize mine.',
        'She drums her nails against the table.',
        'li What I want is easy. It is supposed to be easy.',
        'y And what is that?',
        'li I want to not think for a while. I want to be wanted without being investigated.',
        'y I can do that.',
        'li That was either kind or stupid.',
        'y I am versatile.',
        'li Come on, before I accidentally respect you in public.',
        'jump LilyHotelInvite'
    ],

    // Player can choose not to sleep with Lily. This is valid and still rewards emotional care.
    'LilyGoodnight': [
        changeVar('lilyAffection', 2),
        'y I think I should say goodnight.',
        'Lily blinks.',
        'li Oh.',
        'y Is that bad?',
        'li No. Unexpected.',
        'y I like you. And I want to remember tonight without wondering if I sprinted into it because everything else was insane.',
        'Lily looks at you for a long moment.',
        'li That was almost mature.',
        'y I hated it too.',
        'She steps closer and kisses your cheek. It is brief, warm, and almost careful.',
        'li For the record, I would have been amazing.',
        'y I believe you.',
        'li You should. I am a professional hazard.',
        'li Next time, maybe ask me something real again.',
        'y You hated that.',
        'li I know. It was terrible. Do it anyway.',
        'H-Phone: Lily Affection +2.',
        'jump BigD_Message'
    ],

    // This branch sets the only new route flag. Later scenes can check it for callbacks.
    'LilyHotelInvite': [
        'show scene dateLilyRoom with fadeIn',
        'The street outside Hehis is warm, smoky, and alive with distant sirens that sound less like emergencies and more like nightlife.',
        'Lily walks beside you, close enough that her fingers keep almost brushing yours.',
        'li You know this is a terrible idea, right?',
        'y I have had a busy week for terrible ideas.',
        'li I am not secretly wholesome.',
        'y I did not assume you were.',
        'li I am not secretly waiting for the right person to fix me.',
        'y Good. I do not have tools.',
        'li I am not a prize you unlock by choosing the correct dialogue options.',
        'y That one feels personally targeted.',
        'li It is. You have protagonist disease.',
        'The hotel rises ahead, all black glass and red light, like a luxury resort built by someone who hated sleep.',
        { Choice: {
            Dialog: 'Last chance:',
            Upstairs: { Text: 'Go upstairs with Lily.', Do: 'jump LilyUpstairs' },
            Goodnight: { Text: 'Slow down and say goodnight.', Do: 'jump LilyGoodnight' }
        }}
    ],

    // Night 1 hookup: physical intimacy happens early, but emotional intimacy remains unresolved.
    'LilyUpstairs': [
        setVar('sleptWithLilyNight1', true),
        changeVar('lilyAffection', 2),
        'show scene dateLilyRoom with fadeIn',
        'The elevator ride is silent except for infernal jazz playing from nowhere.',
        'y Is the elevator music flirting with me?',
        'li It flirts with everyone. Do not feel special.',
        'Her room smells like expensive perfume, smoke, and something sweet enough to be a warning.',
        'There are red curtains, black sheets, and a minibar chained shut.',
        'li Still yes?',
        'y Still yes.',
        'li Good.',
        'She kisses you.',
        'The kiss is not shy. Lily is not shy. But underneath the confidence, there is a strange precision to it, like effort is where the truth leaks in.',
        'The night becomes heat, laughter, bad decisions made carefully, and the sense that Lily is very good at giving everything except the part of herself that might stay.',
        'show scene #000000 with fadeIn',
        'Later, the room is quiet. Hell is never actually quiet, but this is close.',
        'Lily lies beside you, one arm over her eyes.',
        'li Well.',
        'y Well?',
        'li Congratulations. You survived me.',
        'y Barely.',
        'li Correct answer.',
        'y Are you okay?',
        'li Mhm.',
        'Too fast.',
        'y Lily.',
        'li Do not do that.',
        'y Do what?',
        'li Say my name like there is a person attached.',
        'That lands harder than she probably meant it to.',
        { Choice: {
            Dialog: 'Afterward:',
            Stay: { Text: 'Tell her you are not asking for forever.', Do: 'jump LilyAftercareStay' },
            Honest: { Text: 'Tell her she does not have to joke.', Do: 'jump LilyAftercareHonest' },
            Doubt: { Text: 'Ask if this was a mistake.', Do: 'jump LilyAftercareDoubt' }
        }}
    ],

    // Aftercare choices adjust affection, but all converge to one morning hook.
    'LilyAftercareStay': [
        changeVar('lilyAffection', 1),
        'y I am not asking for forever.',
        'li Good.',
        'y I am asking if you are still here.',
        'li I am literally in the bed.',
        'y That is not what I meant.',
        'Lily looks away.',
        'li I am here. For tonight.',
        'y Tonight is enough.',
        'li Do not make enough sound romantic.',
        'y I will try to make it sound administratively acceptable.',
        'li Better.',
        'jump LilyMorningHook'
    ],

    'LilyAftercareHonest': [
        changeVar('lilyAffection', 2),
        'y You do not have to joke right now.',
        'Lily goes still.',
        'li That is an incredibly rude thing to say to a woman in her own bed.',
        'y Is it?',
        'li Yes. Jokes are load-bearing.',
        'y I noticed.',
        'li Do not get smug. I will throw you out a window and call it ventilation.',
        'y I am not smug.',
        'li Then what are you?',
        'y Here.',
        'That shuts her up. Not magically. Just enough that the room changes.',
        'li You are making this difficult.',
        'y What?',
        'li Leaving before anything matters.',
        'jump LilyMorningHook'
    ],

    'LilyAftercareDoubt': [
        changeVar('lilyAffection', 1),
        'y Was this a mistake?',
        'Lily smiles. It is the wrong smile.',
        'li Oh, babe. Most fun things are.',
        'y That is not an answer.',
        'li It is if you are hot enough.',
        'y Lily.',
        'Her smile falters.',
        'show character li unhappy at bigLeft with fadeIn', // EXPRESSION: Lily unhappy — swap in lily_unhappy.png when drawn.
        'li I do not know.',
        'The honesty is so sudden it feels like the room loses pressure.',
        'li It was not a mistake. But if you treat it like destiny, I will make it one.',
        'y Understood.',
        'jump LilyMorningHook'
    ],

    // Morning hook establishes the long-term Lily route question: what happens after the easy part?
    'LilyMorningHook': [
        'show scene dateLilyRoom with fadeIn',
        'show character li normal at bigLeft with fadeIn',
        'You wake before Hell’s fake morning fully bleeds through the curtains.',
        'For one impossible second, you forget where you are.',
        'Then the minibar growls.',
        'y Right. Hell.',
        'Lily is already awake, sitting at the edge of the bed with her back to you, posture too composed.',
        'li You snore.',
        'y I died yesterday.',
        'li Not an excuse.',
        'y Are we doing awkward morning?',
        'li I am excellent at awkward morning. I have certifications.',
        'She starts gathering her things even though this is clearly her room.',
        'y Are you leaving your own room?',
        'li Temporarily. Dramatically. For pacing.',
        'y Lily.',
        'She stops at the door.',
        'li Last night was fun.',
        'y You said that already.',
        'li Because it is the safe part.',
        'y What is the unsafe part?',
        'Her hand rests on the doorknob.',
        'li That I might want to see what happens if it is not only fun.',
        'She says it without turning around, like eye contact would make it too true.',
        'li Do not make a big thing out of that.',
        'y I would never.',
        'li Liar.',
        'H-Phone: Lily Affection increased.',
        'H-Phone: Lily added a contact nickname for you: Bad Idea.',
        'jump BigD_Message'
    ],

    'DateLucy1': [
        'clear',
        hideHPhoneUI(),
        'stop music nightText',
        'show scene dateLucyLounge with fadeIn',
        'play music dateLucy with loop',
        'show character lu normal at bigLeft with fadeIn',
        'lu Come in. Do not touch anything that glows, bleeds, or has a tab labeled Q4 Suffering.',
        'Lucy\'s office looks less like a workplace and more like a cathedral built to worship deadlines.',
        'y Is this a date or a performance review?',
        'lu Yes.',
        'y That was not a choice.',
        'lu You are learning.',
        'lu The CBA monitors all entropy irregularities. You are an entropy irregularity. Therefore, we must make you look statistically boring.',
        'y Good luck.',
        'lu Do not flirt with disaster. Disaster reports to me.',
        { Choice: {
            Dialog: 'Help Lucy how?',
            Serious: { Text: 'Analyze the forms seriously.', Do: 'jump LucySerious' },
            Tease: { Text: 'Tease her about relaxing.', Do: 'jump LucyTease' }
        }}
    ],
    'LucySerious': [changeVar('lucyAffection', 2), 'y Show me what needs sorting.', 'lu Unexpectedly useful. Disturbing, but useful.', 'You help her mark forms: Still Screaming, Screaming But Productive, and Promotable Screaming.', 'jump LucyDiner'],
    'LucyTease': [changeVar('lucyAffection', 1), 'y You know most people do not schedule dates in compliance folders.', 'lu Most people are inefficient.', 'y Most people are happier.', 'lu Citation needed.', 'jump LucyDiner'],
    'LucyDiner': [
        'Lucy\'s stomach growls. The sound is dignified, furious, and immediately denied.',
        'lu That was the building.',
        'y The building wants fries?',
        'lu We are going to Sinny\'s.',
        'show scene dateLucyLounge with fadeIn',
        'lu Do not let the kitschy exterior fool you. This place is an affront to culinary order.',
        'y Then why are we here?',
        'lu Because their milkshakes are transcendent and I contain multitudes.',
        'A blob of infernal chili splatters Lucy\'s blazer.',
        'show character lu unhappy at bigLeft with fadeIn', // EXPRESSION: Lucy unhappy — swap in lucy_unhappy.png when drawn.
        { Choice: {
            Dialog: 'Food fight response?',
            Defuse: { Text: 'Defuse the food fight.', Do: 'jump LucyDefuse' },
            Escalate: { Text: 'Escalate the food fight.', Do: 'jump LucyEscalate' }
        }}
    ],
    'LucyDefuse': [changeVar('lucyAffection', 1), 'y Everyone breathe. Nobody needs to die over chili.', 'lu This blazer is an Ayperor Autocure original.', 'y Nobody needs to die permanently over chili.', 'lu Acceptable revision.', 'jump LucyEnd'],
    'LucyEscalate': [changeVar('lucyAffection', 2), 'y Permission to become a problem?', 'lu Denied.', 'y Too late.', 'You fling a napkin dispenser. Lucy stares, horrified, then delighted against her will.', 'lu You absolute agent of infinite chaos.', 'jump LucyEnd'],
    'LucyEnd': ['By the time you escape Sinny\'s, the diner is smoking and Lucy is laughing so hard she has to brace one hand against the alley wall.', 'lu I cannot remember the last time I lost control and the world did not end.', 'y Low bar, but I will take it.', 'lu Do not get sentimental. I am still evaluating you.', 'Her smile lingers after the words.',
        'show character lu happy at bigLeft with fadeIn', // EXPRESSION: Lucy happy — swap in lucy_happy.png when drawn.
        'jump BigD_Message'],

    'DateSam1': [
        'clear',
        hideHPhoneUI(),
        'stop music nightText',
        'show scene dateSamArena with fadeIn',
        'play music dateSam with loop',
        'show character s normal at bigLeft with fadeIn',
        's A date? You test the limits of my unholy patience.',
        'y I am just calling it like I see it. So are we going bowling or not?',
        's Perhaps a brief military foray to assess battlefield conditions could prove educational.',
        'The Imp Alehouse is a sports bar, bowling alley, and public health violation in one.',
        's Repulsive. These imbeciles cannot even handle the fundamentals.',
        'An imp gets its fingers stuck in a bowling ball and waddles down the lane screaming.',
        'y I think that one is inventing a new technique.',
        's That one is inventing a court-martial.',
        'Cerberus Bouncer: Well butter my demonic biscuit, if it ain\'t General Stick-Up-Her-Unholy-Crevice herself.',
        'Sam goes rigid. Talons extend.',
        { Choice: {
            Dialog: 'Handle the bouncer?',
            Humor: { Text: 'Defuse with humor.', Do: 'jump SamHumor' },
            StandBack: { Text: 'Let Sam intimidate them.', Do: 'jump SamIntimidate' }
        }}
    ],
    'SamHumor': [changeVar('samAffection', 2), 'y Hey now, the General and I are just here for casual circle-burning mayhem.', 'Sam blinks, then exhales through her nose.', 's Poorly articulated. But acceptable.', 'jump SamBowling'],
    'SamIntimidate': [changeVar('samAffection', 1), 'y I am going to stand over here where I am less throwable.', 's Wise.', 'The bouncer apologizes to every god it no longer believes in.', 'jump SamBowling'],
    'SamBowling': [
        'At the rental counter, Sam receives the Squintyblinker 9000: a black bowling ball covered in blinking eyes.',
        'y That ball needs a priest.',
        's That ball needs discipline.',
        's What shall be your first sacrifice to sacred pinsport? Full ritual challenge, or a tactical handicap?',
        { Choice: {
            Dialog: 'Bowling strategy?',
            Full: { Text: 'Accept the full challenge.', Do: 'jump SamFullChallenge' },
            Handicap: { Text: 'Ask for rail-guides.', Do: 'jump SamHandicap' }
        }}
    ],
    'SamFullChallenge': [changeVar('samAffection', 1), 'y No mercy. Unleash the ritual.', 's Brave. Foolish. Efficient.', 'jump SamEnd'],
    'SamHandicap': ['y Maybe a slight tactical handicap for unit cohesion?', 's Very well. Even elite soldiers begin with humiliating training wheels.', 'jump SamEnd'],
    'SamEnd': ['play sound boom_crash with volume 65', 'For an hour, Sam turns bowling into siege warfare. Pins explode. Imps flee. The snack counter catches fire twice.', 'On the final frame, the Squintyblinker wobbles, blinks wrong, and misses one single pin.', 'show character s unhappy at bigLeft with fadeIn', /* EXPRESSION: Sam unhappy — swap in sam_unhappy.png when drawn. */ 's ...', 'The silence is absolute.', 's This abysmal performance shall not be soon forgotten.', 'y It was the ball\'s fault.', 'Sam looks at you. The rage does not vanish, but it changes shape.',
        'show character s flustered at bigLeft with fadeIn', /* EXPRESSION: Sam flustered — swap in sam_flustered.png when drawn. */ 's Obviously.', 's There will be a rematch.', 'y Looking forward to it, General.', 's Do not make it sound pleasant.', 'jump BigD_Message'],

    'DateBelle1': [
        'clear',
        hideHPhoneUI(),
        'stop music nightText',
        'show scene dateBelleArchive with fadeIn',
        'play music dateBelle with loop',
        'show character b normal at bigLeft with fadeIn',
        'b You came.',
        'y You sound surprised.',
        'b Ghosting is very common in Hell. Usually literal. Still rude.',
        'The Abyssal Archives rise around you: towers of books, impossible staircases, shelves stretching into a starless void.',
        'y What is this place?',
        'b Every sin ever recorded. Wrath is east wing, greed is lower stacks, lust has ventilation problems.',
        'y And that giant chasm?',
        'b People who leave shopping carts in parking lots instead of returning them.',
        'y Holy shit. That is the biggest section.',
        'b Yes.',
        'She laughs nervously, then immediately looks like she regrets making sound.',
        'show character b unhappy at bigLeft with fadeIn', // EXPRESSION: Belle unhappy — swap in belle_unhappy.png when drawn.
        'b That is why I asked you here. I let it get out of hand.',
        'b This is a horrible first date. I dragged you into my work because I cannot relax until the work stops screaming.',
        { Choice: {
            Dialog: 'Comfort Belle?',
            Reassure: { Text: 'Reassure her.', Do: 'jump BelleReassure' },
            Joke: { Text: 'Joke about cart sinners.', Do: 'jump BelleJoke' }
        }}
    ],
    'BelleReassure': [changeVar('belleAffection', 2), 'show character b normal at bigLeft with fadeIn', 'y Hey. You asked for help. That is not horrible. That is honest.', 'b Honest sounds less shameful when you say it.', 'jump BelleCarts'],
    'BelleJoke': [changeVar('belleAffection', 1), 'show character b normal at bigLeft with fadeIn', 'y For what it is worth, these people deserve consequences.', 'b Thank you. I have always said cart abandonment is civilization\'s quietest confession.', 'jump BelleCarts'],
    'BelleCarts': [
        'You and Belle sort spectral carts into categories: Lazy, Raining, I Have Kids, and Just A Bad Person.',
        'b Careful with that one. It still has a purse in it.',
        'y Is the purse cursed?',
        'b Worse. It contains expired coupons.',
        { Choice: {
            Dialog: 'Sorting style?',
            Faster: { Text: 'Suggest a faster system.', Do: 'jump BelleFaster' },
            Patient: { Text: 'Follow Belle\'s exact system.', Do: 'jump BellePatient' }
        }}
    ],
    'BelleFaster': [changeVar('belleAffection', 1), 'y What if we sort by intent instead of cart size?', 'b That...might work.', 'b Please do not be smarter than me too quickly. I am fragile today.', 'jump BelleEnd'],
    'BellePatient': [changeVar('belleAffection', 2), 'y Show me your system. I will follow your lead.', 'b You will?', 'y You are the archivist.', 'b Right. Yes. I am. Sorry. Thank you.', 'jump BelleEnd'],
    'BelleEnd': ['Hours later, the chasm is not fixed, but it is less actively menacing.', 'b I know this was not a normal date.', 'y I died on a banana peel yesterday. Normal is dead to me.', 'b That is weirdly comforting.', 'She smiles, small and startled, like she found a flower growing in a filing cabinet.',
        'show character b happy at bigLeft with fadeIn', /* EXPRESSION: Belle happy — swap in belle_happy.png when drawn. */ 'b Maybe next time I can take you somewhere that does not involve the moral weight of retail negligence.', 'Belle notices a blank record with your name on it. It has no sin category. Only one initial in the ownership field: D.', 'jump BigD_Message'],

    'DateMolly1': [
        'clear',
        hideHPhoneUI(),
        'stop music nightText',
        'show scene dateMollyWorkshop with fadeIn',
        'play music dateMolly with loop',
        'show character m normal at bigLeft with fadeIn',
        'm What\'s up, meatbag? It is your girl Molly, the one and only Demon Destroyer!',
        'y Should I be wearing protective gear?',
        'm Emotionally? Absolutely.',
        'm Quit whimpering and tell me if you have what it takes to ride shotgun with the wildest hellion this side of the Abyss.',
        { Choice: {
            Dialog: 'Molly date energy?',
            Agree: { Text: 'Agree enthusiastically.', Do: 'jump MollyAgree' },
            Safe: { Text: 'Ask if this is safe.', Do: 'jump MollySafe' }
        }}
    ],
    'MollyAgree': [changeVar('mollyAffection', 2), 'y Let\'s do this crazy thing.', 'm OH YEAH! That is the energy! Welcome to the main event!', 'jump MollyAxeRange'],
    'MollySafe': [changeVar('mollyAffection', 1), 'y Define safe.', 'm Nobody important dies twice.', 'y That did not help.', 'jump MollyAxeRange'],
    'MollyAxeRange': [
        'The Infernal Axe Throwing Range smells like hot metal, sweat, and liability waivers.',
        'm They call me Demon Destroyer for a reason.',
        'y Because you destroy demons?',
        'm Because I destroy expectations. And sometimes demons. And once a buffet.',
        'play sound boom_crash with volume 75',
        'The floor explodes.',
        'show character m unhappy at bigLeft with fadeIn', // EXPRESSION: Molly unhappy — swap in molly_unhappy.png when drawn.
        'Kezavaldraak: FOOLISH DEMONS! Your games have awakened Kezavaldraak from volcanic slumber!',
        'm Well, well, if it is not my oldest frenemy.',
        'y You know him?',
        'm I owe him money. Or he owes me money. We disagree loudly.',
        { Choice: {
            Dialog: 'Help Molly?',
            TrashTalk: { Text: 'Trash-talk Kezavaldraak.', Do: 'jump MollyTrashTalk' },
            Support: { Text: 'Support Molly directly.', Do: 'jump MollySupport' }
        }}
    ],
    'MollyTrashTalk': [changeVar('mollyAffection', 1), 'show character m normal at bigLeft with fadeIn', 'y Hey, gecko-breath! Didn\'t your pit momma teach you not to make a scene on date night?', 'm That was disgusting. I loved every syllable.', 'jump MollyEnd'],
    'MollySupport': [changeVar('mollyAffection', 2), 'show character m normal at bigLeft with fadeIn', 'y Molly\'s got this. I am just here to witness greatness and maybe hold her hair.', 'm Ohhh, sweet emotional support with a side of violence. My favorite combo meal.', 'jump MollyEnd'],
    'MollyEnd': ['The fight becomes less a battle and more a wrestling pay-per-view with property damage.', 'm Say my name, ugly!', 'Kezavaldraak: Demon...Destroyer...', 'm That\'s right!', 'play sound boom_crash with volume 75', 'With one final impossible suplex, Molly sends Kezavaldraak crashing into the target wall. The axes spell out: DATE NIGHT.', 'Molly stumbles, laughing, then nearly collapses into your arms.',
        'show character m happy at bigLeft with fadeIn', /* EXPRESSION: Molly happy — swap in molly_happy.png when drawn. */ 'y I got you.', 'm Heh. Fancy meeting you in the smoldering ruins of our devastatingly romantic date night.', 'For once, her voice is quiet.', 'm You do not think I am too much?', 'y Molly, we are in Hell. Too much is the dress code.', 'm Good. Because next time I am bringing fireworks.', 'jump BigD_Message'],

    'BigD_Message': [
        'clear',
        hideHPhoneUI(),
        'stop music dateLily',
        'stop music dateLucy',
        'stop music dateSam',
        'stop music dateBelle',
        'stop music dateMolly',
        'show scene #000000 with fadeIn',
        'By the time you get back to your room, Hell feels less impossible and more like a bad neighborhood you are somehow already learning to navigate.',
        'y Day one. Dead. Dating. Bureaucratically unstable.',
        'play sound buzz with volume 75',
        'y *BUZZ*',
        showHPhoneUI('center-unknown'),
        'Unknown: You made an impression.',
        'y Stop doing that.',
        'Unknown: I would, but then who would encourage your worst instincts?',
        'y What do you want?',
        'Unknown: For now? Keep meeting them. Lucy, Lily, Sam, Belle, Molly. Each one thinks they are studying you.',
        'Unknown: None of them realize what you are teaching them.',
        'y And what am I?',
        'Unknown: Potential.',
        'Unknown: Goodnight, kid.',
        'play sound msg_delete with volume 70',
        'The message deletes itself.',
        hideHPhoneUI(),
        'y Kid?',
        'For one second, the room feels colder than Hell should be.',
        'Somewhere far below, or above, or behind the world, someone laughs.',
        'centered Day 1 Complete',
        'centered Thank you for playing the demo! Follow me @trismegistusart for updates!',
        'stop music nightText',
        resetDailyActivities(),
        'end'
    ]
});











