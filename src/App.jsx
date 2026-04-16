import './App.css';
import {useGame} from "./hooks/useGame.jsx";
import Board from "./components/Board.jsx";
import Status from "./components/Status.jsx";
import MoveHistory from "./components/moveHistory.jsx";

function App() {
  const { board, playMove, getStatus, resetGame, history, timeTravel } = useGame();

  return (
    <main>
      <h1>tic tac toe</h1>
      <Board board={board} playMove={playMove} />
      <Status status={getStatus()} />
      <button onClick={resetGame}>Reset Game</button>
      <MoveHistory history={history} timeTravel={timeTravel} />
    </main>
  );
}

export default App
