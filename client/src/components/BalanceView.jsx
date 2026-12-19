
function BalanceView({ members, expenses }) {
    const totalSpent = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    const equalShare =
        members.length > 0 ? totalSpent / members.length : 0;

    return (
        <div>
            <h2>Member Balances</h2>

            {members.map((member) => {
                const totalPaid = expenses
                    .filter((expense) => expense.paidBy === member)
                    .reduce(
                        (total, expense) => total + Number(expense.amount),
                        0
                    );

                const balance = totalPaid - equalShare;

                return (
                    <div key={member} className="balance-member">
                        <h3>{member}</h3>

                        <p>
                            Amount Paid: ₹{totalPaid.toFixed(2)}
                        </p>

                        <p>
                            Equal Share: ₹{equalShare.toFixed(2)}
                        </p>

                        <p
                            className={
                                balance > 0.005
                                    ? "balance-owed"
                                    : balance < -0.005
                                    ? "balance-due"
                                    : "balance-settled"
                            }
                        >
                            {balance > 0.005
                                ? `You are owed ₹${balance.toFixed(2)}`
                                : balance < -0.005
                                ? `You owe ₹${Math.abs(balance).toFixed(2)}`
                                : "✓ Settled"}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}

export default BalanceView;
