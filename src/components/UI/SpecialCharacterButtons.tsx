import classes from "./SpecialCharacterButtons.module.css";
import { SpecialCharacter } from "../../types";
import { useEffect } from "react";

const SPECIAL_CHARACTERS: SpecialCharacter[] = [
  { char: "Ä", code: "1" },
  { char: "ä", code: "2" },
  { char: "Ö", code: "3" },
  { char: "ö", code: "4" },
  { char: "Ü", code: "5" },
  { char: "ü", code: "6" },
  { char: "ß", code: "7" },
];
const SpecialCharacterButtons = ({
  inputRef,
  disabled = false,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  disabled?: boolean;
}) => {
  const insertChar = (char: string) => {
    if (!inputRef.current) return;
    const inputBox = inputRef.current;
    const selectionStart = inputBox.selectionStart ?? 0;
    const selectionEnd = inputBox.selectionEnd ?? 0;
    const value = inputBox.value;
    // leave red squiggles until this ia actually used. fix then.
    const newValue =
      value.slice(0, selectionStart) + char + value.slice(selectionEnd);

    inputBox.value = newValue;
    inputBox.setSelectionRange(selectionStart + 1, selectionStart + 1);
    inputBox.focus();
  };

  useEffect(() => {
    if (disabled) return;
    if (!inputRef.current) return;
    const inputBox = inputRef.current;
    const handleKeyDown = (e: KeyboardEvent) => {
      const umlaut = SPECIAL_CHARACTERS.find((char) => char.code === e.key);
      if (umlaut) {
        e.preventDefault();
        insertChar(umlaut.char);
      }
    };

    inputBox.addEventListener("keydown", handleKeyDown);
    return () => inputBox.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled]);

  return (
    <div className={classes.germanKeysCont}>
      {SPECIAL_CHARACTERS.map((char) => (
        <button
          key={char.code}
          tabIndex={-1}
          aria-label={`insert ${char.char}`}
          onClick={() => insertChar(char.char)}
          className={classes.umlautBtn}
          disabled={disabled}
        >
          {char.char}
        </button>
      ))}
    </div>
  );
};

export default SpecialCharacterButtons;
