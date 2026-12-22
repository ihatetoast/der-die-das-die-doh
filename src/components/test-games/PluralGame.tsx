import { useState, useEffect, useRef } from "react";
import { GameProps } from "../../types.ts";
import { TEST_NAMES } from "../../testNames.ts";
import { useFlashcardLogic } from "../../hooks/useFlashcardLogic.ts";
import classes from "./PluralGame.module.css";

import SpecialCharacterButtons from "../UI/SpecialCharacterButtons.tsx";
import GameOver from "../UI/GameOver.tsx";

// TOTAL_ATTEMPTS_MULTIPLIER number used to determine a cap to amount of chances.
// 3 for larger test, 2 for minis.
const TOTAL_ATTEMPTS_MULTIPLIER = 2;
const TIME_TO_NEXT_QUESTION = 3000;

const PluralGame = ({ words, onSessionComplete }: GameProps) => {
  const {
    cardsToTest,
    setCardsToTest,
    testState,
    setTestState,
    answerState,
    setAnswerState,
    message,
    setMessage,
  } = useFlashcardLogic(words, "plural");

  const [userInputPlural, setUserInputPlural] = useState<string>("");

  const [roundCount, setRoundCount] = useState(0);
  const [capReached, setCapReached] = useState(false);
  const [startingCount, setStartingCount] = useState(0);
  const roundCap = startingCount * TOTAL_ATTEMPTS_MULTIPLIER;

  // special chars
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (testState === "over") {
      onSessionComplete();
    }
  }, [testState, onSessionComplete]);

  const currentCardId = cardsToTest[0]?.id; // for refocusing on new card
  useEffect(() => {
    if (answerState === "waiting") {
      inputRef.current?.focus();
    }
  }, [answerState, currentCardId, testState]);

  useEffect(() => {
    if (startingCount === 0 && cardsToTest.length > 0) {
      setStartingCount(cardsToTest.length);
    }
  }, [cardsToTest, startingCount]);

  // feedback effect
  useEffect(() => {
    // too many attempts; user needs to stop
    if (
      capReached &&
      (answerState === "incorrect" || answerState === "skipped")
    ) {
      setMessage("Max attempts reached.");
      const endTimer = setTimeout(() => {
        setMessage("");
        setTestState("over");
      }, TIME_TO_NEXT_QUESTION);
      return () => clearTimeout(endTimer);
    }

    const feedbackMsg = `die ${cardsToTest[0]?.plural}`;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // don't count as wrong, but if user doesn't cap first letter, put a note in hint box reminding them.
    const initial = userInputPlural.trim().charAt(0);
    const usedLowercase = initial !== initial.toUpperCase();

    if (answerState === "incorrect" || answerState === "correct") {
      if (answerState === "incorrect") {
        setMessage(`Refresher: ${feedbackMsg}`);
      } else if (answerState === "correct" && usedLowercase) {
        setMessage(
          `${feedbackMsg} (Not 100% correct: remember to capitalize nouns in German.)`,
        );
      } else {
        setMessage(feedbackMsg);
      }
      timer = setTimeout(() => {
        if (answerState === "correct") {
          setCardsToTest((prev) => prev.slice(1));
        } else {
          setCardsToTest((prev) => [...prev.slice(1), prev[0]]);
        }
        setMessage("");
        setUserInputPlural("");
        setAnswerState("waiting");
      }, TIME_TO_NEXT_QUESTION);
    } else if (answerState === "skipped") {
      setMessage(`Refresher: ${feedbackMsg}`);
      timer = setTimeout(() => {
        setCardsToTest((prev) => [...prev.slice(1), prev[0]]);
        setMessage("");
        setUserInputPlural("");
        setAnswerState("waiting");
      }, TIME_TO_NEXT_QUESTION);
    }
    return () => {
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    answerState,
    setCardsToTest,
    setMessage,
    setUserInputPlural,
    setAnswerState,
    cardsToTest,
  ]);

  const handleSubmit = () => {
    if (answerState !== "waiting") return;
    const attemptNumber = roundCount + 1;
    setRoundCount(attemptNumber);
    setCapReached(roundCap > 0 && attemptNumber >= roundCap);

    if (userInputPlural.trim() === "") {
      setAnswerState("skipped");
      return;
    }
    const isCorrect = evalPlural(userInputPlural, cardsToTest[0].plural);
    setAnswerState(isCorrect ? "correct" : "incorrect");
  };

  const evalPlural = (
    userInputPlural: string,
    targetPlural: string,
  ): boolean => {
    setMessage("");
    const correctAnswer = targetPlural.toLowerCase();

    const userAnswer = userInputPlural.trim().toLowerCase();

    if (userAnswer === correctAnswer) return true;
    return false;
  };

  return (
    <>
      <h2>{TEST_NAMES["plural"].title}</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>Provide the correct plural for the noun given.</h3>
          <p>
            <span className="highlight">Note:</span> Use ü or ä and not ue or
            ae. Use the keyboard shortcuts or the buttons provided.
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
      {testState === "active" && cardsToTest.length > 0 && (
        <section className={classes.pluralGame}>
          <div className={classes.wordsContainer}>
            <div className={classes.originWord}>
              <h3>the {cardsToTest[0].eng}</h3>
            </div>
            <div className={classes.targetWord}>
              <div className={classes.messageContainer}>
                <p>
                  {cardsToTest[0].hasNoSingular
                    ? "Plurale tantum, i.e. No singular"
                    : `${cardsToTest[0].article} ${cardsToTest[0].noun}`}{" "}
                  <span
                    className={`
                    ${classes.feedback}
                     ${answerState === "correct" ? classes.correctGer : ""}
                     ${answerState === "incorrect" ? classes.incorrectGer : ""}`.trim()}
                  >
                    {message}
                  </span>
                </p>
              </div>
              <div className={classes.pluralContainer}>
                <span>die </span>
                <input
                  type="text"
                  id="plural"
                  ref={inputRef}
                  value={userInputPlural}
                  className={classes.pluralAnswer}
                  placeholder="plural form"
                  onChange={(e) => setUserInputPlural(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSubmit();
                    }
                  }}
                  disabled={answerState !== "waiting"}
                />
              </div>

              <SpecialCharacterButtons
                inputRef={inputRef}
                disabled={answerState !== "waiting"}
              />

              <button
                disabled={answerState !== "waiting"}
                onClick={handleSubmit}
                className={classes.submitBtn}
              >
                {userInputPlural.trim() === "" ? "Skip" : "Check"}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PluralGame;
