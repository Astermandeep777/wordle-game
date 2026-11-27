import { useEffect, useState } from "react";
import Board from "./components/Board";
import Keyboard from "./components/Keyboard";
import useWordle from "./hooks/useWordle";
import { getRandomWord } from "./data/words";

export default function App() {
  const [answer, setAnswer] = useState(getRandomWord);

  const {
    turn,
    currentGuess,
    guesses,
    isCorrect,
    usedKeys,
    message,
    isGameOver,
    handleKeyup,
    resetGame
  } = useWordle(answer);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }

      handleKeyup(event.key);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyup]);

  function playAgain() {
    const newAnswer = getRandomWord();

    setAnswer(newAnswer);
    resetGame(newAnswer);
  }

  return (
    <main className="game">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word!</p>
      </header>

      <section className="instructions">
        <p>
          <span className="green-example">Green</span> = correct position
        </p>
        <p>
          <span className="yellow-example">Yellow</span> = wrong position
        </p>
        <p>
          <span className="grey-example">Grey</span> = not in the word
        </p>
      </section>

      <Board
        guesses={guesses}
        currentGuess={currentGuess}
        turn={turn}
      />

<div
className={`message ${
  message === "Not in the word list!" ? "error" : ""
}`}
aria-live="polite"
>
{message}
</div>

      {isGameOver && (
        <button
          className="play-again"
          onClick={playAgain}
          type="button"
        >
          Play Again
        </button>
      )}

      <Keyboard
        usedKeys={usedKeys}
        onKeyPress={handleKeyup}
      />

      <footer>
        <p>Made with React</p>
      </footer>
    </main>
  );
}