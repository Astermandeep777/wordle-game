export function checkGuess(guess, answer) {
    const result = Array.from(guess, (letter) => ({
      letter,
      status: "absent"
    }));
  
    const answerLetters = answer.split("");
    const letterCounts = {};
  
    // Count the letters in the answer.
    for (const letter of answerLetters) {
      letterCounts[letter] = (letterCounts[letter] || 0) + 1;
    }
  
    // First pass: mark correct letters (green).
    for (let i = 0; i < guess.length; i++) {
      if (guess[i] === answer[i]) {
        result[i].status = "correct";
        letterCounts[guess[i]]--;
      }
    }
  
    // Second pass: mark present letters (yellow).
    for (let i = 0; i < guess.length; i++) {
      if (result[i].status === "correct") {
        continue;
      }
  
      const letter = guess[i];
  
      if (letterCounts[letter] > 0) {
        result[i].status = "present";
        letterCounts[letter]--;
      }
    }
  
    return result;
  }