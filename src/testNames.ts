import { TestType } from "./types";

// card and test page titles with blurb and desc
export const TEST_NAMES: Record<TestType, { title: string; blurb: string }> = {
  article: {
    title: "Article Speed Round",
    blurb: "Der, die, or das?",
  },
  "weak-masc": {
    title: "Spot the Weakling",
    blurb: "Weak, normal, or not masculine?",
  },
  plural: {
    title: "Plural Mini",
    blurb: "What's the plural?",
  },
  "german-full": {
    title: "English to German",
    blurb: "Der die, or das, plus the noun and plural",
  },
  "eng-ger-mini": {
    title: "English to German Mini",
    blurb: "Translate the English noun",
  },
  "ger-eng-mini": {
    title: "German to English Mini",
    blurb: "Translate the German noun",
  },
};
