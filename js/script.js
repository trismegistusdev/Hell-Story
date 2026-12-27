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
    activeItemName: '', activeItemBuffs: {}, dailyShopItems: []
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
                    overlay.innerHTML = `
                        <div class="hell-story-chaos__road"></div>
                        <div class="hell-story-chaos__car"></div>
                        <div class="hell-story-chaos__main"></div>
                        <div class="hell-story-chaos__fx"></div>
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
                        <div class="hell-story-logo-sting__embers"></div>
                        <div class="hell-story-logo-sting__seal"></div>
                        <img class="hell-story-logo-sting__logo" src="assets/images/hellstorylogo.jpg" alt="Hell Story">
                        <div class="hell-story-logo-sting__subtitle">A DEMON DATING SIM</div>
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
    document.body.classList.remove('hell-story-center-phone-open');
}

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
                const centerMeta = CENTER_HPHONE_META[mode];

                if (centerMeta) {
                    phone.className = `hell-story-hphone hell-story-hphone--center hell-story-hphone--${mode}`;
                    const centerThreads = [
                        { label: 'Unknown', active: mode === 'center-unknown' || mode === 'center-messages' },
                        { label: 'HELL SQUAD', active: mode === 'center-group' },
                        { label: 'Agenda-666', active: false }
                    ];
                    const threadBarMarkup = centerThreads.map((thread) => `
                        <div class="hell-story-hphone__thread-pill${thread.active ? ' hell-story-hphone__thread-pill--active' : ''}">
                            ${thread.label}
                        </div>
                    `).join('');

                    const centerBodyMarkup = mode === 'center-socials'
                        ? `
                            <div class="hell-story-hphone__socials-body">
                                <!-- Blank Hell Socials image slot: insert feed artwork or photo here later -->
                                <div class="hell-story-hphone__socials-canvas" aria-label="Hell Socials feed image placeholder"></div>
                                <div id="hell-story-hphone-live-caption" class="hell-story-hphone__caption"></div>
                            </div>
                        `
                        : `
                            <div class="hell-story-hphone__text-ui hell-story-hphone__text-ui--center">
                                <section class="hell-story-hphone__thread-bar">
                                    ${threadBarMarkup}
                                </section>
                                <section id="hell-story-hphone-live-chat" class="hell-story-hphone__chat" data-thread="${centerMeta.thread}">
                                    <div class="hell-story-hphone__system-pill">${centerMeta.banner}</div>
                                </section>
                            </div>
                        `;

                    phone.innerHTML = `
                        <div class="hell-story-hphone__bezel">
                            <div class="hphone-device__top">
                                <div class="hphone-device__earpiece"><span class="hphone-device__camera"></span></div>
                                <div class="hphone-device__status">
                                    <span>HELL LLC · 666G</span>
                                    <span>66%</span>
                                </div>
                                <div class="hphone-device__header">
                                    <div class="hphone-device__sigil"></div>
                                    <div class="hphone-device__title-wrap">
                                        <div class="hphone-device__title">${centerMeta.title}</div>
                                        <div class="hphone-device__subtitle">${centerMeta.subtitle}</div>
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
    'HPhoneMessages': [showHPhoneUI('center-messages'), 'Unknown: Enjoying orientation?', 'y Absolutely not.', 'Unknown: Good. Honest answers are rare down here.', 'jump HPhone'],
    'HPhoneSocials': [showHPhoneUI('center-socials'), 'y Hell social media is just thirst traps and municipal warnings.', 'y Somewhere in the feed, Molly has already posted about tonight.', 'jump HPhone'],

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
        'stop music nightText',
        resetDailyActivities(),
        'end'
    ]
});











