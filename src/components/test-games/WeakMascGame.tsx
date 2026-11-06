import { useState, useEffect } from "react";

import {
  WeakMascAnswer,
  VocabEntry,
  AnswerState,
  GameState,
  GameProps,
} from "../../types";

import classes from "./WeakMascGame.module.css";
import Timer from "../Timer";
import GameOver from "../UI/GameOver.tsx";

const TIME_TO_GUESS = 5000;
const TIME_TO_NEXT_QUESTION = 2000;
const MAX_ROUNDS = 3;

const WeakMascGame = ({ words, onSessionComplete }: GameProps) => {
  const [cardsToTest, setCardsToTest] = useState<VocabEntry[]>([]);
  const [cardsToReview, setCardsToReview] = useState<VocabEntry[]>([]);
  const [answerState, setAnswerState] = useState<AnswerState>("waiting");
  const [testState, setTestState] = useState<GameState>("waiting");
  const [userChoice, setUserChoice] = useState<WeakMascAnswer | "">("");
  const [consecutiveSkips, setConsecutiveSkips] = useState(0); // so if they die during the game, ...
  const [isReviewRound, setIsReviewRound] = useState(false);

  useEffect(() => {
    if (words.length > 0) setCardsToTest([...words]);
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

  const handleSkipped = () => {
    setConsecutiveSkips((prev) => prev + 1); // reset to 0 when answered right or wrong

    if (consecutiveSkips + 1 >= MAX_ROUNDS * cardsToTest.length) {
      setTestState("over");
      return;
    }

    setAnswerState("skipped");
    // send to cards to review deck
    setCardsToReview((prev) => [...prev, cardsToTest[0]]);

    // delay for user to see it was skipped
    setTimeout(() => {
      setAnswerState("waiting");
    }, 500);
  };

  const handleUserAnswerSelect = (answer: WeakMascAnswer) => {
    setConsecutiveSkips(0);
    setUserChoice(answer);
    const currentCard = cardsToReview[0];
    let isCorrect;
    // TODO: FIX!!
    if (cardsToTest[0].article === "der") {
      isCorrect =
        (answer === "yes" && cardsToTest[0].weakMasculine) ||
        (answer === "no" && !cardsToTest[0].weakMasculine);
    } else {
      isCorrect = answer === "not-masc";
    }

    setAnswerState(isCorrect ? "correct" : "incorrect");
    setTimeout(() => {
      if (isCorrect) {
        setCardsToTest((prev) => prev.slice(1));
      } else if (!isReviewRound) {
        setCardsToReview((prev) => [...prev, currentCard]);
        setCardsToTest((prev) => prev.slice(1));
      } else {
        // send to cards to review deck
        setCardsToReview((prev) => prev.slice(1));
      }
      setAnswerState("waiting");
    }, TIME_TO_NEXT_QUESTION);
  };
  return (
    <>
      <h2>Spot the weakling!</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>
            Given a noun, decide if it's schwach (a weak masculine noun), normal
            masculine, or not masculine at all (feminine or neuter).
          </h3>
          <p>
            Don't be wishy-washy namby-pamby, Bambi. You have{" "}
            {TIME_TO_GUESS / 1000} seconds.
          </p>
          <p>
            Jung → Schwach (z.B. Ich sehe den Jung
            <span className="highlight">en</span>.)
          </p>
          <p>Hund → Normal (z.B. Ich sehe den Hund.)</p>
          <p>Buch → Nicht mask. (z.B. Ich lese das Buch.)</p>
          <p>Natur → Nicht mask. (z.B. Ich liebe die Natur.)</p>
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
            key={cardsToTest[0]?.id || null}
            duration={TIME_TO_GUESS}
            answerState={answerState}
            onTimesUp={handleSkipped}
          />
          <section className={classes.weakMascGame}>
            <div className={classes.gameCard}>
              <div className={classes.gameWord}>
                <h3>{cardsToTest[0]?.noun} </h3>
              </div>
              <div className={classes.gameWeakMasc}>
                <button
                  onClick={() => handleUserAnswerSelect("yes")}
                  data-state={userChoice === "yes" ? answerState : undefined}
                  disabled={answerState !== "waiting"}
                >
                  Schwach
                </button>
                <button
                  onClick={() => handleUserAnswerSelect("no")}
                  data-state={userChoice === "no" ? answerState : undefined}
                  disabled={answerState !== "waiting"}
                >
                  Normal
                </button>
                <button
                  onClick={() => handleUserAnswerSelect("not-masc")}
                  data-state={
                    userChoice === "not-masc" ? answerState : undefined
                  }
                  disabled={answerState !== "waiting"}
                >
                  Nicht mask.
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default WeakMascGame;
