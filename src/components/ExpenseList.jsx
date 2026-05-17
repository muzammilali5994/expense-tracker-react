import ExpenseItem from "./ExpenseItem";

const ExpenseList = ({
  expenses,
  deleteExpense,
}) => {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p>No Expenses Added</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}
    </div>
  );
};

export default ExpenseList;