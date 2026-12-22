import { DeckSize, TestType, ModeProp } from "../types.ts";
import { TEST_NAMES } from "../testNames.ts";

import classes from "./TestBoard.module.css";

import { VocabEntry } from "../types.ts";

import ArticleGame from "./test-games/ArticleGame.tsx";
import PluralGame from "./test-games/PluralGame.tsx";
import GermanFullGame from "./test-games/GermanFullGame.tsx";
import WeakMascGame from "./test-games/WeakMascGame.tsx";
import MiniGameGerToEng from "./test-games/MiniGameGerToEng.tsx";
import MiniGameEngToGer from "./test-games/MiniGameEngToGer.tsx";

import TestCard from "./UI/TestCard.tsx";

type Props = {
  words: VocabEntry[];
  testType: TestType | null;
  handleGetInitialActiveDeck: (size: DeckSize, test: TestType) => void;
  handleGetTestType: (test: TestType) => void;
  handleSetMode: (value: ModeProp) => void;
  onSessionComplete: () => void;
};
// should other timed tests need to be added or if there is a timed option
// on current tests ... eg "german-full": 10000
const TIMED_TEST_DURATION = {
  article: 5000,
  "weak-masc": 5000,
} as const;

// to-do:ask the user if they want to test on current active deck or all x reviewed
const TestBoard = ({
  words,
  testType,
  handleGetInitialActiveDeck,
  handleGetTestType,
  handleSetMode,
  onSessionComplete,
}: Props) => {
  const handleTestButtonClick = (size: DeckSize, test: TestType) => {
    handleGetInitialActiveDeck(size, test);
    handleGetTestType(test);
  };

  return (
    <div className={classes.testBoard}>
      {!testType && (
        <>
          <h2>Test your knowledge</h2>
          <p>Challenge yourself by taking one of the tests below.</p>
        </>
      )}
      {testType === "article" && (
        <ArticleGame
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
          time={TIMED_TEST_DURATION.article}
        />
      )}
      {testType === "plural" && (
        <PluralGame
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
        />
      )}
      {testType === "ger-eng-mini" && (
        <MiniGameGerToEng
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
        />
      )}
      {testType === "eng-ger-mini" && (
        <MiniGameEngToGer
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
        />
      )}
      {testType === "german-full" && (
        <GermanFullGame
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
        />
      )}
      {testType === "weak-masc" && (
        <WeakMascGame
          words={words}
          handleSetMode={handleSetMode}
          onSessionComplete={onSessionComplete}
          time={TIMED_TEST_DURATION["weak-masc"]}
        />
      )}
      {!testType && (
        <section className={classes.testGrid}>
          <TestCard
            title={TEST_NAMES["german-full"].title}
            desc={TEST_NAMES["german-full"].blurb}
            deckSizeOptions={[5, 15, 25]}
            testType="german-full"
            handleTestStart={handleTestButtonClick}
          />
          <TestCard
            title={TEST_NAMES["ger-eng-mini"].title}
            desc={TEST_NAMES["ger-eng-mini"].blurb}
            deckSizeOptions={[5, 15, 25]}
            testType="ger-eng-mini"
            handleTestStart={handleTestButtonClick}
          />
          <TestCard
            title={TEST_NAMES["eng-ger-mini"].title}
            desc={TEST_NAMES["eng-ger-mini"].blurb}
            deckSizeOptions={[5, 15, 25]}
            testType="eng-ger-mini"
            handleTestStart={handleTestButtonClick}
          />
          <TestCard
            title={TEST_NAMES["plural"].title}
            desc={TEST_NAMES["plural"].blurb}
            deckSizeOptions={[5, 10, 20]}
            testType="plural"
            handleTestStart={handleTestButtonClick}
          />

          <TestCard
            title={TEST_NAMES["article"].title}
            desc={TEST_NAMES["article"].blurb}
            deckSizeOptions={[5, 10, 20]}
            testType="article"
            handleTestStart={handleTestButtonClick}
          />

          <TestCard
            title={TEST_NAMES["weak-masc"].title}
            desc={TEST_NAMES["weak-masc"].blurb}
            deckSizeOptions={[5, 10]}
            testType="weak-masc"
            handleTestStart={handleTestButtonClick}
          />
        </section>
      )}
    </div>
  );
};

export default TestBoard;
