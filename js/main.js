'use strict';

/* global Monogatari */
/* global monogatari */

const { $_ready } = Monogatari;

/**
 * While a character line is on screen, Monogatari's Dialog action adds the
 * `focus` class to that speaker's sprite (`[data-character="li"]`, etc.).
 * We mark the root so style/main.css can apply a speaking hint (brightness pulse)
 * when the player has not asked the OS for reduced motion.
 */
function initSpeakingSpriteBounce() {
  const host = document.getElementById('monogatari');
  let currentSpeaker = null;
  const speakerTimers = new WeakMap();

  if (!host) {
    return () => {};
  }

  host.classList.add('hell-story-speaking-bounce-enabled');

  function bounceSpeakingSprite(sprite) {
    const prevTimer = speakerTimers.get(sprite);
    if (prevTimer) {
      window.clearTimeout(prevTimer);
    }
    sprite.classList.remove('hell-story-speaking-bounce');
    // Force reflow only when retriggering the animation on the same node.
    void sprite.offsetWidth;
    sprite.classList.add('hell-story-speaking-bounce');

    const timer = window.setTimeout(() => {
      sprite.classList.remove('hell-story-speaking-bounce');
      speakerTimers.delete(sprite);
    }, 650);
    speakerTimers.set(sprite, timer);
  }

  function refreshSpeakingSprite() {
    const speaker = host.querySelector('[data-screen="game"] [data-character].focus');

    if (speaker && speaker !== currentSpeaker) {
      currentSpeaker = speaker;
      bounceSpeakingSprite(speaker);
    } else if (!speaker) {
      currentSpeaker = null;
    }
  }

  refreshSpeakingSprite();
  return refreshSpeakingSprite;
}

/**
 * Core HUD rows (stats, money, stamina). Shown only after stat allocation (storage.completedStatSpread).
 * Demon affection rows live in GAMEPLAY_HUD_AFFECTION_ROWS → separate <ul> for easy display:none.
 */
const GAMEPLAY_HUD_CORE_ROWS = [
  { key: 'STRENGTH', label: 'STR' },
  { key: 'DEXTERITY', label: 'DEX' },
  { key: 'CONSTITUTION', label: 'CON' },
  { key: 'INTELLIGENCE', label: 'INT' },
  { key: 'WISDOM', label: 'WIS' },
  { key: 'RIZZ', label: 'RIZZ' },
  { key: 'money', label: 'MONEY' },
  { key: 'dayStamina', label: 'STAMINA' }
];

const GAMEPLAY_HUD_AFFECTION_ROWS = [
  { key: 'lilyAffection', label: 'LILY' },
  { key: 'lucyAffection', label: 'LUCY' },
  { key: 'samAffection', label: 'SAM' },
  { key: 'belleAffection', label: 'BELLE' },
  { key: 'mollyAffection', label: 'MOLLY' }
];

function isGameScreenActive() {
  return Boolean(document.querySelector('#monogatari [data-screen="game"].active'));
}

function isStatSpreadComplete(storage) {
  if (!storage) {
    return false;
  }
  if (storage.completedStatSpread === true) {
    return true;
  }
  const keys = ['STRENGTH', 'DEXTERITY', 'CONSTITUTION', 'INTELLIGENCE', 'WISDOM', 'RIZZ'];
  const bonusPoints = keys.reduce((acc, k) => acc + Math.max(0, (Number(storage[k]) || 1) - 1), 0);
  return bonusPoints >= 10;
}

function formatHudValue(value) {
  if (value === null || value === undefined) {
    return '—';
  }
  if (typeof value === 'boolean') {
    return value ? 'Y' : 'N';
  }
  if (typeof value === 'object') {
    return '…';
  }
  return String(value);
}

function fillHudList(ul, rows, storage) {
  if (!ul) {
    return;
  }
  ul.textContent = '';
  for (const row of rows) {
    const li = document.createElement('li');
    li.className = 'gameplay-stats-hud__row';
    const label = document.createElement('span');
    label.className = 'gameplay-stats-hud__label';
    label.textContent = row.label;
    const value = document.createElement('span');
    value.className = 'gameplay-stats-hud__value';
    value.textContent = formatHudValue(storage[row.key]);
    li.appendChild(label);
    li.appendChild(value);
    ul.appendChild(li);
  }
}

let lastHudSnapshot = '';

function buildHudSnapshot(visible, name, storage) {
  if (!visible) {
    return 'hidden';
  }
  const core = GAMEPLAY_HUD_CORE_ROWS.map((row) => formatHudValue(storage[row.key])).join('|');
  const aff = GAMEPLAY_HUD_AFFECTION_ROWS.map((row) => formatHudValue(storage[row.key])).join('|');
  return `${name}::${core}::${aff}`;
}

function refreshGameplayStatsHud() {
  const root = document.getElementById('gameplay-stats-hud');
  const listCore = document.getElementById('gameplay-stats-hud-core');
  const listAffection = document.getElementById('gameplay-stats-hud-affection');
  if (!root || !listCore || !listAffection || typeof monogatari === 'undefined' || typeof monogatari.storage !== 'function') {
    return;
  }

  const storage = monogatari.storage();
  const onGame = isGameScreenActive();
  const spreadDone = isStatSpreadComplete(storage);
  const visible = onGame && spreadDone;
  const name = storage.player && typeof storage.player === 'object' ? String(storage.player.name || '') : '';
  const snapshot = buildHudSnapshot(visible, name, storage);

  if (snapshot === lastHudSnapshot) {
    return;
  }
  lastHudSnapshot = snapshot;

  root.classList.toggle('gameplay-stats-hud--hidden', !visible);
  root.setAttribute('aria-hidden', visible ? 'false' : 'true');
  if (!visible) {
    return;
  }

  const title = root.querySelector('.gameplay-stats-hud__title');
  if (title) {
    title.textContent = name ? `Status · ${name}` : 'Status';
  }

  fillHudList(listCore, GAMEPLAY_HUD_CORE_ROWS, storage);
  fillHudList(listAffection, GAMEPLAY_HUD_AFFECTION_ROWS, storage);
}

const storageListeners = [];

function getHPhoneDevilHardwareMarkup() {
  return `
    <svg class="hell-story-hphone__horns" viewBox="0 0 360 76" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M 38 75 C 14 55, 10 24, 34 6 C 31 30, 46 50, 76 75 Z" fill="#23060a" stroke="#ff4d56" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 38 70 C 22 52, 18 30, 33 13 C 30 33, 41 50, 62 70 Z" fill="#a81018" opacity="0.72"/>
      <path d="M 322 75 C 346 55, 350 24, 326 6 C 329 30, 314 50, 284 75 Z" fill="#23060a" stroke="#ff4d56" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 322 70 C 338 52, 342 30, 327 13 C 330 33, 319 50, 298 70 Z" fill="#a81018" opacity="0.72"/>
    </svg>
    <svg class="hell-story-hphone__tail" viewBox="0 0 110 120" aria-hidden="true" focusable="false">
      <path d="M 2 98 C 30 98, 52 84, 58 60 C 64 38, 78 30, 86 35" fill="none" stroke="#180508" stroke-width="11" stroke-linecap="round"/>
      <path d="M 2 98 C 30 98, 52 84, 58 60 C 64 38, 78 30, 86 35" fill="none" stroke="#ff4852" stroke-width="5" stroke-linecap="round"/>
      <path d="M 73 20 L 106 32 L 84 56 L 85 38 Z" fill="#cf171f" stroke="#ff666e" stroke-width="2.6" stroke-linejoin="round"/>
    </svg>
  `;
}

