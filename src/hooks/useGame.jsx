import { useReducer } from "react";
import { checkWinner, checkDraw } from "../utilis/gameLogic.jsx";


const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  history: [],
};

function gameReducer(state, action) {
  switch (action.type) {

    case "MAKE_MOVE": {
      const { index } = action.payload;
      if (state.board[index] || state.winner) return state;

      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;

      const newWinner = checkWinner(newBoard);
      const isDraw = !newWinner && checkDraw(newBoard);

      return {
        ...state,
        board: newBoard,
        winner: newWinner || (isDraw ? "draw" : null),
        currentPlayer:
          newWinner || isDraw
            ? state.currentPlayer
            : state.currentPlayer === "X" ? "O" : "X",
        history: [...state.history, newBoard],
      };
    }

    case "TIME_TRAVEL": {
      const { moveIndex } = action.payload;
      const board = state.history[moveIndex];
      const winner = checkWinner(board);
      const isDraw = !winner && checkDraw(board);

      return {
        ...state,
        board,
        history: state.history.slice(0, moveIndex + 1),
        currentPlayer: moveIndex % 2 === 0 ? "O" : "X",
        winner: winner || (isDraw ? "draw" : null),
      };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export const useGame = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const { board, currentPlayer, winner, history } = state;

  function playMove(index) {
    dispatch({ type: "MAKE_MOVE", payload: { index } });
  }

  function resetGame() {
    dispatch({ type: "RESET" });
  }

  function timeTravel(moveIndex) {
    dispatch({ type: "TIME_TRAVEL", payload: { moveIndex } });
  }

  function getStatus() {
    if (winner === "draw") return "It's a draw!";
    if (winner) return `Player ${winner} wins!`;
    return `Player ${currentPlayer}'s turn`;
  }

  return { board, currentPlayer, winner, history, playMove, resetGame, getStatus, timeTravel };
};