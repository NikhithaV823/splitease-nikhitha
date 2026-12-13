
function ExpenseSummary({ expenses, members }) {
    const totalSpent = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    const equalShare =
        members.length > 0 ? totalSpent / members.length : 0;

    return (
        <div>
            <h2>Expense Summary</h2>

            <p>Total Spent: ₹{totalSpent.toFixed(2)}</p>

            <p>Group Members: {members.length}</p>

            <p>Equal Share Per Person: ₹{equalShare.toFixed(2)}</p>
        </div>
    );
}

export default ExpenseSummary;