window.getHPhoneDevilHardwareMarkup = getHPhoneDevilHardwareMarkup;

function decorateHPhoneDeviceModal() {
  const container = document.querySelector('#monogatari [data-screen="game"] choice-container.hell-story-hphone-device');
  if (!container) {
    return;
  }
  const wrapper = container.querySelector('[data-content="wrapper"]');
  if (!wrapper || container.querySelector('.hphone-device__top')) {
    return;
  }

  container.insertAdjacentHTML('afterbegin', getHPhoneDevilHardwareMarkup());

  const isShop = container.classList.contains('hell-story-hphone-device--shop');
  const storage = typeof monogatari !== 'undefined' && typeof monogatari.storage === 'function' ? monogatari.storage() : {};
  const souls = storage.money ?? 0;
  const blocks = storage.dayStamina ?? 0;
  const buff = storage.activeItemName ? String(storage.activeItemName) : '';
  const playerName = storage.player && storage.player.name ? String(storage.player.name) : 'Soul';

  const topChrome = document.createElement('div');
  topChrome.className = 'hphone-device__top';

  const speakerBar = document.createElement('div');
  speakerBar.className = 'hphone-device__earpiece';
  const cameraDot = document.createElement('span');
  cameraDot.className = 'hphone-device__camera';
  speakerBar.appendChild(cameraDot);

  const statusRow = document.createElement('div');
  statusRow.className = 'hphone-device__status';
  const carrier = document.createElement('span');
  carrier.textContent = 'HELL LLC · 666G';
  const battery = document.createElement('span');
  battery.textContent = '66%';
  statusRow.appendChild(carrier);
  statusRow.appendChild(battery);

  const header = document.createElement('div');
  header.className = 'hphone-device__header';
  const sigil = document.createElement('div');
  sigil.className = 'hphone-device__sigil';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'hphone-device__title-wrap';
  const title = document.createElement('div');
  title.className = 'hphone-device__title';
  title.textContent = isShop ? 'HELL-MAZON' : 'H-PHONE';
  const sub = document.createElement('div');
  sub.className = 'hphone-device__subtitle';
  sub.textContent = isShop ? 'SPIRITUALLY BINDING CART' : `INFERNO OS · ${playerName}`;
  titleWrap.appendChild(title);
  titleWrap.appendChild(sub);
  header.appendChild(sigil);
  header.appendChild(titleWrap);

  const telemetry = document.createElement('div');
  telemetry.className = 'hphone-device__telemetry';
  const soulsSpan = document.createElement('span');
  soulsSpan.textContent = `${souls} Souls`;
  const blocksSpan = document.createElement('span');
  blocksSpan.textContent = isShop ? '1 Daily Deal' : `${blocks} Blocks`;
  telemetry.appendChild(soulsSpan);
  telemetry.appendChild(blocksSpan);

  topChrome.appendChild(speakerBar);
  topChrome.appendChild(statusRow);
  topChrome.appendChild(header);
  topChrome.appendChild(telemetry);

  if (buff) {
    const buffTag = document.createElement('div');
    buffTag.className = 'hphone-device__buff';
    buffTag.textContent = `Active Buff: ${buff}`;
    topChrome.appendChild(buffTag);
  }

  const bottomChrome = document.createElement('div');
  bottomChrome.className = 'hphone-device__bottom';
  const homeBar = document.createElement('div');
  homeBar.className = 'hphone-device__homebar';
  bottomChrome.appendChild(homeBar);

  container.insertBefore(topChrome, wrapper);
  container.appendChild(bottomChrome);
}

function syncCustomOverlays() {
  const onGame = isGameScreenActive();
  const onMain = Boolean(document.querySelector('#monogatari [data-screen="main"].active'));
  const logOpen = Boolean(document.querySelector('#monogatari dialog-log.active, #monogatari [data-component="dialog-log"].active'));

  if (onMain) {
    document.getElementById('hell-story-hphone')?.remove();
    document.querySelectorAll('.hell-story-hphone, .hell-story-chaos-overlay, .hell-story-logo-sting, #stat-allocation-overlay').forEach((el) => el.remove());
    document.body.classList.remove('hell-story-center-phone-open', 'hell-story-device-open', 'hell-story-any-phone-open', 'hell-story-received-phone-open');
    return;
  }

  decorateHPhoneDeviceModal();

  const phone = document.getElementById('hell-story-hphone');
  if (phone) {
    phone.style.display = onGame && !logOpen ? '' : 'none';
  }
  const centerPhoneOpen = Boolean(phone && phone.classList.contains('hell-story-hphone--center') && onGame && !logOpen);
  const receivedPhoneOpen = Boolean(phone && phone.dataset.hphoneMode === 'received' && onGame && !logOpen);
  const deviceModalOpen = Boolean(
    onGame && !logOpen && document.querySelector('#monogatari [data-screen="game"].active choice-container.hell-story-hphone-device')
  );
  const anyPhoneOpen = Boolean((phone && onGame && !logOpen) || deviceModalOpen);

  document.body.classList.toggle('hell-story-center-phone-open', centerPhoneOpen);
  document.body.classList.toggle('hell-story-received-phone-open', receivedPhoneOpen);
  document.body.classList.toggle('hell-story-device-open', deviceModalOpen);
  document.body.classList.toggle('hell-story-any-phone-open', anyPhoneOpen);
}

function initGameplayStatsHud(onUiSyncCallbacks = []) {
  const originalStorage = monogatari.storage;
  monogatari.storage = function patchedStorage(...args) {
    const result = originalStorage.apply(this, args);
    if (args.length > 0) {
      refreshGameplayStatsHud();
      for (const listener of storageListeners) {
        listener();
      }
    }
    return result;
  };

  const runUiSync = () => {
    refreshGameplayStatsHud();
    syncCustomOverlays();
    for (const cb of onUiSyncCallbacks) {
      if (typeof cb === 'function') {
        cb();
      }
    }
  };

  runUiSync();
  window.setInterval(() => {
    refreshGameplayStatsHud();
    syncCustomOverlays();
    checkLabelAutoSave(); // autosave check (see SAVE / LOAD FIXES + AUTOSAVE)
  }, 1000);

  const host = document.getElementById('monogatari');
  if (host) {
    let rafPending = false;
    const scheduleUiSync = () => {
      if (rafPending) {
        return;
      }
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        runUiSync();
      });
    };

    const mo = new MutationObserver(scheduleUiSync);
    mo.observe(host, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

    // The old click handler here removed the phone when a load slot was clicked. It could run
    // after the load had already finished and wipe the restored phone, so the cleanup now
    // happens in the didLoadGame hook (restoreHPhoneState) instead.
  }
}

function getDialogSettings() {
  const cfg = window.HELL_STORY_DIALOG_SETTINGS || {};
  const voices = cfg.voices || {};
  const narratorVoice = voices.narrator || {
    file: 'blip_narrator.wav',
    basePitch: 0.94,
    pitchVariance: 0.06,
    volume: 0.55
  };
  return {
    blipEnabled: cfg.blipEnabled !== false,
    blipVolume: Number.isFinite(Number(cfg.blipVolume)) ? Number(cfg.blipVolume) : 0.45,
    commaPauseMs: Number.isFinite(Number(cfg.commaPauseMs)) ? Math.max(0, Number(cfg.commaPauseMs)) : 180,
    periodPauseMs: Number.isFinite(Number(cfg.periodPauseMs)) ? Math.max(0, Number(cfg.periodPauseMs)) : 320,
    voices: { ...voices, narrator: narratorVoice },
    prefixVoices: cfg.prefixVoices || { 'Unknown:': 'unknown' }
  };
}

