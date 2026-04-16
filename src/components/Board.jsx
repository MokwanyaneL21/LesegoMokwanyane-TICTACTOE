import Square from "./Square.jsx";

const Board = ({board, playMove}) => {

  return (
    <div className="board">
      {
        board.map((square, index) => <Square key= {index} index={index} value={square} onClick={playMove}/>)
      }
    </div>
  )
}

export default Board;