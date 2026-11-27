import { useState } from "react";
import { checkGuess } from "../utils/checkGuess";
import { VALID_WORDS } from "../data/words";

const MAX_TURNS = 6;
const WORD_LENGTH = 5;

export default function useWordle(answer) {
  const [turn, setTurn] = useState(0);
  const [currentGuess, setCurrentGuess] = useState("");
  const [guesses, setGuesses] = useState(
    Array(MAX_TURNS).fill(null)
  );
  const [isCorrect, setIsCorrect] = useState(false);
  const [usedKeys, setUsedKeys] = useState({});
  const [message, setMessage] = useState("");
  
  const isGameOver = isCorrect || turn >= MAX_TURNS;

  function submitGuess() {
    if (isGameOver) return;

    if (currentGuess.length !== WORD_LENGTH) {
      setMessage("Please enter a 5-letter word.");
      return;
    }

    if (!VALID_WORDS.has(currentGuess)) {
        setMessage("Not in the word list!");
        setCurrentGuess("");
        return;
      }

    const guess = currentGuess.toLowerCase().trim();
    const result = checkGuess(guess, answer);

    // Save the guess in the current row.
    setGuesses((previous) => {
      const updated = [...previous];
      updated[turn] = result;
      return updated;
    });

    setUsedKeys((previous) => {
      const updated = { ...previous };

      for (const item of result) {
        const oldStatus = updated[item.letter];

        if (
          item.status === "correct" ||
          (item.status === "present" && oldStatus !== "correct") ||
          (!oldStatus)
        ) {
          updated[item.letter] = item.status;
        }
      }

      return updated;
    });

    const won = guess === answer;

    setIsCorrect(won);
    setTurn((previous) => previous + 1);
    setCurrentGuess("");
    setMessage(
      won
        ? "You got it! 🎉"
        : turn === MAX_TURNS - 1
          ? `Game over! The word was ${answer.toUpperCase()}.`
          : ""
    );
  }

  function handleKeyup(key) {
    if (isGameOver) return;

    if (key === "Enter") {
      submitGuess();
      return;
    }

    if (key === "Backspace") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
      return;
    }

    if (/^[a-zA-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((previous) => previous + key.toLowerCase());
      setMessage("");
    }
  }

  function resetGame(newAnswer) {
    setTurn(0);
    setCurrentGuess("");
    setGuesses(Array(MAX_TURNS).fill(null));
    setIsCorrect(false);
    setUsedKeys({});
    setMessage("");
  }

  return {
    turn,
    currentGuess,
    guesses,
    isCorrect,
    usedKeys,
    message,
    isGameOver,
    handleKeyup,
    resetGame
  };
}