function getConfiguredTextSpeed() {
  const val = Number(window.DIALOG_TEXT_SPEED);
  return Number.isFinite(val) ? Math.max(0, val) : 48;
}

function getCurrentTypeSpeed() {
  const typedCfg = typeof monogatari !== 'undefined' && typeof monogatari.global === 'function'
    ? monogatari.global('typedConfiguration')
    : null;
  if (typedCfg && Number.isFinite(Number(typedCfg.typeSpeed))) {
    return Math.max(0, Number(typedCfg.typeSpeed));
  }
  return getConfiguredTextSpeed();
}

function syncConfiguredTextSpeed() {
  if (typeof monogatari === 'undefined' || typeof monogatari.global !== 'function') {
    return;
  }
  const configured = getConfiguredTextSpeed();
  const typedCfg = monogatari.global('typedConfiguration');
  const storageKey = 'hell_story_configured_text_speed';
  let lastConfigured = null;
  try {
    lastConfigured = window.localStorage.getItem(storageKey);
  } catch {
    lastConfigured = null;
  }

  if (lastConfigured !== String(configured)) {
    const sliderVal = Math.max(0, Math.min(49, configured));
    monogatari.preference('TextSpeed', sliderVal);
    if (typedCfg) {
      typedCfg.typeSpeed = configured;
    }
    try {
      window.localStorage.setItem(storageKey, String(configured));
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  } else if (typedCfg) {
    const prefSpeed = Number(monogatari.preference('TextSpeed'));
    if (configured > 49 && prefSpeed === 49) {
      typedCfg.typeSpeed = configured;
    } else if (Number.isFinite(prefSpeed)) {
      typedCfg.typeSpeed = Math.max(0, prefSpeed);
    }
  }
}

const TYPED_TAG_STICKY_RE = /\{(?:pause|speed):\d+\}/y;
const HTML_ENTITY_STICKY_RE = /&[a-zA-Z0-9#]+;/y;

function hasTrailingVisibleText(str, fromIndex) {
  let i = fromIndex;
  while (i < str.length) {
    const ch = str[i];
    if (ch === '<') {
      const close = str.indexOf('>', i);
      if (close === -1) break;
      i = close + 1;
      continue;
    }
    if (ch === '{') {
      TYPED_TAG_STICKY_RE.lastIndex = i;
      const tag = TYPED_TAG_STICKY_RE.exec(str);
      if (tag) {
        i += tag[0].length;
        continue;
      }
    }
    if (!/[\s"'”’)\]]/.test(ch)) {
      return true;
    }
    i++;
  }
  return false;
}

function injectPunctuationPauses(htmlString, commaPauseMs, periodPauseMs) {
  if (!htmlString || (commaPauseMs <= 0 && periodPauseMs <= 0)) {
    return htmlString;
  }

  let out = '';
  let i = 0;

  while (i < htmlString.length) {
    const ch = htmlString[i];

    // Preserve HTML tags untouched.
    if (ch === '<') {
      const close = htmlString.indexOf('>', i);
      if (close !== -1) {
        out += htmlString.slice(i, close + 1);
        i = close + 1;
        continue;
      }
    }

    // Preserve Monogatari/Typed inline {pause:N} and {speed:N} tags untouched.
    if (ch === '{') {
      TYPED_TAG_STICKY_RE.lastIndex = i;
      const tag = TYPED_TAG_STICKY_RE.exec(htmlString);
      if (tag) {
        out += tag[0];
        i += tag[0].length;
        continue;
      }
    }

    // Preserve HTML entities untouched.
    if (ch === '&') {
      HTML_ENTITY_STICKY_RE.lastIndex = i;
      const ent = HTML_ENTITY_STICKY_RE.exec(htmlString);
      if (ent) {
        out += ent[0];
        i += ent[0].length;
        continue;
      }
    }

    // Pause once after runs of ., ?, ! when more visible text follows.
    if ((ch === '.' || ch === '?' || ch === '!') && periodPauseMs > 0) {
      let end = i + 1;
      while (end < htmlString.length && (htmlString[end] === '.' || htmlString[end] === '?' || htmlString[end] === '!')) {
        end++;
      }
      out += htmlString.slice(i, end);
      if (hasTrailingVisibleText(htmlString, end)) {
        // Monogatari's bundled Typed.js deletes 1 extra char after {pause:N} (a = 1 + tag.length);
        // pad with a space (or U+200B if no space follows) so the real next character isn't eaten.
        const pad = htmlString[end] === ' ' ? ' ' : '\u200B';
        out += `{pause:${Math.round(periodPauseMs)}}${pad}`;
      }
      i = end;
      continue;
    }

    // Pause after commas (skip numeric separators like 1,000) when more visible text follows.
    if (ch === ',' && commaPauseMs > 0) {
      const prevIsDigit = i > 0 && /\d/.test(htmlString[i - 1]);
      const nextIsDigit = i + 1 < htmlString.length && /\d/.test(htmlString[i + 1]);
      out += ch;
      if (!(prevIsDigit && nextIsDigit) && hasTrailingVisibleText(htmlString, i + 1)) {
        const pad = htmlString[i + 1] === ' ' ? ' ' : '\u200B';
        out += `{pause:${Math.round(commaPauseMs)}}${pad}`;
      }
      i++;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

function stripHtmlTags(html) {
  return String(html || '').replace(/<[^>]*>/g, '').replace(/\{(?:pause|speed):\d+\}/g, '');
}

function resolveSpeakerVoiceKey(speakerId, plainHtml) {
  const settings = getDialogSettings();
  const voices = settings.voices;

  if (speakerId && speakerId !== 'narrator' && speakerId !== 'centered') {
    const voice = voices[speakerId];
    return voice && voice.file ? speakerId : 'narrator';
  }

  if (speakerId === 'centered') {
    const voice = voices.centered;
    return voice && voice.file ? 'centered' : 'narrator';
  }

  const text = stripHtmlTags(plainHtml).trimStart();
  const lower = text.toLowerCase();
  for (const [prefix, targetKey] of Object.entries(settings.prefixVoices)) {
    if (lower.startsWith(prefix.toLowerCase())) {
      const voice = voices[targetKey];
      return voice && voice.file ? targetKey : 'narrator';
    }
  }

  return 'narrator';
}

let sharedAudioState = null;

function getSharedAudioEngine() {
  if (sharedAudioState) {
    return sharedAudioState;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = AudioCtx ? new AudioCtx() : null;
  const masterGain = ctx ? ctx.createGain() : null;
  if (ctx && masterGain) {
    masterGain.gain.value = 1;
    masterGain.connect(ctx.destination);
  }

  const unlockAudio = () => {
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  };
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAudio, { capture: true, passive: true });

  sharedAudioState = { ctx, masterGain, unlockAudio };
  return sharedAudioState;
}

function getSoundPreferenceVolume() {
  const prefs = typeof monogatari !== 'undefined' && typeof monogatari.preferences === 'function'
    ? monogatari.preferences()
    : null;
  const raw = prefs && prefs.Volume && prefs.Volume.Sound !== undefined ? Number(prefs.Volume.Sound) : 1;
  return Number.isFinite(raw) ? Math.max(0, Math.min(1, raw)) : 1;
}

function createStatUiSfxEngine() {
  const { ctx, masterGain, unlockAudio } = getSharedAudioEngine();
  if (!ctx || !masterGain) {
    return { play: () => {} };
  }

  // Pre-build one short decaying noise buffer for crisp tactile switch transients.
  const noiseDurationSec = 0.024;
  const noiseLength = Math.max(1, Math.floor(ctx.sampleRate * noiseDurationSec));
  const noiseBuffer = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) {
    const env = Math.pow(1 - i / noiseLength, 2.2);
    channel[i] = (Math.random() * 2 - 1) * env;
  }

  // Pentatonic-spaced pitch ratios for stat levels 1..6 so allocating feels musical.
  const LEVEL_RATIOS = [0.92, 1.0, 1.0905, 1.1892, 1.3348, 1.4983];
  let lastHoverAt = 0;

  function scheduleTone({
    startTime,
    type = 'sine',
    freqStart,
    freqEnd = freqStart,
    duration = 0.09,
    attack = 0.004,
    gainPeak = 0.1,
    filterHz = 0
  }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freqStart), startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, gainPeak), startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    if (filterHz > 0) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterHz, startTime);
      osc.connect(filter);
      filter.connect(gain);
      osc.onended = () => {
        try {
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {
          // Ignore already-disconnected nodes.
        }
      };
    } else {
      osc.connect(gain);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          // Ignore already-disconnected nodes.
        }
      };
    }

    gain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  function scheduleMicroClick({ startTime, centerHz, q = 2.4, duration = 0.014, gainPeak = 0.08 }) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerHz, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0001, gainPeak), startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.onended = () => {
      try {
        src.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch {
        // Ignore already-disconnected nodes.
      }
    };
    src.start(startTime);
    src.stop(startTime + duration + 0.005);
  }

  function play(eventType, detail = {}) {
    const vol = getSoundPreferenceVolume();
    if (vol <= 0) {
      return;
    }

    unlockAudio();
    const now = ctx.currentTime + 0.002;
    const levelIdx = Math.max(0, Math.min(5, (Number(detail.statValue) || 1) - 1));
    const levelPitch = LEVEL_RATIOS[levelIdx];
    const jitter = 1 + (Math.random() * 2 - 1) * 0.014;

    if (eventType === 'hover') {
      const perfNow = performance.now();
      if (perfNow - lastHoverAt < 50) {
        return;
      }
      lastHoverAt = perfNow;
      scheduleMicroClick({ startTime: now, centerHz: 3900, q: 3.0, duration: 0.011, gainPeak: 0.032 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 940 * jitter, duration: 0.022, attack: 0.002, gainPeak: 0.018 * vol });
      return;
    }

    if (eventType === 'add') {
      const baseFreq = 493.88 * levelPitch * jitter; // B4 rising subtly up to F#5
      scheduleMicroClick({ startTime: now, centerHz: 3400, q: 2.2, duration: 0.014, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: baseFreq * 0.97, freqEnd: baseFreq * 1.02, duration: 0.095, attack: 0.003, gainPeak: 0.13 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: baseFreq * 2.0, freqEnd: baseFreq * 2.01, duration: 0.065, attack: 0.003, gainPeak: 0.038 * vol });
      return;
    }

    if (eventType === 'sub') {
      const baseFreq = 415.3 * levelPitch * jitter; // G#4 settling softly downward
      scheduleMicroClick({ startTime: now, centerHz: 1750, q: 2.0, duration: 0.013, gainPeak: 0.065 * vol });
      scheduleTone({ startTime: now, type: 'triangle', freqStart: baseFreq * 1.03, freqEnd: baseFreq * 0.94, duration: 0.08, attack: 0.003, gainPeak: 0.11 * vol, filterHz: 1900 });
      return;
    }

    if (eventType === 'ready') {
      // Soft glassy fifth shimmer once all 10 points are spent and Confirm unlocks.
      const t0 = now + 0.055;
      scheduleTone({ startTime: t0, type: 'sine', freqStart: 523.25, duration: 0.22, attack: 0.006, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: t0 + 0.055, type: 'sine', freqStart: 783.99, duration: 0.28, attack: 0.006, gainPeak: 0.09 * vol });
      scheduleTone({ startTime: t0 + 0.055, type: 'triangle', freqStart: 1046.5, duration: 0.19, attack: 0.008, gainPeak: 0.025 * vol, filterHz: 2200 });
      return;
    }

    if (eventType === 'confirm') {
      // Tactile seal: subtle sub weight + obsidian latch + warm harmonic resolve chord.
      scheduleMicroClick({ startTime: now, centerHz: 2400, q: 2.1, duration: 0.016, gainPeak: 0.09 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 132, freqEnd: 58, duration: 0.11, attack: 0.003, gainPeak: 0.16 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 440, duration: 0.30, attack: 0.006, gainPeak: 0.09 * vol });
      scheduleTone({ startTime: now + 0.028, type: 'sine', freqStart: 659.25, duration: 0.34, attack: 0.006, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: now + 0.056, type: 'triangle', freqStart: 880, duration: 0.36, attack: 0.008, gainPeak: 0.032 * vol, filterHz: 2400 });
      return;
    }

    if (eventType === 'menuStart') {
      scheduleMicroClick({ startTime: now, centerHz: 2700, q: 2.0, duration: 0.016, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 120, freqEnd: 62, duration: 0.12, attack: 0.004, gainPeak: 0.13 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 392 * jitter, duration: 0.28, attack: 0.006, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: now + 0.042, type: 'sine', freqStart: 587.33 * jitter, duration: 0.34, attack: 0.006, gainPeak: 0.08 * vol });
      return;
    }

    if (eventType === 'menuClick') {
      scheduleMicroClick({ startTime: now, centerHz: 3100, q: 2.3, duration: 0.013, gainPeak: 0.07 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 540 * jitter, freqEnd: 565 * jitter, duration: 0.07, attack: 0.003, gainPeak: 0.085 * vol });
      return;
    }

    if (eventType === 'menuBack') {
      scheduleMicroClick({ startTime: now, centerHz: 1850, q: 2.1, duration: 0.013, gainPeak: 0.06 * vol });
      scheduleTone({ startTime: now, type: 'triangle', freqStart: 470 * jitter, freqEnd: 350 * jitter, duration: 0.085, attack: 0.003, gainPeak: 0.085 * vol, filterHz: 1800 });
      return;
    }

    if (eventType === 'choice') {
      scheduleMicroClick({ startTime: now, centerHz: 3300, q: 2.4, duration: 0.013, gainPeak: 0.075 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 523.25 * jitter, freqEnd: 659.25 * jitter, duration: 0.11, attack: 0.004, gainPeak: 0.095 * vol });
      return;
    }

    if (eventType === 'dateSelect') {
      scheduleMicroClick({ startTime: now, centerHz: 2900, q: 2.2, duration: 0.014, gainPeak: 0.07 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 440 * jitter, duration: 0.22, attack: 0.006, gainPeak: 0.09 * vol });
      scheduleTone({ startTime: now + 0.036, type: 'sine', freqStart: 659.25 * jitter, duration: 0.28, attack: 0.006, gainPeak: 0.085 * vol });
      return;
    }

    if (eventType === 'quickTap') {
      scheduleMicroClick({ startTime: now, centerHz: 3800, q: 2.7, duration: 0.011, gainPeak: 0.055 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 720 * jitter, duration: 0.048, attack: 0.002, gainPeak: 0.055 * vol });
      return;
    }

    if (eventType === 'saveLoad') {
      scheduleMicroClick({ startTime: now, centerHz: 2500, q: 2.1, duration: 0.014, gainPeak: 0.08 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 440 * jitter, duration: 0.14, attack: 0.004, gainPeak: 0.085 * vol });
      scheduleTone({ startTime: now + 0.034, type: 'sine', freqStart: 554.37 * jitter, duration: 0.19, attack: 0.005, gainPeak: 0.075 * vol });
      return;
    }

    if (eventType === 'delete') {
      scheduleMicroClick({ startTime: now, centerHz: 1550, q: 1.9, duration: 0.014, gainPeak: 0.065 * vol });
      scheduleTone({ startTime: now, type: 'triangle', freqStart: 350 * jitter, freqEnd: 230 * jitter, duration: 0.11, attack: 0.003, gainPeak: 0.08 * vol, filterHz: 1400 });
      return;
    }

    if (eventType === 'hphoneOpen') {
      scheduleTone({ startTime: now, type: 'sine', freqStart: 698.46, duration: 0.075, attack: 0.004, gainPeak: 0.07 * vol });
      scheduleTone({ startTime: now + 0.052, type: 'sine', freqStart: 932.33, duration: 0.13, attack: 0.004, gainPeak: 0.065 * vol });
      return;
    }

    if (eventType === 'hphoneClose') {
      scheduleMicroClick({ startTime: now, centerHz: 2600, q: 2.4, duration: 0.012, gainPeak: 0.055 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 620, freqEnd: 415, duration: 0.08, attack: 0.003, gainPeak: 0.055 * vol });
      return;
    }

    if (eventType === 'hphoneTap') {
      scheduleMicroClick({ startTime: now, centerHz: 3900, q: 2.8, duration: 0.011, gainPeak: 0.065 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: 860 * jitter, duration: 0.055, attack: 0.002, gainPeak: 0.07 * vol });
      return;
    }

    if (eventType === 'sliderTick') {
      const perfNow = performance.now();
      if (perfNow - lastHoverAt < 60) {
        return;
      }
      lastHoverAt = perfNow;
      const ratio = Number.isFinite(Number(detail.ratio)) ? Math.max(0, Math.min(1, Number(detail.ratio))) : 0.5;
      const freq = (420 + ratio * 260) * jitter;
      scheduleMicroClick({ startTime: now, centerHz: 3200, q: 2.6, duration: 0.009, gainPeak: 0.032 * vol });
      scheduleTone({ startTime: now, type: 'sine', freqStart: freq, duration: 0.032, attack: 0.002, gainPeak: 0.035 * vol });
    }
  }

  return { play };
}

