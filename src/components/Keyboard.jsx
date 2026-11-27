const KEY_ROWS = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["Enter", "z", "x", "c", "v", "b", "n", "m", "Backspace"]
  ];
  
  export default function Keyboard({ usedKeys, onKeyPress }) {
    return (
      <div className="keyboard">
        {KEY_ROWS.map((row, rowIndex) => (
          <div className="keyboard-row" key={rowIndex}>
            {row.map((key) => {
              const status = usedKeys[key];
              const className = [
                "key",
                status,
                key === "Enter" || key === "Backspace"
                  ? "wide"
                  : ""
              ]
                .filter(Boolean)
                .join(" ");
  
              return (
                <button
                  key={key}
                  className={className}
                  onClick={() => onKeyPress(key)}
                  type="button"
                >
                  {key === "Backspace" ? "⌫" : key}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    );
  }