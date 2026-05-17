const ExpenseItem = ({
  expense,
  deleteExpense,
}) => {
  return (
    <div className="expense-card">
      <div>
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
      </div>

      <div className="right">
        <h3>Rs {expense.amount}</h3>

        <button
          onClick={() =>
            deleteExpense(expense.id)
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;