function initGlobalMenuSfx(uiSfx) {
  if (!uiSfx) {
    return;
  }

  const MENU_HOVER_SELECTOR = [
    '#monogatari [data-screen="main"] button',
    '#monogatari [data-component="choice-container"] button',
    '#monogatari [data-component="quick-menu"] button',
    '#monogatari [data-component="save-slot"]',
    '#monogatari [data-action="back"]',
    '#monogatari [data-action="dialog-log"]',
    '#monogatari alert-modal button',
    '#monogatari text-input button',
    '#hell-story-hphone .hell-story-hphone__app'
  ].join(', ');

  let lastHoveredEl = null;

  document.addEventListener('mouseover', (event) => {
    if (!event.isTrusted) {
      return;
    }
    const target = event.target.closest(MENU_HOVER_SELECTOR);
    if (!target || target.closest('#stat-allocation-overlay') || target.disabled || target === lastHoveredEl) {
      return;
    }
    lastHoveredEl = target;
    uiSfx.play('hover');
  });

  document.addEventListener('mouseout', (event) => {
    if (lastHoveredEl && !lastHoveredEl.contains(event.relatedTarget)) {
      lastHoveredEl = null;
    }
  });

  document.addEventListener('click', (event) => {
    if (!event.isTrusted) {
      return;
    }
    if (event.target.closest('#stat-allocation-overlay')) {
      return;
    }

    const hphoneApp = event.target.closest('#hell-story-hphone .hell-story-hphone__app');
    if (hphoneApp) {
      uiSfx.play('hphoneTap');
      return;
    }

    const deleteBtn = event.target.closest('#monogatari [data-component="save-slot"] [data-delete]');
    if (deleteBtn) {
      uiSfx.play('delete');
      return;
    }

    const saveSlot = event.target.closest('#monogatari [data-component="save-slot"]');
    if (saveSlot) {
      uiSfx.play('saveLoad');
      return;
    }

    const choiceBtn = event.target.closest('#monogatari [data-component="choice-container"] button[data-choice]');
    if (choiceBtn) {
      const doTarget = choiceBtn.dataset.do || '';
      if (choiceBtn.closest('.hell-story-hphone-device')) {
        uiSfx.play(doTarget.includes('HPhoneClose') ? 'hphoneClose' : 'hphoneTap');
      } else {
        uiSfx.play(/Date(?:Lily|Lucy|Sam|Belle|Molly)1/.test(doTarget) ? 'dateSelect' : 'choice');
      }
      return;
    }

    const quickBtn = event.target.closest('#monogatari [data-component="quick-menu"] button');
    if (quickBtn) {
      uiSfx.play(quickBtn.dataset.action === 'end' ? 'menuBack' : 'quickTap');
      return;
    }

    const mainBtn = event.target.closest('#monogatari [data-screen="main"] button');
    if (mainBtn && !mainBtn.disabled) {
      uiSfx.play(mainBtn.dataset.action === 'start' ? 'menuStart' : 'menuClick');
      return;
    }

    const backBtn = event.target.closest('#monogatari [data-action="back"], #monogatari dialog-log button[data-action="dialog-log"]');
    if (backBtn) {
      uiSfx.play('menuBack');
      return;
    }

    const alertBtn = event.target.closest('#monogatari alert-modal button, #monogatari message-modal button, #monogatari text-input button');
    if (alertBtn && !alertBtn.disabled) {
      const listener = (alertBtn.dataset.listener || '').toLowerCase();
      uiSfx.play(listener.includes('dismiss') ? 'menuBack' : 'menuClick');
      return;
    }

    const genericBtn = event.target.closest('#monogatari [data-screen]:not([data-screen="game"]) button');
    if (genericBtn && !genericBtn.disabled) {
      uiSfx.play('menuClick');
    }
  }, true);

  document.addEventListener('change', (event) => {
    if (!event.isTrusted) {
      return;
    }
    if (event.target.matches('#monogatari settings-screen select')) {
      uiSfx.play('menuClick');
    }
  });

  document.addEventListener('input', (event) => {
    if (!event.isTrusted) {
      return;
    }
    const range = event.target.closest('#monogatari settings-screen input[type="range"]');
    if (range) {
      const min = Number(range.min) || 0;
      const max = Number(range.max) || 100;
      const val = Number(range.value) || 0;
      const ratio = max > min ? (val - min) / (max - min) : 0.5;
      uiSfx.play('sliderTick', { ratio });
    }
  });
}

function createBlipAudioEngine() {
  const settings = getDialogSettings();
  const assetsPath = monogatari.setting('AssetsPath') || { root: 'assets', sounds: 'sounds' };
  const soundBaseUrl = `${assetsPath.root || 'assets'}/${assetsPath.sounds || 'sounds'}/`;
  const { ctx, masterGain } = getSharedAudioEngine();

  const bufferCache = new Map();
  const htmlPool = new Map();
  const poolIndex = new Map();
  const activeSources = new Set();
  const activeHtmlAudios = new Set();

  const narratorFile = (settings.voices.narrator && settings.voices.narrator.file) || 'blip_narrator.wav';
  const filesToPreload = new Set([narratorFile]);
  for (const voice of Object.values(settings.voices)) {
    if (voice && voice.file) {
      filesToPreload.add(voice.file);
    }
  }

  for (const file of filesToPreload) {
    const url = `${soundBaseUrl}${file}`;

    // Fixed fallback pool of preloaded Audio elements (never created per letter).
    const pair = [new Audio(url), new Audio(url)];
    for (const audio of pair) {
      audio.preload = 'auto';
      if ('preservesPitch' in audio) {
        audio.preservesPitch = false;
      }
      audio.load();
    }
    htmlPool.set(file, pair);
    poolIndex.set(file, 0);

    if (ctx && window.location.protocol !== 'file:') {
      window.fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((arr) => ctx.decodeAudioData(arr))
        .then((decoded) => {
          bufferCache.set(file, decoded);
        })
        .catch(() => {
          // Missing/unfetchable files fall back to narrator or HTMLAudio pool.
        });
    }
  }

  function stopAll() {
    for (const src of activeSources) {
      try {
        src.stop(0);
        src.disconnect();
      } catch {
        // Ignore already-stopped nodes.
      }
    }
    activeSources.clear();

    for (const audio of activeHtmlAudios) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // Ignore audio reset errors.
      }
    }
    activeHtmlAudios.clear();
  }

  function play(speakerKey) {
    const liveSettings = getDialogSettings();
    if (!liveSettings.blipEnabled) {
      return;
    }

    const prefs = monogatari.preferences ? monogatari.preferences() : null;
    const soundPref = prefs && prefs.Volume && prefs.Volume.Sound !== undefined ? Number(prefs.Volume.Sound) : 1;
    const voice = liveSettings.voices[speakerKey] || liveSettings.voices.narrator;
    const fallbackFile = liveSettings.voices.narrator.file || 'blip_narrator.wav';
    const rawFile = (voice && voice.file) || fallbackFile;

    const vol = Math.max(0, Math.min(1, soundPref * liveSettings.blipVolume * (voice && voice.volume !== undefined ? Number(voice.volume) : 1)));
    if (vol <= 0) {
      return;
    }

    const basePitch = Number.isFinite(Number(voice?.basePitch)) ? Number(voice.basePitch) : 1.0;
    const variance = Number.isFinite(Number(voice?.pitchVariance)) ? Math.max(0, Number(voice.pitchVariance)) : 0.08;
    const pitch = Math.max(0.5, Math.min(2.0, basePitch * (1 + (Math.random() * 2 - 1) * variance)));

    stopAll();

    if (ctx && ctx.state === 'running') {
      const buffer = bufferCache.get(rawFile) || bufferCache.get(fallbackFile);
      if (buffer) {
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buffer;
        src.playbackRate.value = pitch;
        gain.gain.value = vol;
        src.connect(gain);
        gain.connect(masterGain);
        activeSources.add(src);
        src.onended = () => {
          activeSources.delete(src);
          try {
            src.disconnect();
            gain.disconnect();
          } catch {
            // Ignore cleanup errors.
          }
        };
        src.start(0);
        return;
      }
    }

    const pool = htmlPool.get(rawFile) || htmlPool.get(fallbackFile);
    if (!pool || !pool.length) {
      return;
    }
    const idx = poolIndex.get(rawFile) || 0;
    poolIndex.set(rawFile, (idx + 1) % pool.length);
    const audio = pool[idx];
    audio.volume = vol;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = false;
    }
    audio.playbackRate = pitch;
    audio.currentTime = 0;
    activeHtmlAudios.add(audio);
    audio.onended = () => activeHtmlAudios.delete(audio);
    audio.play().catch(() => {
      activeHtmlAudios.delete(audio);
    });
  }

  return { play, stopAll };
}

