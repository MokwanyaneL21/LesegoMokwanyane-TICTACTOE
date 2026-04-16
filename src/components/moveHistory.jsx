const MoveHistory = ({ history, timeTravel }) => {
  if (history.length === 0) return null;

  return (
    <div className="history">
      <h3>Move History</h3>
      <ul>
        {history.map((_, index) => (
          <li key={index}>
            <button onClick={() => timeTravel(index)}>
              Go to move {index + 1}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoveHistory;