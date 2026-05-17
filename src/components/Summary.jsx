const Summary = ({ expenses }) => {
  const total = expenses.reduce(
    (acc, curr) => acc + curr.amount,
    0
  );

  return (
    <div className="summary">
      <h2>Total: Rs {total}</h2>
    </div>
  );
};

export default Summary;