function pushHPhoneLiveMessage(speakerId, rawHtml) {
  const caption = document.getElementById('hell-story-hphone-live-caption');
  if (caption) {
    const captionText = stripHtmlTags(rawHtml).trim();
    if (captionText) {
      caption.textContent = speakerId === 'y' ? `You: ${captionText}` : captionText;
    }
    return;
  }

  const chat = document.getElementById('hell-story-hphone-live-chat');
  if (!chat) {
    return;
  }
  const text = stripHtmlTags(rawHtml).trim();
  if (!text) {
    return;
  }

  const msgKey = `${speakerId || 'narrator'}|${text}`;
  const existingChildren = [...chat.children];
  const existingIdx = existingChildren.findIndex((el) => el.dataset && el.dataset.msgKey === msgKey);
  if (existingIdx !== -1) {
    for (let i = existingChildren.length - 1; i > existingIdx; i--) {
      existingChildren[i].remove();
    }
    chat.scrollTop = chat.scrollHeight;
    return;
  }

  if (text.toLowerCase().includes('message deletes itself')) {
    chat.textContent = '';
    const pill = document.createElement('div');
    pill.className = 'hell-story-hphone__system-pill hell-story-hphone__system-pill--deleted';
    pill.dataset.msgKey = msgKey;
    pill.textContent = 'Message deleted by sender';
    chat.appendChild(pill);
    return;
  }

  let senderLabel = '';
  let senderColor = '';
  let bodyText = text;
  let isYou = false;

  if (speakerId === 'y') {
    isYou = true;
    senderLabel = 'You';
  } else if (speakerId && speakerId !== 'narrator' && speakerId !== 'centered') {
    const ch = typeof monogatari !== 'undefined' && typeof monogatari.character === 'function'
      ? monogatari.character(speakerId)
      : null;
    senderLabel = (ch && ch.name) ? String(ch.name) : speakerId.toUpperCase();
    senderColor = (ch && ch.color) ? String(ch.color) : '#ff8a8f';
  } else {
    const match = /^([A-Za-z0-9_-]+)\s*:\s*(.+)$/.exec(text);
    if (match) {
      senderLabel = match[1];
      bodyText = match[2];
      senderColor = senderLabel.toLowerCase() === 'h-phone' ? '#ff9499' : '#ff5a64';
    } else {
      const pill = document.createElement('div');
      pill.className = 'hell-story-hphone__system-pill';
      pill.dataset.msgKey = msgKey;
      pill.textContent = text;
      chat.appendChild(pill);
      chat.scrollTop = chat.scrollHeight;
      return;
    }
  }

  const bubble = document.createElement('div');
  bubble.className = `hell-story-hphone__bubble ${isYou ? 'hell-story-hphone__bubble--you' : 'hell-story-hphone__bubble--them'}`;
  bubble.dataset.msgKey = msgKey;

  if (!isYou && senderLabel) {
    const sender = document.createElement('div');
    sender.className = 'hell-story-hphone__sender';
    if (senderColor) {
      sender.style.color = senderColor;
    }
    sender.textContent = senderLabel;
    bubble.appendChild(sender);
  }

  const body = document.createElement('div');
  body.className = 'hell-story-hphone__bubble-text';
  body.textContent = bodyText;
  bubble.appendChild(body);

  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

function initDialogTypingAndBlips() {
  if (typeof monogatari === 'undefined' || typeof monogatari.action !== 'function') {
    return;
  }

  syncConfiguredTextSpeed();
  const blipEngine = createBlipAudioEngine();
  const DialogAction = monogatari.action('Dialog');
  const typedCfg = monogatari.global('typedConfiguration');

  let activeSpeakerKey = 'narrator';
  let activeTyping = false;
  let isStartingDialog = false;
  let observedEl = null;
  let lastVisibleText = '';

  function stopTypingSession() {
    activeTyping = false;
    blipEngine.stopAll();
  }

  const textObserver = new MutationObserver(() => {
    if (!activeTyping || !observedEl) {
      return;
    }
    if (!isGameScreenActive() || monogatari.global('finished_typing') || monogatari.global('skip') !== null || getCurrentTypeSpeed() <= 0) {
      stopTypingSession();
      return;
    }

    const currentText = observedEl.textContent || '';
    if (currentText === lastVisibleText) {
      return;
    }
    if (currentText.length < lastVisibleText.length) {
      lastVisibleText = currentText;
      return;
    }

    const added = currentText.slice(lastVisibleText.length);
    lastVisibleText = currentText;

    // Ignore bulk dumps (e.g. instant/skip completion) and pure spaces.
    if (added.length <= 4 && /\S/.test(added)) {
      blipEngine.play(activeSpeakerKey);
    }
  });

  function attachObserverTo(el) {
    if (!el) {
      return;
    }
    if (observedEl !== el) {
      textObserver.disconnect();
      observedEl = el;
      textObserver.observe(el, { childList: true, characterData: true, subtree: true });
    }
    lastVisibleText = el.textContent || '';
  }

  function prepareDialogueForTyping(dialogStr, clearStr, speakerId, shouldAnimate) {
    stopTypingSession();
    const speed = getCurrentTypeSpeed();
    const isSkipping = monogatari.global('skip') !== null;
    const animate = Boolean(shouldAnimate) && Boolean(monogatari.setting('TypeAnimation')) && speed > 0 && !isSkipping;
    activeSpeakerKey = resolveSpeakerVoiceKey(speakerId, clearStr || dialogStr);

    if (!animate) {
      return { dialog: dialogStr, animate: false };
    }

    const settings = getDialogSettings();
    const withPauses = injectPunctuationPauses(dialogStr, settings.commaPauseMs, settings.periodPauseMs);
    return { dialog: withPauses, animate: true };
  }

  if (typedCfg) {
    const origPre = typedCfg.preStringTyped;
    const origDone = typedCfg.onStringTyped;
    const origDestroy = typedCfg.onDestroy;

    typedCfg.preStringTyped = function(...args) {
      if (typeof origPre === 'function') {
        origPre.apply(this, args);
      }
      if (!isGameScreenActive() || monogatari.global('skip') !== null || getCurrentTypeSpeed() <= 0) {
        stopTypingSession();
      }
    };

    typedCfg.onStringTyped = function(...args) {
      stopTypingSession();
      if (typeof origDone === 'function') {
        origDone.apply(this, args);
      }
    };

    typedCfg.onDestroy = function(...args) {
      if (!isStartingDialog) {
        stopTypingSession();
      }
      if (typeof origDestroy === 'function') {
        origDestroy.apply(this, args);
      }
    };
  }

  if (DialogAction && DialogAction.prototype) {
    const origDisplayDialog = DialogAction.prototype.displayDialog;
    DialogAction.prototype.displayDialog = function(dialogStr, clearStr, speakerId, shouldAnimate) {
      pushHPhoneLiveMessage(speakerId, clearStr || dialogStr);
      const prepared = prepareDialogueForTyping(dialogStr, clearStr, speakerId, shouldAnimate);
      isStartingDialog = true;
      try {
        const result = origDisplayDialog.call(this, prepared.dialog, clearStr, speakerId, prepared.animate);
        if (prepared.animate && !this.nvl) {
          const sayEl = document.querySelector('#monogatari [data-screen="game"] [data-ui="say"]');
          attachObserverTo(sayEl);
          activeTyping = true;
        } else {
          stopTypingSession();
        }
        return result;
      } finally {
        isStartingDialog = false;
      }
    };

    const origDisplayCentered = DialogAction.prototype.displayCenteredDialog;
    DialogAction.prototype.displayCenteredDialog = function(dialogStr, clearStr, speakerId, shouldAnimate) {
      const prepared = prepareDialogueForTyping(dialogStr, clearStr, speakerId, shouldAnimate);
      isStartingDialog = true;
      try {
        const result = origDisplayCentered.call(this, prepared.dialog, clearStr, speakerId, prepared.animate);
        if (prepared.animate) {
          const wrapper = document.querySelector('#monogatari [data-screen="game"] [data-component="centered-dialog"] [data-content="wrapper"]');
          if (wrapper) {
            attachObserverTo(wrapper);
            activeTyping = true;
          }
        }
        return result;
      } finally {
        isStartingDialog = false;
      }
    };

    const origDisplayNvl = DialogAction.prototype.displayNvlDialog;
    DialogAction.prototype.displayNvlDialog = function(dialogStr, clearStr, speakerId, shouldAnimate) {
      const prepared = prepareDialogueForTyping(dialogStr, clearStr, speakerId, shouldAnimate);
      isStartingDialog = true;
      try {
        const result = origDisplayNvl.call(this, prepared.dialog, clearStr, speakerId, prepared.animate);
        if (prepared.animate) {
          const paragraphs = document.querySelectorAll('#monogatari [data-screen="game"] [data-ui="say"] [data-spoke] p');
          const targetP = paragraphs[paragraphs.length - 1];
          if (targetP) {
            attachObserverTo(targetP);
            activeTyping = true;
          }
        }
        return result;
      } finally {
        isStartingDialog = false;
      }
    };

    const origShouldProceed = DialogAction.shouldProceed;
    if (typeof origShouldProceed === 'function') {
      DialogAction.shouldProceed = function(...args) {
        if (!monogatari.global('finished_typing') || monogatari.global('skip') !== null) {
          stopTypingSession();
        }
        return origShouldProceed.apply(this, args);
      };
    }

    const origWillRollback = DialogAction.willRollback;
    if (typeof origWillRollback === 'function') {
      DialogAction.willRollback = function(...args) {
        stopTypingSession();
        return origWillRollback.apply(this, args);
      };
    }

    const origReset = DialogAction.prototype.reset;
    if (typeof origReset === 'function') {
      DialogAction.prototype.reset = function(...args) {
        stopTypingSession();
        return origReset.apply(this, args);
      };
    }
  }

  const origSkip = monogatari.skip;
  if (typeof origSkip === 'function') {
    monogatari.skip = function(enable, ...rest) {
      if (enable) {
        stopTypingSession();
      }
      return origSkip.call(this, enable, ...rest);
    };
  }

  monogatari.on('didFinishTyping', stopTypingSession);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTypingSession();
    }
  });

  const speedSlider = document.querySelector('#monogatari [data-action="set-text-speed"]');
  if (speedSlider) {
    speedSlider.addEventListener('input', () => {
      if (getCurrentTypeSpeed() <= 0) {
        stopTypingSession();
      }
    });
    speedSlider.addEventListener('change', () => {
      if (getCurrentTypeSpeed() <= 0) {
        stopTypingSession();
      }
    });
  }

  return () => {
    if (!isGameScreenActive()) {
      stopTypingSession();
    }
  };
}

