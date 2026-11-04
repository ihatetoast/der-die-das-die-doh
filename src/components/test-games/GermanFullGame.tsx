import { useState, useEffect, useRef } from "react";
import { useFlashcardLogic } from "../../hooks/useFlashcardLogic.ts";
import { ArticleType } from "../../types.ts";

import SpecialCharacterButtons from "../UI/SpecialCharacterButtons.tsx";
import GameOver from "../UI/GameOver.tsx";

import classes from "./GermanFullGame.module.css";
// import classes from "./Game.module.css";

import { GameProps } from "../../types.ts";

const GermanFullGame = ({ words, onSessionComplete }: GameProps) => {
  const {
    cardsToTest,
    setCardsToTest,
    userInputNoun,
    setUserInputNoun,
    testState,
    setTestState,
    message,
    setMessage,
    answerState,
    setAnswerState,
  } = useFlashcardLogic(words, "german-full");

  const [userInputArticle, setUserInputArticle] = useState<string>("");
  const [userInputPlural, setUserInputPlural] = useState<string>("");
  const targetWord = cardsToTest[0]?.noun;
  const targetArticle = cardsToTest[0]?.article;
  const targetPlural = cardsToTest[0]?.plural;
  const hasNoPlural = cardsToTest[0]?.hasNoPlural;
  const hasNoSingular = cardsToTest[0]?.hasNoSingular;

  // special chars
  const nounInputRef = useRef<HTMLInputElement>(null);
  const pluralInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (testState === "over") {
      onSessionComplete();
    }
  }, [testState, onSessionComplete]);

  useEffect(() => {
    if (answerState === "incorrect" || answerState === "correct") {
      let feedbackMsg = `${hasNoSingular ? "" : `${targetArticle} ${targetWord}`} ${hasNoPlural ? "" : ` die ${targetPlural}`}`;
      if (cardsToTest[0].genderPair) {
        feedbackMsg =
          feedbackMsg +
          `\nOR ${cardsToTest[0].genderPair.article} ${cardsToTest[0].genderPair.singular} ${cardsToTest[0].genderPair.plural}`;
      }
      setMessage(feedbackMsg);
      setTimeout(() => {
        if (answerState === "correct") {
          setCardsToTest((prev) => prev.slice(1));
        } else {
          setCardsToTest((prev) => [...prev.slice(1), prev[0]]);
        }
        setMessage("");
        setUserInputArticle("");
        setUserInputNoun("");
        setUserInputPlural("");
        setAnswerState("waiting");
      }, 3000);
    } else if (answerState === "skipped") {
      setMessage("");
    }
  }, [
    answerState,
    setAnswerState,
    setCardsToTest,
    setMessage,
    setUserInputNoun,
    setUserInputArticle,
    setUserInputPlural,
    targetPlural,
    targetArticle,
    targetWord,
    hasNoSingular,
    hasNoPlural,
  ]);

  const evalAnswerArticle = (
    userInputArticle: string,
    targetArticle: ArticleType,
  ): boolean => {
    setMessage("");
    const userAnswer = userInputArticle.trim().toLowerCase();
    if (userAnswer === targetArticle) {
      return true;
    }
    return false;
  };

  const evalAnswerGerNoun = (
    userInputNoun: string,
    targetWord: string,
    otherDefs?: string,
  ): boolean => {
    setMessage(""); // to clear any message re hand v Hand
    const userAnswer = userInputNoun.trim().toLowerCase();

    const initial = userInputNoun.trim().charAt(0);
    if (initial !== initial.toUpperCase()) {
      setMessage("Remember: German nouns are capitalized.");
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
          `"${userAnswer}" is also valid, but we were looking for "${targetWord}" this time.`,
        );

        return true;
      }
    }
    return false;
  };

  const evalAnswerPlural = (
    userInputPlural: string,
    targetPlural: string,
  ): boolean => {
    // if there is otherGerDefinitions and the user chose that, there's no plural to eval.
    // double check that if they chose that for noun (not plural),
    //  it's just counted as correct and we move on
    setMessage("");
    const correctAnswer = targetPlural.toLowerCase();
    const userAnswer = userInputPlural.trim().toLowerCase();
    const initial = userInputPlural.trim().charAt(0);
    if (initial !== initial.toUpperCase()) {
      setMessage("Remember: German nouns begin with an uppercase letter.");
    }
    if (userAnswer === correctAnswer) {
      return true;
    }
    return false;
  };

  const allEmpty =
    userInputArticle === "" &&
    !hasNoPlural &&
    userInputNoun.trim() === "" &&
    !hasNoSingular &&
    userInputPlural.trim() === "";

  const handleArticleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setUserInputArticle(value);

    if (["der", "die", "das"].includes(value)) {
      // Auto-focus noun field
      document.getElementById("word")?.focus();
    }
  };

  const handleSubmit = () => {
    if (allEmpty) {
      setAnswerState("skipped");
      return;
    }
    const otherGerDefs = cardsToTest[0].notes.otherGerDefinitions;
    // eval and ret early if they entered a genderPair. No "other defs", so no need for that
    if (cardsToTest[0].genderPair) {
      const articleRight =
        userInputArticle === cardsToTest[0].genderPair.article;
      const nounRight =
        userInputNoun.toLowerCase() ===
        cardsToTest[0].genderPair.singular.toLowerCase();
      const pluralRight =
        userInputPlural.toLowerCase() ===
        cardsToTest[0].genderPair.plural.toLowerCase();

      if (articleRight && nounRight && pluralRight) {
        setAnswerState("correct");
        return;
      }
    }

    // if user enters one of the other defs, we don't have plural for that. not a true database. Just check for noun and article
    // give them a note, remove from deck.
    if (otherGerDefs) {
      const otherNoun = otherGerDefs
        .replace(/^(der|die|das)\s+/i, "")
        .toLowerCase();

      if (
        userInputArticle === cardsToTest[0].article &&
        userInputNoun.toLowerCase() === otherNoun
      ) {
        setMessage(
          `That's correct! We were looking for: ${cardsToTest[0].article} ${cardsToTest[0].noun}, die ${cardsToTest[0].plural}`,
        );
        setAnswerState("correct");
        return;
      }
    }

    const nounRight = hasNoSingular
      ? true
      : evalAnswerGerNoun(userInputNoun, targetWord, otherGerDefs);
    const articleRight = hasNoSingular
      ? true
      : evalAnswerArticle(userInputArticle, targetArticle);
    // handle plurale tantum aka only plural like pants scissors people
    const pluralRight = hasNoPlural
      ? true
      : evalAnswerPlural(userInputPlural, targetPlural);

    const isCorrect = articleRight && nounRight && pluralRight;
    setAnswerState(isCorrect ? "correct" : "incorrect");
  };

  return (
    <>
      <h2>English to German Test</h2>
      {testState === "waiting" && (
        <div className={classes.instructions}>
          <h3>
            Given an English noun, please supply the correct German article,
            translation, and plural form.
          </h3>
          <p>
            Test is over when all nouns were answered with the correct article,
            translation, and plural and witout the use of hints.
          </p>
          <p>
            <span className="highlight">Note:</span> Please use the correct
            umlaut vowel and not the non-umlaut equivalent (i.e. Use ü or ä and
            not ue or ae).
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
          <div className={classes.englishWord}>
            <h3>English: the {cardsToTest[0].eng}</h3>
          </div>
          <div className={classes.wordsContainer}>
            <div className={classes.germanAnswers}>
              <p
                className={`
                  ${classes.message} 
                  ${answerState === "correct" ? classes.correctGer : ""}
                  ${answerState === "incorrect" ? classes.incorrectGer : ""}`.trim()}
              >
                {message}
              </p>

              {hasNoSingular ? (
                <p>{`die ${cardsToTest[0]?.plural} is plurale tantum, (ie has no singular form)`}</p>
              ) : (
                <>
                  <div>
                    <input
                      type="text"
                      autoFocus={testState === "active"}
                      id="article"
                      list="articles"
                      value={userInputArticle}
                      placeholder="der/die/das"
                      onChange={handleArticleChange}
                      className={classes.articleAnswer}
                    />
                    <datalist id="articles">
                      <option>der</option>
                      <option>die</option>
                      <option>das</option>
                    </datalist>
                  </div>
                  <input
                    type="text"
                    id="word"
                    ref={nounInputRef}
                    value={userInputNoun}
                    placeholder="singular"
                    onChange={(e) => setUserInputNoun(e.target.value)}
                    className={classes.nounAnswer}
                  />
                  <SpecialCharacterButtons inputRef={nounInputRef} />
                </>
              )}

              <div className={classes.germanPlural}>
                {hasNoPlural ? (
                  <p>{`${cardsToTest[0]?.noun} is singulare tantum in German, (ie has no plural form).`}</p>
                ) : (
                  <>
                    <div className={classes.pluralContainer}>
                      <span>die</span>
                      <input
                        type="text"
                        id="plural"
                        value={userInputPlural}
                        ref={pluralInputRef}
                        className={classes.pluralAnswer}
                        placeholder="plural"
                        onChange={(e) => setUserInputPlural(e.target.value)}
                        onKeyDown={(e) => {
                          if (
                            e.key === "Enter" &&
                            userInputArticle !== null &&
                            userInputNoun !== "" &&
                            userInputPlural !== ""
                          ) {
                            handleSubmit();
                          }
                        }}
                      />
                    </div>
                    <SpecialCharacterButtons inputRef={pluralInputRef} />
                  </>
                )}
              </div>

              <div className={classes.btnContainer}>
                <button
                  onClick={handleSubmit}
                  disabled={answerState !== "waiting"}
                  className={classes.submitBtn}
                >
                  {allEmpty ? "Skip" : "Check"}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default GermanFullGame;
