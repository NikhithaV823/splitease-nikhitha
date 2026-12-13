
function BalanceView({ members, expenses }) {
    const totalSpent = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    const equalShare =
        members.length > 0 ? totalSpent / members.length : 0;

    return (
        <div>
            <h2>Member Balances</h2>

            {members.map((member) => {
                const totalPaid = expenses
                    .filter(
                        (expense) => expense.paidBy?._id === member._id
                    )
                    .reduce(
                        (total, expense) => total + expense.amount,
                        0
                    );

                const balance = totalPaid - equalShare;

                return (
                    <div key={member._id} className="balance-member">
                        <h3>{member.name}</h3>

                        <p>Amount Paid: ₹{totalPaid.toFixed(2)}</p>

                        <p>Equal Share: ₹{equalShare.toFixed(2)}</p>

                        <p className={
                            balance > 0
                                ? "balance-owed"
                                : balance < 0
                                ? "balance-due"
                                : "balance-settled"
                        }>
                            {balance > 0
                                ? `You are owed ₹${balance.toFixed(2)}`
                                : balance < 0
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
