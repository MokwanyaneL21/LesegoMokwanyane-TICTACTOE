

//How the game works

export const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], 
    [2, 4, 6],
];

export const checkWinner = (board) => {

  for (let index = 0; index < winningLines.length; index++) {
    const [a, b, c] = winningLines[index];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

};

export const checkDraw = (board) => { 
  return board.every((square) => square !== null);
};