/* ===== SAVE / LOAD FIXES + AUTOSAVE =====
 * 1. Saves now remember the open H-Phone (mode + chat bubbles) so loading a save made
 *    during a phone chat brings the phone back instead of dumping the line in the text box.
 * 2. Autosave: the engine timer ('AutoSave' in js/options.js) plus a save shortly after each
 *    new scene label. Autosaves show in the Load screen's autosave row.
 * 3. A small "Auto Saving" flame flashes bottom right on every autosave (style/main.css).
 */
const AUTOSAVE_MIN_GAP_MS = 15000; // shortest time between two autosaves
let lastAutoSaveLabel = null;
let lastAutoSaveAt = 0;
let autoSavePending = false;
let autoSaveFlameTimer = null;

// Reads the phone that is on screen right now. Returns null when no phone is open.
function snapshotHPhoneState() {
  const phone = document.getElementById('hell-story-hphone');
  if (!phone || !phone.dataset.hphoneMode) {
    return null;
  }
  const chat = phone.querySelector('#hell-story-hphone-live-chat');
  const caption = phone.querySelector('#hell-story-hphone-live-caption');
  return {
    mode: phone.dataset.hphoneMode,
    messages: chat ? [...chat.children].map((el) => el.dataset.msgKey).filter(Boolean) : [],
    caption: caption ? caption.textContent : ''
  };
}

