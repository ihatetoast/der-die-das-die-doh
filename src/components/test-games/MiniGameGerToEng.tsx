import { useEffect, useRef } from "react";
import { useFlashcardLogic } from "../../hooks/useFlashcardLogic.ts";
import GameOver from "../UI/GameOver.tsx";

import classes from "./MiniGame.module.css";
import { GameProps } from "../../types.ts";
import { TEST_NAMES } from "../../testNames.ts";

const MiniGameGerToEng = ({ words, onSessionComplete }: GameProps) => {
  const {
    cardsToTest,
    setCardsToTest,
    userInputNoun,
    setUserInputNoun,
    testState,
    setTestState,
    hint,
    hintState,
    setHintState,
    message,
    setMessage,
    answerState,
    setAnswerState,
  } = useFlashcardLogic(words, "ger-eng-mini");
  //
  useEffect(() => {
    console.log(cardsToTest);
  }, [cardsToTest]);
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

  const evalAnswerEngNoun = (
    userInputNoun: string,
    targetWord: string,
    otherDefs?: string,
  ): boolean => {
    const userAnswer = userInputNoun.trim().toLowerCase();

    // Check for male female etc. in case they don't read directions.
    const genderModifiers = ["male", "female", "woman", "man", "girl", "boy"];
    // but don't warn if actual english word is man, woman, boy, or girl
    if (
      !genderModifiers.includes(targetWord) &&
      genderModifiers.some((mod) => userAnswer.includes(mod))
    ) {
      setMessage("Did you add 'male' or 'female'? Just the noun!");
      return false;
    }

    if (userAnswer === targetWord) {
      return true;
    }
    if (otherDefs) {
      const altDefs = otherDefs.split(", ").map((def) => def.toLowerCase());
      if (altDefs.includes(userAnswer)) return true;
    }
    return false;
  };

  // pause for style change. only let user know correct or incorrect, not answer
  useEffect(() => {
    if (answerState === "incorrect" || answerState === "correct") {
      setTimeout(() => {
        if (answerState === "correct" && hintState === null) {
          setCardsToTest((prev) => prev.slice(1));
        } else {
          setCardsToTest((prev) => [...prev.slice(1), prev[0]]);
        }
        setHintState(null); // Reset for next word
        setUserInputNoun("");
        setMessage("");
        setAnswerState("waiting");
      }, 3000);
    }
  }, [
    answerState,
    setAnswerState,
    hintState,
    setHintState,
    setUserInputNoun,
    setMessage,
    setCardsToTest,
  ]);

  const handleSubmit = () => {
    if (userInputNoun.trim() === "") {
      setAnswerState("skipped");
      return;
    }
    const otherEngDefs = cardsToTest[0].notes.otherEngDefinitions;
    const isCorrect = evalAnswerEngNoun(
      userInputNoun,
      cardsToTest[0].eng,
      otherEngDefs,
    );
    setAnswerState(isCorrect ? "correct" : "incorrect");
  };

  const handleHint = () => {
    setHintState((prev) => {
      if (prev === null) return "scrambled";
      if (prev === "scrambled") return "revealed";
      return prev;
    });
  };
  return (
    <>
      <h2>{TEST_NAMES["ger-eng-mini"].title}</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>
            Given a German noun, enter the English noun in the space provided.
          </h3>

          <p className={classes.hints}>
            Need help? <span className={classes.emoji}>➡</span> "Hint".{" "}
          </p>
          <p className={classes.hints}>
            Still stuck?<span className={classes.emoji}>➡</span>
            "Reveal?"
          </p>
          <p>
            Incorrect or skipped words and words that required a hint will be
            returned to the deck to review. The test is over when the deck is
            empty.
          </p>
          <p>
            <span className="highlight">Note:</span> Do not add modifiers such
            as "male" or "female", i.e. write "student", not "female student".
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
        <section className={classes.gameContainer}>
          <div className={classes.wordsContainer}>
            <div className={classes.originWord}>
              <h3>
                {cardsToTest[0].hasNoSingular
                  ? `${cardsToTest[0].article} ${cardsToTest[0].plural} (no singular)`
                  : `${cardsToTest[0].article} ${cardsToTest[0].noun}`}
              </h3>
            </div>

            <div className={classes.targetWord}>
              <p className={classes.hint}>
                {hintState === "scrambled"
                  ? hint
                  : hintState === "revealed"
                    ? cardsToTest[0].eng
                    : message}
              </p>
              <div className={classes.inputContainer}>
                <span>the</span>
                <input
                  type="text"
                  id="word"
                  value={userInputNoun}
                  ref={inputRef}
                  className={classes.nounAnswer}
                  placeholder="English noun"
                  onChange={(e) => setUserInputNoun(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSubmit();
                    }
                  }}
                  disabled={answerState !== "waiting"}
                />
              </div>

              <div className={classes.btnContainer}>
                <button
                  onClick={handleSubmit}
                  disabled={
                    answerState !== "waiting" || hintState === "revealed"
                  }
                  className={classes.submitBtn}
                >
                  {userInputNoun.trim() === "" ? "Skip" : "Check"}
                </button>
                <button
                  onClick={handleHint}
                  className={`${classes.hintBtn} ${hintState === null ? undefined : classes[hintState]}`}
                  disabled={
                    hintState === "revealed" || answerState !== "waiting"
                  }
                >
                  {hintState === null
                    ? "Hint?"
                    : hintState === "scrambled"
                      ? "Reveal?"
                      : "Reveal"}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default MiniGameGerToEng;
