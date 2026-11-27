import Row from "./Row";

export default function Board({
  guesses,
  currentGuess,
  turn
}) {
  return (
    <div className="board">
      {Array.from({ length: 6 }, (_, index) => (
        <Row
          key={index}
          guess={guesses[index]}
          currentGuess={
            index === turn ? currentGuess : null
          }
        />
      ))}
    </div>
  );
}