// Rebuilds the phone from a snapshot (or removes it when the save had no phone open).
function restoreHPhoneState(snap) {
  if (typeof removeHPhoneNodes === 'function') {
    removeHPhoneNodes();
  }
  if (!snap || !snap.mode || typeof showHPhoneUI !== 'function') {
    return;
  }
  const sfx = window.playStatAllocationSfx;
  window.playStatAllocationSfx = null; // no phone-open sound while restoring
  try {
    showHPhoneUI(snap.mode).Function.Apply();
  } finally {
    window.playStatAllocationSfx = sfx;
  }
  const chat = document.getElementById('hell-story-hphone-live-chat');
  if (chat && Array.isArray(snap.messages)) {
    for (const key of snap.messages) {
      const cut = String(key).indexOf('|');
      if (cut > 0) {
        pushHPhoneLiveMessage(key.slice(0, cut), key.slice(cut + 1));
      }
    }
  }
  const caption = document.getElementById('hell-story-hphone-live-caption');
  if (caption && snap.caption) {
    caption.textContent = snap.caption;
  }
  syncCustomOverlays();
}

// Autosaves are skipped while a popup or overlay owns the screen, so a save never
// captures a half-finished state (for example stats still being allocated).
function canAutoSaveNow() {
  return Boolean(monogatari.global('playing'))
    && isGameScreenActive()
    && !document.querySelector('#stat-allocation-overlay, .hell-story-chaos-overlay, .hell-story-logo-sting');
}

function showAutoSaveFlame() {
  let el = document.getElementById('hell-story-autosave');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hell-story-autosave';
    el.className = 'hell-story-autosave';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <svg class="hell-story-autosave__flame" viewBox="0 0 24 32" focusable="false">
        <path class="hell-story-autosave__flame-outer" d="M12 1c1 5 7 8 7 16a7 7 0 0 1-14 0c0-3 1-5 3-7 0 3 1 4 2 4 0-5 0-9 2-13z"/>
        <path class="hell-story-autosave__flame-inner" d="M12 14c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 0 2 1 2 0-2 0-4 1-6z"/>
      </svg>
      <span class="hell-story-autosave__text">Auto Saving</span>
    `;
    document.body.appendChild(el);
  }
  el.classList.add('hell-story-autosave--visible');
  window.clearTimeout(autoSaveFlameTimer);
  autoSaveFlameTimer = window.setTimeout(() => {
    el.classList.remove('hell-story-autosave--visible');
  }, 1800);
}

// Saves into the engine's rotating autosave slots (same slots the engine timer uses).
function runAutoSave() {
  const slot = monogatari.global('current_auto_save_slot') || 1;
  monogatari.saveTo('AutoSaveLabel', slot);
  monogatari.global('current_auto_save_slot', slot >= monogatari.setting('Slots') ? 1 : slot + 1);
}

// Called from the regular UI sync: queues an autosave when the scene label changes.
function checkLabelAutoSave() {
  if (!monogatari.global('playing')) {
    lastAutoSaveLabel = null;
    autoSavePending = false;
    return;
  }
  const label = monogatari.state('label');
  if (label !== lastAutoSaveLabel) {
    lastAutoSaveLabel = label;
    autoSavePending = true;
  }
  if (autoSavePending && canAutoSaveNow() && Date.now() - lastAutoSaveAt >= AUTOSAVE_MIN_GAP_MS) {
    runAutoSave();
  }
}

function initSaveLoadFixes() {
  const origSaveTo = monogatari.saveTo;
  monogatari.saveTo = function(prefix = 'SaveLabel', ...rest) {
    const isAuto = prefix === 'AutoSaveLabel';
    if (isAuto && !canAutoSaveNow()) {
      return Promise.resolve();
    }
    // Store the open phone with the save so loading can rebuild it.
    const storage = monogatari.storage();
    storage._hphoneSave = snapshotHPhoneState();
    monogatari.storage(storage);

    const result = origSaveTo.call(this, prefix, ...rest);
    if (isAuto) {
      lastAutoSaveAt = Date.now();
      autoSavePending = false;
      showAutoSaveFlame();
    }
    return result;
  };

  monogatari.on('didLoadGame', () => {
    restoreHPhoneState(monogatari.storage()._hphoneSave);
    // The game we just loaded is already saved; do not autosave it again right away.
    lastAutoSaveLabel = monogatari.state('label');
    autoSavePending = false;
  });
}

// This runs once the page is ready and starts the Monogatari engine.
$_ready(() => {
  monogatari.init('#monogatari').then(() => {
    console.log('Monogatari initialized');
    const refreshSpeakingSprite = initSpeakingSpriteBounce();
    const stopBlipsIfNotInGame = initDialogTypingAndBlips();
    initSaveLoadFixes(); // phone restore on load + autosave hooks
    initGameplayStatsHud([refreshSpeakingSprite, stopBlipsIfNotInGame, checkLabelAutoSave]);
    const statSfxEngine = createStatUiSfxEngine();
    window.playStatAllocationSfx = (eventType, detail) => statSfxEngine.play(eventType, detail);
    initGlobalMenuSfx(statSfxEngine);

    // Debug mode is optional. Add ?debug to the URL to show game variables.
    // Example: http://127.0.0.1:3000/?debug
    if (new URLSearchParams(window.location.search).has('debug')) {
      createDebugDisplay();
    }
  });
});

// This creates the small variable viewer used for debugging.
// It is useful when testing stats, money, choices, and affection values.
function createDebugDisplay() {
  if (document.getElementById('debug-display')) {
    return;
  }

  const debugDiv = document.createElement('div');
  debugDiv.id = 'debug-display';
  debugDiv.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    background: rgba(139, 0, 0, 0.9);
    color: white;
    padding: 15px;
    border-radius: 8px;
    font-family: 'Courier New', monospace;
    font-size: 12px;
    z-index: 10000;
    max-width: 300px;
    max-height: 500px;
    overflow: auto;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    border: 2px solid #8b0000;
  `;

  debugDiv.innerHTML = `
    <div style="font-weight: bold; margin-bottom: 10px; font-size: 14px; border-bottom: 2px solid white; padding-bottom: 5px;">
      DEBUG VARIABLES
    </div>
    <div id="debug-content"></div>
  `;

  document.body.appendChild(debugDiv);

  function updateDebugDisplay() {
    const storage = monogatari.storage();
    const debugContent = document.getElementById('debug-content');

    if (!debugContent) {
      return;
    }

    const keys = Object.keys(storage).sort();
    debugContent.textContent = '';

    for (const key of keys) {
      const value = storage[key];
      let displayValue;

      if (typeof value === 'object' && value !== null) {
        displayValue = JSON.stringify(value, null, 2);
      } else if (typeof value === 'boolean') {
        displayValue = value ? 'true' : 'false';
      } else {
        displayValue = String(value);
      }

      const row = document.createElement('div');
      row.style.cssText = 'margin-bottom: 8px; padding: 5px; background: rgba(0, 0, 0, 0.3); border-radius: 4px;';

      const keySpan = document.createElement('span');
      keySpan.style.cssText = 'color: #ffcccc; font-weight: bold;';
      keySpan.textContent = `${key}:`;

      const valSpan = document.createElement('span');
      valSpan.style.cssText = 'color: #ffffff; margin-left: 5px; white-space: pre-wrap;';
      valSpan.textContent = displayValue;

      row.appendChild(keySpan);
      row.appendChild(valSpan);
      debugContent.appendChild(row);
    }
  }

  updateDebugDisplay();
  storageListeners.push(updateDebugDisplay);
}
