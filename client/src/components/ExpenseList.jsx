
function ExpenseList({ expenses, onDeleteExpense }) {
    return (
        <div>
            <h2>Expense List</h2>

            {expenses.length === 0 ? (
                <p>No expenses added yet.</p>
            ) : (
                <ul>
                    {expenses.map((expense) => (
                        <li key={expense._id}>
                            {expense.description} - ₹{expense.amount}
                            {" | Paid by: "}{expense.paidBy?.name}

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
