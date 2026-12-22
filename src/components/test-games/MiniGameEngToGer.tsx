import { useState, useEffect, useRef } from "react";
import { useFlashcardLogic } from "../../hooks/useFlashcardLogic.ts";
import { ArticleType } from "../../types.ts";

import SpecialCharacterButtons from "../UI/SpecialCharacterButtons.tsx";
import GameOver from "../UI/GameOver.tsx";

import classes from "./MiniGame.module.css";
import { GameProps } from "../../types.ts";
import { TEST_NAMES } from "../../testNames.ts";

const MiniGameEngToGer = ({ words, onSessionComplete }: GameProps) => {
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
  } = useFlashcardLogic(words, "eng-ger-mini");
  const [userInputArticle, setUserInputArticle] = useState<ArticleType | null>(
    null,
  );
  const [articleIsCorrect, setArticleIsCorrect] = useState<boolean | null>(
    null,
  );
  const [gerNounIsCorrect, setGerNounIsCorrect] = useState<boolean | null>(
    null,
  );

  const targetWord = cardsToTest[0]?.noun;

  // for focus to return to first button after loading and play has started.
  const derButtonRef = useRef<HTMLButtonElement>(null);
  // for special characters in input (ü)
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (testState === "active" && answerState === "waiting") {
      derButtonRef.current?.focus();
    }
  }, [answerState, testState]);

  useEffect(() => {
    if (testState === "over") {
      onSessionComplete();
    }
  }, [testState, onSessionComplete]);

  useEffect(() => {
    if (cardsToTest.length > 0 && cardsToTest[0]?.genderPair) {
      const articleRight =
        userInputArticle === cardsToTest[0].genderPair.article;
      const nounRight =
        userInputNoun.trim().toLowerCase() ===
        cardsToTest[0].genderPair.singular.toLowerCase();

      if (articleRight && nounRight) {
        setAnswerState("correct");
        return;
      }
    }
  }, [cardsToTest, userInputArticle, userInputNoun, setAnswerState]);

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
        setUserInputArticle(null);
        setMessage("");
        setAnswerState("waiting");
        setArticleIsCorrect(null);
        setGerNounIsCorrect(null);
      }, 2500);
    }
  }, [
    answerState,
    hintState,
    setAnswerState,
    setCardsToTest,
    setHintState,
    setMessage,
    setUserInputNoun,
    setUserInputArticle,
    setArticleIsCorrect,
    setGerNounIsCorrect,
  ]);

  const evalAnswerGerNoun = (
    userInputNoun: string,
    targetWord: string,
    otherDefs?: string,
  ): boolean => {
    setMessage(""); // to clear any message re hand v Hand
    const userAnswer = userInputNoun.trim().toLowerCase();

    // don't count as wrong, but if user doesn't cap first letter, put a note in hint box reminding them.
    const initial = userInputNoun.trim().charAt(0);
    if (initial !== initial.toUpperCase()) {
      setMessage("Remember: German nouns begin with an uppercase letter.");
    }
    // to lower case for both to account for sloppy NOuns or crazy sHift keys
    if (userAnswer === targetWord.toLowerCase()) {
      return true;
    }

    if (otherDefs) {
      const otherGerDefs = otherDefs
        .split(", ")
        .map((def) => def.replace(/^(der|die|das)\s+/i, "").toLowerCase());
      if (otherGerDefs.includes(userAnswer)) {
        setMessage(
          `Excellent! That's another (correct!) definition. We were looking for ${targetWord}.`,
        );
        return true;
      }
    }
    return false;
  };

  const handleSubmit = () => {
    if (cardsToTest.length === 0) return;
    // both empty
    if (userInputNoun.trim() === "" && userInputArticle === null) {
      setAnswerState("skipped");
      return;
    }
    // input in but article not selected
    if (userInputArticle === null && userInputNoun.trim() !== "") {
      setMessage("Please select an article (der/die/das)");
      return;
    }

    const otherGerDefs = cardsToTest[0]?.notes.otherGerDefinitions;

    const nounRight = evalAnswerGerNoun(
      userInputNoun,
      targetWord,
      otherGerDefs,
    );

    const articleRight =
      userInputArticle === cardsToTest[0].article ||
      cardsToTest[0]?.genderPair?.article === userInputArticle;

    const isCorrect = articleRight && nounRight;
    setArticleIsCorrect(articleRight);
    setGerNounIsCorrect(nounRight);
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
      <h2>{TEST_NAMES["eng-ger-mini"].title}</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>
            Given an English noun, choose the appropriate article button and
            enter the German noun in the space provided.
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
            <span className="highlight">Note:</span> Please use the umlaut and
            not the umlaut replacement (ü and not ue).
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
              <h3> the {cardsToTest[0].eng}</h3>
            </div>

            <div className={classes.targetWord}>
              <p className={classes.hint}>
                {hintState === "scrambled"
                  ? hint
                  : hintState === "revealed"
                    ? `${cardsToTest[0].article} ${targetWord}`
                    : message}
              </p>

              <div className={classes.articleButtonContainer}>
                <button
                  autoFocus={testState === "active"}
                  ref={derButtonRef}
                  className={`
                      ${userInputArticle === "der" ? `${classes.selected}` : ""}
                      ${userInputArticle === "der" && articleIsCorrect ? `${classes.correct}` : ""}
                      ${userInputArticle === "der" && articleIsCorrect === false ? `${classes.incorrect}` : ""}
                    `.trim()}
                  onClick={() => setUserInputArticle("der")}
                >
                  der
                </button>
                <button
                  className={`
                      ${userInputArticle === "die" ? `${classes.selected}` : ""}
                      ${userInputArticle === "die" && articleIsCorrect ? `${classes.correct}` : ""}
                      ${userInputArticle === "die" && articleIsCorrect === false ? `${classes.incorrect}` : ""}
                    `.trim()}
                  onClick={() => setUserInputArticle("die")}
                >
                  die
                </button>
                <button
                  className={`
                      ${userInputArticle === "das" ? `${classes.selected}` : ""}
                      ${userInputArticle === "das" && articleIsCorrect ? `${classes.correct}` : ""}
                      ${userInputArticle === "das" && articleIsCorrect === false ? `${classes.incorrect}` : ""}
                    `.trim()}
                  onClick={() => setUserInputArticle("das")}
                >
                  das
                </button>
              </div>

              <input
                type="text"
                id="word"
                value={userInputNoun}
                placeholder="German noun"
                ref={inputRef}
                onChange={(e) => setUserInputNoun(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
                className={`
                  ${classes.nounAnswer} 
                    ${gerNounIsCorrect ? classes.correctGer : ""}
                    ${gerNounIsCorrect === false ? classes.incorrectGer : ""}
                  `.trim()}
              />
              <SpecialCharacterButtons
                inputRef={inputRef}
                disabled={answerState !== "waiting"}
              />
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

export default MiniGameEngToGer;
