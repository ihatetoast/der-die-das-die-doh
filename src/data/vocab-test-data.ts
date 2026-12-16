// smaller completed test file. should have examples of all types
// these entries are elsewhere in the main voc data, so remove once done.
// vocab-data-completed and -professions etc will be the main source.
// voc incomplete is where you're working from

import type { VocabEntry } from "../types";

export const TEST_VOCAB: VocabEntry[] = [
  {
    id: 10000000,
    eng: "time",
    article: "die",
    noun: "Zeit",
    plural: "Zeiten",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      miscNote: `Idioms: "Zeit totschlagen"  — to kill/waste time while waiting; "Kommt Zeit, kommt Rat"  — time will tell; "Andere Zeiten, andere Sitten" — Other times, other manners. / Times change, and customs change with them`,
      otherEngDefinitions: "term, period",
      compoundWords:
        "Jahreszeit (season), Mahlzeit (meal time), Freizeit (free time), Arbeitszeit (working hours), Schlafenszeit (bedtime)",
    },
    sentences: [
      {
        de: "Die guten Zeiten sind vorbei.",
        en: "The good times are over.",
        case: "nom",
      },
      {
        de: "Es ist nur eine Frage der Zeit.",
        en: "It is merely a matter of time.",
        case: "gen",
      },
    ],
    themes: ["time"],
    completed: true,
  },
  {
    id: 10000001,
    eng: "hand",
    article: "die",
    noun: "Hand",
    plural: "Hände",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      compoundWords: `Freihand (freehand or hands-free), Rückhand (backhand)`,
      pluralNote:
        "Feminine nouns that are monosyllabic with a or u often add ¨-e like Kuh/Kühe and Nuss/Nüsse.",
      miscNote: `Idioms: "Hand und Fuß haben"  - to make sense. \n "Hand aufs Herz" - hand on heart`,
    },
    sentences: [
      {
        de: "Mir sind die Hände in Unschuld.",
        en: "I wash my hands of it.",
        case: "nom",
      },
      {
        de: "Sie leben von der Hand in den Mund.",
        en: "They live from hand to mouth.",
        case: "dat",
      },
    ],
    themes: ["body"],
    completed: true,
  },
  {
    id: 10000002,
    eng: "way",
    article: "der",
    noun: "Weg",
    plural: "Wege",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      pluralNote: `Most masculine nouns take the -e plural form. It's a good bet when in doubt.`,
      compoundWords:
        "Kreuzweg (crossroad), Spazierweg (promenade / pedestrian area / walkway)",
      otherGerDefinitions: "die Richtung, die Methode",
      otherEngDefinitions: "path, route, alley, driveway, land, track",
      miscNote: `Expressions: "den Weg bahnen" (to blaze a trail), "den Weg versperren" (to bar the way) "auf kürzestem Weg" - as the crow flies, "ein umsändlicher Weg" (a roundabout way)`,
    },
    sentences: [
      {
        de: "Der Weg zum erfolg ist oft steinig",
        en: "The way to success is often rocky",
        case: "nom",
      },
      {
        de: "Viele Wege führen nach Rom.",
        en: "Many roads lead to Rome.",
        case: "nom",
      },
    ],
    themes: ["transportation", "geography"],
    completed: true,
  },

  {
    id: 10000003,
    eng: "eye",
    article: "das",
    noun: "Auge",
    plural: "Augen",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      pluralNote: `Only a few singular neuter nouns ending with -e take -n plural form: das Auge, die Augen; das Interesse die Interessen.`,
      compoundWords:
        "Glupschauge (bulgy eyes, colloquial), Falkenauge (eagle eye, lit falcon eye)",
      miscNote: `Expressions/idioms: "im Auge behalten - keep an eye on; \n
      "mit einem blauen Auge davonkommen" - get off with a slap on the wrist.\n
      "ein Auge zudrücken" - turn a blind eye`,
    },
    sentences: [
      { de: "Er hat ein blaues Auge", en: "He has a black eye", case: "acc" },
      {
        de: "Bei manchen sind die Augen größer als der Magen.",
        en: "Some have eyes bigger than their stomach.",
        case: "nom",
      },
    ],
    themes: ["body"],
    completed: true,
  },
  {
    id: 10000004,
    eng: "people",
    article: "die",
    noun: "no singular",
    plural: "Leute",
    hasNoPlural: false,
    hasNoSingular: true,
    weakMasculine: false,
    notes: {
      compoundWords: `Arbeitsleute (workmen, laborers), deutsche/französische/thailändische Landsleute (fellow Germans/French/Thais)`,
      pluralNote: "Exists only in plural form.",
      miscNote: `Expressions/idioms: "Kleider machen Leute" - Clothes make the man / Fine feathers make fine birds; "Hinterm Berge wohnen auch Leute" - You're not the only pebble on the beach`,
    },
    sentences: [
      {
        de: "Mehr als fünftausend Leute waren bei dem Konzert.",
        en: "More than five thousand people were at the concert.",
        case: "nom",
      },
      {
        de: "Niko mag höfliche Leute.",
        en: "Niko likes polite people.",
        case: "acc",
      },
    ],
    themes: ["people"],
    completed: true,
  },
  {
    id: 10000005,
    eng: "neighbor",
    article: "der",
    noun: "Nachbar",
    plural: "Nachbarn",
    hasNoPlural: false,
    weakMasculine: true,
    genderPair: {
      article: "die",
      singular: "Nachbarin",
      plural: "Nachbarinnen",
    },
    notes: {
      weakMascHint: "Exceptions: add '-n' and not '-en'",
      miscNote: `Expressions/idioms: "Die Kirschen in Nachbars Garten schmecken immer ein bisschen süßer." - The grass is always greener on the other side of the fence.\n
       Note: Use "direkt" to mean "nextdoor": direkter Nachbar.`,
    },
    sentences: [
      {
        de: "Thomas ist mein directer Nachbar.",
        en: "Thomas is my nextdoor neighbor.",
        case: "nom",
      },
      {
        de: "Er fährt selbst zum Nachbarn mit dem Auto.",
        en: "He drives himself by car to the neighbor.",
        case: "dat",
      },
    ],
    themes: ["people", "city", "social"],
    completed: true,
  },
  {
    id: 10000006,
    eng: "neighbor",
    article: "die",
    noun: "Nachbarin",
    plural: "Nachbarinnen",
    hasNoPlural: false,
    weakMasculine: false,
    genderPair: {
      article: "der",
      singular: "Nachbar",
      plural: "Nachbarn",
    },
    notes: {
      miscNote: "Use 'direkt' to mean 'nextdoor': direkte Nachbarin.",
    },
    sentences: [
      {
        de: "Das ist der Hund von meiner Nachbarin.",
        en: "That's my neighbor's dog.",
        case: "dat",
      },
      {
        de: "Meine Nachbarin ist Ärztin.",
        en: "My neighbor is a doctor.",
        case: "nom",
      },
    ],
    themes: ["people", "city", "social"],
    completed: true,
  },
  {
    id: 10000007,
    eng: "cheese",
    article: "der",
    noun: "Käse",
    plural: "no plural",
    hasNoPlural: true,
    weakMasculine: false,
    notes: {
      pluralNote: `The Germans use a roundabout way to express plurals for some nouns: \n
      der Käse becomes die Käsesorten`,
    },
    sentences: [
      {
        de: "Der Käse hatte einen entsetzlichen Geruch.",
        en: "The cheese had a terrible smell.",
        case: "nom",
      },
      {
        de: "Käsesorten werden nach ihrem Wassergehalt in Gruppen wie Frischkäse, Schnittkäse und Hartkäse unterteilt.",
        en: "Cheeses (cheese types) are divided into groups like fresh cheese, sliced cheese and hard cheese based on their water content.",
        case: "nom",
      },
    ],
    themes: ["food"],
    completed: true,
  },
  {
    id: 10000007,
    eng: "mind",
    article: "der",
    noun: "Verstand",
    plural: "no plural",
    hasNoPlural: true,
    weakMasculine: false,
    notes: {
      miscNote: `"Mancher hat mehr Glück als Verstand" - Fortune favors fools; "bei klarem Verstand sein" - To keep/have one's wits about`,
      pluralNote: "Verstand and Sinn, both being for 'mind' have no plural",
      compoundWords:
        "Kunstverstand (art appreciation), Menschenverstand (common sense), Unverstand (lack of judgement).",
    },
    sentences: [
      {
        de: "Hast du den Verstand verloren?",
        en: "Have you lost your mind?",
        case: "acc",
      },
      {
        de: "Es geht über ihren Verstand.",
        en: "It's beyond her grasp.",
        case: "acc",
      },
    ],
    themes: ["body"],
    completed: true,
  },
  {
    id: 100000033,
    eng: "water",
    article: "das",
    noun: "Wasser",
    plural: "Wasser",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      compoundWords:
        "Abwasser (effluent), Badewasser (bathw water), Mineralwasser (mineral water).",
      pluralNote: `Usually uncountable, but can be made plural in two ways.
      \nDie Wasser: Used in a formal or poetic way to mean large bodies of water, oceans, or seas (like the English "waters") and found in set phrases, such as "mit allen Wassern gewaschen" (to be street-smart or cunning).
      \ndie Wässer: Used when talking about different kinds or brands of liquid, medicinal lotions, colognes, or types of schnapps/brandy, and is more common in technical, commercial, or medical contexts when sorting distinct types of fluid
      \nIn test mode, use "Wasser".`,
    },
    sentences: [
      { de: "Das Wasser kocht.", en: "The water's boiling.", case: "nom" },
      {
        de: "Ich trinke nur warmes Wasser.",
        en: "I only drink warm water.",
        case: "acc",
      },
    ],
    themes: ["nature", "food"],
    completed: true,
  },
  {
    id: 1000000166,
    eng: "clothes",
    article: "die",
    noun: "Kleidung",
    plural: "Kleidungen",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      otherEngDefinitions: "clothing",
      genderNote: "Words ending in -ung are generally feminine.",
      pluralNote:
        'Kleidung is generally uncountable (likes clothes). "Kleidungen" exists but people generally use "Kleidungsstücke" (items of clothing) or "Kleider" (dresses/clothes).',
    },
    sentences: [
      {
        de: "Wo ist keine Kleidung?.",
        en: "Where are your clothes?",
        case: "nom",
      },
      {
        de: "Meine Kleidung sieht teuer aus.",
        en: "My clothes look expensive.",
        case: "nom",
      },
    ],
    themes: ["personal", "clothing"],
    completed: true,
  },
  {
    id: 1000000797,
    eng: "dragon",
    article: "der",
    noun: "Drache",
    plural: "Drachen",
    hasNoPlural: false,
    weakMasculine: true,
    notes: {
      miscNote: "Careful: dragon - der Drache BUT kite - der Drachen",
      weakMascHint: "Nouns ending in '-e' (people, animals)",
    },
    sentences: [
      { de: "Hier sind Drachen!", en: "Here be dragons", case: "nom" },
      {
        de: "Ich kenne eine Geschichte über den Drachen.",
        en: "I know a story about a dragon.",
        case: "acc",
      },
    ],
    themes: ["animals", "fantasy"],
    completed: true,
  },
  {
    id: 2111,
    eng: "hare",
    article: "der",
    noun: "Hase",
    plural: "Hasen",
    hasNoPlural: false,
    weakMasculine: true,
    notes: {
      otherEngDefinitions: "rabbit",
      weakMascHint: "Nouns ending in '-e' (people, animals)",
    },
    sentences: [
      {
        de: "Da liegt der Hase im Pfeffer.",
        en: "That's the fly in the ointment!",
        case: "nom",
      },
      {
        de: "Ich habe meinen Hasen schon gefüttert.",
        en: "I have already fed my rabbit.",
        case: "acc",
      },
    ],
    themes: ["animals"],
    completed: true,
  },
  {
    id: 2169,
    eng: "nephew",
    article: "der",
    noun: "Neffe",
    plural: "Neffen",
    hasNoPlural: false,
    weakMasculine: true,
    notes: {
      weakMascHint: "Nouns ending in '-e' (people, animals)",
    },
    sentences: [
      {
        de: "Mein Neffe heißt Tristan.",
        en: "My nephew is named Tristan.",
        case: "nom",
      },
      {
        de: "Meine Schwester hat zwei Söhne, somit habe ich zwei Neffen.",
        en: "My sister has two sons, so I have two nephews.",
        case: "acc",
      },
    ],
    themes: ["people", "family"],
    completed: true,
  },
  {
    id: 2,
    eng: "man",
    article: "der",
    noun: "Mann",
    plural: "Männer",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      otherEngDefinitions: "husband",
      otherGerDefinitions: "der Mensch",
      miscNote: `Don't confuse Mann with man. The German word "man" is like the English word "one" in "One should wash their hands before eating.".\n
      The German word "(der) Mensch refers to "man" as in "mankind".`,
      compoundWords:
        "Bergmann (digger), Seemann (sailor), Fachmann (male expert v Fachfrau), Kaufmann (male businessman v Kauffrau), Ehemann (husband).",
    },
    sentences: [
      { de: "Mein Mann stinkt.", en: "My husband stinks.", case: "nom" },
      {
        de: "Ich habe gestern die drei Männer gesehen.",
        en: "I saw the three men yesterday.",
        case: "acc",
      },
    ],
    themes: ["people", "family"],
    completed: true,
  },
  {
    id: 4,
    eng: "day",
    article: "der",
    noun: "Tag",
    plural: "Tage",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      compoundWords: `Vatertag (Father's Day), Muttertag (Mother's Day), Namenstag (saint's day), Vortag (previous day)`,
      pluralNote:
        "Almost all masculine nouns will add an -e to make it plural.",
      miscNote: `Idiom: "Man soll den Tag nicht vor dem Abend loben" - Don't count your chickens before they hatch.`,
    },
    sentences: [
      {
        de: "Der Tag fängt gerade erst an, und ich bin schon erschöpt.",
        en: "The day just started, but I'm already exhausted.",
        case: "nom",
      },
      {
        de: "In den nächsten Tagen habe ich viel zu tun.",
        en: "In the next days, I (will) have a lot to do.",
        case: "dat",
      },
    ],
    themes: ["time"],
    completed: true,
  },
  {
    id: 8,
    eng: "head",
    article: "der",
    noun: "Kopf",
    plural: "Köpfe",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      compoundWords:
        "Quatschkopf (silly goose / goofball), Totenkopf (skull and crossbones), Kindskopf (silly person)",
      miscNote: `"Brett vor dem Kopf haben"  - to be slow on the update / to be a bit slow; 
      "jemandem die Haare vom Kopf fressen" - to eat someone out of house and home; 
      "nicht auf den Kopf gefallen sein" - to be clever`,
    },
    sentences: [
      {
        de: "Er wird dir schon nicht gleich den Kopf abbeißen.",
        en: "He won't bite your head off.",
        case: "acc",
      },
      {
        de: "Sie stecken die Köpfe zusammen.",
        en: "They put their heads together.",
        case: "acc",
      },
    ],
    themes: ["body"],
    completed: true,
  },
  {
    id: 18,
    eng: "father",
    article: "der",
    noun: "Vater",
    plural: "Väter",
    hasNoPlural: false,
    weakMasculine: false,
    notes: {
      miscNote: `"Wenn das Wörtchen 'wenn' nicht wär, wär mein Vater Millionär" - If wishes were horses, beggars would ride / If ifs and ands were pots and pans, there'd be no work for tinkers \n
      Wie der Vater, so der Sohn - Like father, like son`,
      pluralNote:
        "Belongs to a small, predictable group of masculine and neuter nouns ending in -er, -el, or -en that take no extra plural ending, but change their base vowel into an umlaut",
      compoundWords:
        "Stiefvater (stepfather), Großvater (grandfather), Schwiegervater (father-in-law),Göttervater (godfather)",
    },
    sentences: [
      {
        de: "Mein Vater heißt Richard.",
        en: "My father's name is Richard.",
        case: "nom",
      },
      {
        de: "Die Väter von Olav kommen aus Schweden.",
        en: "Olav's fathers come from Sweden.",
        case: "nom",
      },
    ],
    themes: ["people", "family"],
    completed: true,
  },
];
