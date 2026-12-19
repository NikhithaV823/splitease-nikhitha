
function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {
    return (
        <div>
            <h2>Expense List</h2>

            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                <ul className="expenses-list">
                    {expenses.map((expense) => (
                        <li key={expense._id}>
                            <div className="expense-details">
                                <strong>{expense.description}</strong>
                                {" - ₹"}
                                {Number(expense.amount).toFixed(2)}
                                {" | Paid by: "}
                                {expense.paidBy}

                                <p className="expense-date">
                                    {new Date(expense.date).toLocaleDateString(
                                        "en-IN",
                                        {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric"
                                        }
                                    )}
                                </p>
                            </div>

                            <div className="expense-actions">
                                <button
                                    type="button"
                                    onClick={() => onEditExpense(expense)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onDeleteExpense(expense._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ExpenseList;
