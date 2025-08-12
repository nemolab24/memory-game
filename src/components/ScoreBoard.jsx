import "../styles/ScoreBoard.css";

function ScoreBoard({ score, highScore, reShuffle, reset }) {
  return (
    <div className="score-board">
      <div className="title-container">
        <h1>Welcome to Pokemon's Memory Game</h1>
        <h3>Test your memory by clicking on every pokemon exactly once!</h3>
      </div>
      <div className="button-container">
        <h2>Score: {score}</h2>
        <h2>High Score: {highScore}</h2>
      </div>
      <div className="button-container">
        <button className="re-shuffle" onClick={reShuffle}>
          Randomize pokemon
        </button>
        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default ScoreBoard;
