
import { useState } from "react";

function ExpenseForm({ members, onAddExpense }) {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [paidBy, setPaidBy] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (
            description.trim() === "" ||
            Number(amount) <= 0 ||
            paidBy === ""
        ) {
            alert("Please enter valid expense details.");
            return;
        }

        const newExpense = {
            id: Date.now(),
            description: description.trim(),
            amount: Number(amount),
            paidBy: paidBy
        };

        onAddExpense(newExpense);

        setDescription("");
        setAmount("");
        setPaidBy("");
    }

    return (
        <div>
            <h2>Add Expense</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Expense description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />

                <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Amount"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                />

                <select
                    value={paidBy}
                    onChange={(event) => setPaidBy(event.target.value)}
                >
                    <option value="">Select who paid</option>

                    {members.map((member, index) => (
                        <option key={index} value={member}>
                            {member}
                        </option>
                    ))}
                </select>

                <button type="submit" disabled={members.length < 2|| description==""||amount==""||paidBy==""}>
                    Add Expense
                </button>
            </form>
        </div>
    );
}

export default ExpenseForm;
