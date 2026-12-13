
function ExpenseList({ expenses, onDeleteExpense }) {
    return (
        <div>
            <h2>Expense List</h2>

            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                <ul className="expenses-list">
                    {expenses.map((expense) => (
                        <li key={expense._id}>
                            <span className="expense-details">
                                {expense.description} - ₹{expense.amount}
                                {" | Paid by: "}{expense.paidBy?.name}
                            </span>

                            <button
                                onClick={() => onDeleteExpense(expense._id)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ExpenseList;
