function ExpenseList({ expenses, deleteExpense }) {
  if (expenses.length === 0) {
    return <p>No expenses yet! Add one above 👆</p>;
  }

  return (
    <div className="expense-list">
      <h3>📋 All Expenses</h3>
      {expenses.map((expense) => (
        <div key={expense._id} className="expense-item">
          <span>{expense.title}</span>
          <span className="category">{expense.category}</span>
          <span className="amount">₹{expense.amount}</span>
          <button onClick={() => deleteExpense(expense._id)}>🗑️ Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;