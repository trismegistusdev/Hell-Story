/* global monogatari */

/*
 * PLAYER PRONOUNS
 * ---------------
 * The player picks he/him, she/her, or they/them right after typing a name
 * (labels PronounPicker -> PronounsHe / PronounsShe / PronounsThey in js/script.js).
 * The choice is saved into storage.player, so it is stored in save slots and
 * every line of story can use it with {{player.<token>}}.
 *
 * Until the player picks, everything defaults to they/them, so a line never
 * breaks (and older saves made before this existed keep working).
 *
 * ---------------------------------------------------------------------------
 * HOW TO WRITE LINES THAT TALK ABOUT THE PLAYER
 * ---------------------------------------------------------------------------
 * Only needed when someone refers to the player in the THIRD person (he/she/they).
 * "You" and "your" lines need nothing: they already work for every player.
 *
 * Pronouns (add a capital letter for the start of a sentence):
 *   {{player.they}}     they / he / she          {{player.They}}
 *   {{player.them}}     them / him / her         {{player.Them}}
 *   {{player.their}}    their / his / her        {{player.Their}}
 *   {{player.theirs}}   theirs / his / hers      {{player.Theirs}}
 *   {{player.themself}} themself / himself / herself   {{player.Themself}}
 *
 * Contractions (capitalized the same way):
 *   {{player.theyre}}   they're / he's / she's   {{player.Theyre}}
 *   {{player.theyve}}   they've / he's / she's   {{player.Theyve}}
 *   {{player.theyll}}   they'll / he'll / she'll {{player.Theyll}}
 *   {{player.theyd}}    they'd / he'd / she'd    {{player.Theyd}}
 *
 * Verb endings. The verb must agree, because "they look" but "he looks":
 *   {{player.s}}        "" or "s"      look{{player.s}}, owe{{player.s}}, wonder{{player.s}}
 *   {{player.es}}       "" or "es"     watch{{player.es}}, go{{player.es}}, miss{{player.es}}
 *   {{player.is}}       are / is
 *   {{player.was}}      were / was
 *   {{player.has}}      have / has
 *   {{player.does}}     do / does       (after "does", the next verb stays plain:
 *                                        "{{player.does}} not look", never "looks")
 *
 * Nouns (rare, but some lines call the player "the new guy"):
 *   {{player.man}}      person / man / woman      {{player.Man}}
 *   {{player.boy}}      kid / boy / girl          {{player.Boy}}
 *
 * Examples (they/them -> he/him -> she/her):
 *   '{{player.They}} look{{player.s}} lost.'
 *       They look lost. / He looks lost. / She looks lost.
 *   '{{player.They}} {{player.does}} not belong here, and {{player.they}} know{{player.s}} it.'
 *       They do not belong here, and they know it. / He does ... he knows it.
 *   'Somebody give {{player.them}} a helmet. {{player.Theyre}} going to need it.'
 *   'Is that {{player.their}} soul, or is it {{player.theirs}}?'
 *   '{{player.They}} {{player.is}} doing {{player.themself}} no favors.'
 *
 * Do NOT use the tokens for characters other than the player: Lily, Sam and
 * the rest keep plain "she/her" in the text.
 *
 * Reading the choice from code (conditions, helper functions):
 *   monogatari.storage().player.pronouns   // 'he' | 'she' | 'they'
 *
 * To add another set (for example it/its, or xe/xem), add an entry to
 * PRONOUN_SETS below, a matching Choice option in PronounPicker and a small
 * 'PronounsXxx' label in js/script.js, then list it in service-worker.js
 * only if you add a new file.
 */

// The base fields for each set. Capitalized tokens are generated below.
const PRONOUN_SETS = {
    he: {
        label: 'he/him',
        they: 'he', them: 'him', their: 'his', theirs: 'his', themself: 'himself',
        theyre: 'he\'s', theyve: 'he\'s', theyll: 'he\'ll', theyd: 'he\'d',
        s: 's', es: 'es', is: 'is', was: 'was', has: 'has', does: 'does',
        man: 'man', boy: 'boy'
    },
    she: {
        label: 'she/her',
        they: 'she', them: 'her', their: 'her', theirs: 'hers', themself: 'herself',
        theyre: 'she\'s', theyve: 'she\'s', theyll: 'she\'ll', theyd: 'she\'d',
        s: 's', es: 'es', is: 'is', was: 'was', has: 'has', does: 'does',
        man: 'woman', boy: 'girl'
    },
    they: {
        label: 'they/them',
        they: 'they', them: 'them', their: 'their', theirs: 'theirs', themself: 'themself',
        theyre: 'they\'re', theyve: 'they\'ve', theyll: 'they\'ll', theyd: 'they\'d',
        s: '', es: '', is: 'are', was: 'were', has: 'have', does: 'do',
        man: 'person', boy: 'kid'
    }
};

// Tokens that also get a capitalized twin ({{player.They}}). Verb endings do not.
const CAPITALIZED_PRONOUN_TOKENS = [
    'they', 'them', 'their', 'theirs', 'themself',
    'theyre', 'theyve', 'theyll', 'theyd',
    'man', 'boy'
];

const DEFAULT_PRONOUN_SET = 'they';

// Everything that gets written into storage.player for one set.
function buildPlayerPronounFields(setKey) {
    const set = PRONOUN_SETS[setKey] || PRONOUN_SETS[DEFAULT_PRONOUN_SET];
    const key = PRONOUN_SETS[setKey] ? setKey : DEFAULT_PRONOUN_SET;
    const { label, ...tokens } = set;
    const fields = { pronouns: key, pronounLabel: label, ...tokens };

    CAPITALIZED_PRONOUN_TOKENS.forEach((token) => {
        fields[token.charAt(0).toUpperCase() + token.slice(1)] =
            tokens[token].charAt(0).toUpperCase() + tokens[token].slice(1);
    });

    return fields;
}

// Initial storage: they/them until the player chooses. The engine rebuilds
// storage from this before it restores a save, so saves that predate the
// picker still have every token.
monogatari.storage({
    player: buildPlayerPronounFields(DEFAULT_PRONOUN_SET)
});

// Script action: setPlayerPronouns('he' | 'she' | 'they').
// Supports rolling back, like setVar() and changeVar() in js/script.js.
function setPlayerPronouns(setKey) {
    return {
        Function: {
            Apply: function() {
                const storage = monogatari.storage();
                this._oldPlayer = Object.assign({}, storage.player);
                Object.assign(storage.player, buildPlayerPronounFields(setKey));
                monogatari.storage(storage);
                return true;
            },
            Reverse: function() {
                const storage = monogatari.storage();
                if (this._oldPlayer) {
                    storage.player = Object.assign({}, this._oldPlayer);
                    monogatari.storage(storage);
                }
                return true;
            }
        }
    };
}
