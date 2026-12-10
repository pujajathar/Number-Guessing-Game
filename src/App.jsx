
import { useState } from "react";
import "./App.css";

function App() {

  const [number, setNumber] = useState(
    Math.floor(Math.random() * 20) + 1
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState(
    "Guess a number between 1 and 20!"
  );
  const [attempts, setAttempts] = useState(0);
  const [won, setWon] = useState(false);

  const [isPlaying, setIsPlaying] = useState(true);

  const [difficulty, setDifficulty] = useState("Medium");

  const ranges = {
  Easy: 10,
  Medium: 20,
  Hard: 100
};

  function handleExit() {
  setIsPlaying(false);
}

function handleDifficultyChange(level) {
  setDifficulty(level);

  const maxNumber = ranges[level];

  setNumber(Math.floor(Math.random() * maxNumber) + 1);

  setGuess("");
  setAttempts(0);
  setWon(false);
  setMessage("Guess a number between 1 and " + maxNumber + "!");
}

  function checkGuess() {
    const userGuess = Number(guess);

    if (
  !guess ||
  userGuess < 1 ||
  userGuess > ranges[difficulty]
) {
  setMessage(
    `Enter a number between 1 and ${ranges[difficulty]}.`
  );
  return;
}

    setAttempts(attempts + 1);

    if (userGuess === number) {
      setMessage("🎉 Correct! You won!");
      setWon(true);
    } else if (userGuess < number) {
      setMessage("Too low! Try again.");
    } else {
      setMessage("Too high! Try again.");
    }

    setGuess("");
  }
function playAgain() {
  const maxNumber = ranges[difficulty];

  setNumber(Math.floor(Math.random() * maxNumber) + 1);
  setGuess("");
  setAttempts(0);
  setWon(false);
  setMessage(
    `Guess a number between 1 and ${maxNumber}!`
  );
  setIsPlaying(true);
}

    if (!isPlaying) {
        return (
        <div className="game">
        <h1>Thanks for playing! 👋</h1>
        <button onClick={() => setIsPlaying(true)}>
            Play Again
        </button>
        </div>
    );
  }

  return (
    <div className="game">
      <h1>🔢 Guess the Number!</h1>

      <h3>Select Difficulty</h3>

      <select
        value={difficulty}
        onChange={(e) => handleDifficultyChange(e.target.value)}
        disabled={won}
      >
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <p>Pick a number between 1 and {ranges[difficulty]}.</p>

    <input
      type="number"
      min="1"
      max={ranges[difficulty]}
      value={guess}
      onChange={(e) => setGuess(e.target.value)}
      placeholder="Your guess"
    />

      <button onClick={checkGuess} disabled={won}>
        Guess!
      </button>

      <h2>{message}</h2>

      <p>Attempts: {attempts}</p>

      <button onClick={playAgain}>
        Play Again
      </button>

        <button onClick={handleExit}>
        Exit Game
      </button>
      
    </div>
  );
}
export default App;
