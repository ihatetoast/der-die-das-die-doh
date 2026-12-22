import { useState, useEffect, useCallback } from "react";

import {
  VocabEntry,
  AnswerState,
  GameState,
  TimedGameProps,
} from "../../types";
import { TEST_NAMES } from "../../testNames.ts";

import classes from "./ArticleGame.module.css";
import Timer from "../Timer";
import GameOver from "../UI/GameOver.tsx";

const TIME_TO_NEXT_QUESTION = 2000; // could collide w/ timeout of 500 but v rare. leave for now.
const SKIP_BUDGET_PER_CARD = 3;

const ArticleGame = ({ words, onSessionComplete, time }: TimedGameProps) => {
  const [cardsToTest, setCardsToTest] = useState<VocabEntry[]>([]);
  const [cardsToReview, setCardsToReview] = useState<VocabEntry[]>([]);
  const [answerState, setAnswerState] = useState<AnswerState>("waiting");
  const [testState, setTestState] = useState<GameState>("waiting");
  const [userChoice, setUserChoice] = useState<VocabEntry["article"] | null>(
    null,
  );
  const [isReviewRound, setIsReviewRound] = useState(false);

  // so if user quits responging (dies, walk away, passed out from all this grammar, etc.)
  // it ends the game after too many consec timeouts.
  // any answer resets
  const [consecutiveSkips, setConsecutiveSkips] = useState(0);

  // for the key in the timer:
  const [presentation, setPresentation] = useState(0);
  const [startingCount, setStartingCount] = useState(0);

  const [revealLabel, setRevealLabel] = useState<string | null>(null);

  useEffect(() => {
    if (words.length > 0) {
      setCardsToTest([...words]);
      setStartingCount(words.length);
    }
  }, [words]);

  useEffect(() => {
    if (testState === "over") {
      onSessionComplete();
    }
  }, [testState, onSessionComplete]);

  useEffect(() => {
    if (
      cardsToTest.length === 0 &&
      !isReviewRound &&
      cardsToReview.length > 0
    ) {
      setCardsToTest(cardsToReview);
      setCardsToReview([]);
      setIsReviewRound(true);
    } else if (cardsToTest.length === 0 && isReviewRound) {
      setTestState("over");
    }
  }, [cardsToTest, cardsToReview, isReviewRound]);

  const handleSkipped = useCallback(() => {
    const newSkipCount = consecutiveSkips + 1;
    setConsecutiveSkips(newSkipCount); // reset to 0 when answered right or wrong
    const currentCard = cardsToTest[0];
    const isOutOfBudget = newSkipCount >= SKIP_BUDGET_PER_CARD * startingCount;

    setAnswerState("skipped");
    setRevealLabel("Time's up!");
    if (isReviewRound || isOutOfBudget) {
      setRevealLabel(currentCard.article);
    }

    // delay for user to see it was skipped
    setTimeout(() => {
      if (isOutOfBudget) {
        setTestState("over");
        return;
      }

      if (!isReviewRound) {
        setCardsToReview((prev) => [...prev, currentCard]);
      }
      // send to cards to review deck
      setCardsToTest((prev) => prev.slice(1));
      setAnswerState("waiting");
      setPresentation((prev) => prev + 1);
      setRevealLabel(null);
    }, TIME_TO_NEXT_QUESTION);
  }, [cardsToTest, consecutiveSkips, startingCount, isReviewRound]);

  const handleUserAnswerSelect = (article: VocabEntry["article"]) => {
    setConsecutiveSkips(0);
    setUserChoice(article);
    const currentCard = cardsToTest[0];
    const isCorrect = article === cardsToTest[0].article;
    setAnswerState(isCorrect ? "correct" : "incorrect");

    if (!isCorrect && isReviewRound) {
      setRevealLabel(currentCard.article);
    } else {
      setRevealLabel(null);
    }

    setTimeout(() => {
      if (isCorrect) {
        setCardsToTest((prev) => prev.slice(1));
      } else if (!isReviewRound) {
        setCardsToReview((prev) => [...prev, currentCard]);
        setCardsToTest((prev) => prev.slice(1));
      } else {
        // send to cards to review deck
        setCardsToTest((prev) => prev.slice(1));
      }
      setAnswerState("waiting");
      setPresentation((prev) => prev + 1);
      setRevealLabel(null);
    }, TIME_TO_NEXT_QUESTION);
  };

  return (
    <>
      <h2>{TEST_NAMES["article"].title}</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>Given a German noun, pick the correct article. </h3>
          <p>
            If you guess incorrectly in the first round, the card is returned to
            the deck.{" "}
          </p>
          <p>Test is complete when all articles have been picked correctly.</p>
          <p>
            <span className={`bold highlight`}>Note:</span> If the noun is
            plurale tantum (has no singular), pick the equivalent of the
            nominative plural.
          </p>
          <p>When you're ready, click "Go!".</p>
          <button
            className={classes.startBtn}
            onClick={() => setTestState("active")}
          >
            Go!
          </button>
        </div>
      )}

      {testState === "over" && <GameOver />}
      {testState === "active" && (
        <>
          <Timer
            key={presentation}
            duration={time}
            answerState={answerState}
            onTimesUp={handleSkipped}
          />
          <section className={classes.articleGame}>
            <div className={classes.gameCard}>
              <div className={classes.gameWord}>
                <h3>
                  {cardsToTest[0]?.hasNoSingular
                    ? cardsToTest[0]?.plural
                    : cardsToTest[0]?.noun}
                  {revealLabel && `: ${revealLabel}`}{" "}
                </h3>
              </div>
              <div className={classes.gameArticle}>
                <button
                  onClick={() => handleUserAnswerSelect("der")}
                  data-state={userChoice === "der" ? answerState : undefined}
                  disabled={answerState !== "waiting"}
                >
                  der
                </button>
                <button
                  onClick={() => handleUserAnswerSelect("die")}
                  data-state={userChoice === "die" ? answerState : undefined}
                  disabled={answerState !== "waiting"}
                >
                  die
                </button>
                <button
                  onClick={() => handleUserAnswerSelect("das")}
                  data-state={userChoice === "das" ? answerState : undefined}
                  disabled={answerState !== "waiting"}
                >
                  das
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default ArticleGame;
