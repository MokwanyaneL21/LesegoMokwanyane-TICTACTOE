const Square =({ value, onClick, index}) => {


  const play =() => {
    onClick(index);
  }

  return (
    <div className="cell" onClick = {play}>
      {value}
    </div>
  )
}

export default Square;