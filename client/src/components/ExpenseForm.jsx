
import { useState } from "react";

function ExpenseForm({ members, onAddExpense }) {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [paidBy, setPaidBy] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        const cleanedDescription = description.trim();
        const numericAmount = Number(amount);

        if (!cleanedDescription) {
            setError("Please enter an expense description.");
            return;
        }

        if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
            setError("Please enter a valid amount greater than zero.");
            return;
        }

        if (!members.includes(paidBy)) {
            setError("Please select a valid group member.");
            return;
        }

        try {
            setSubmitting(true);

            await onAddExpense({
                description: cleanedDescription,
                amount: numericAmount,
                paidBy
            });

            setDescription("");
            setAmount("");
            setPaidBy("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to add expense. Please try again.");
        } finally {
            setSubmitting(false);
        }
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
                    placeholder="Amount (₹)"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                />

                <select
                    value={paidBy}
                    onChange={(event) => setPaidBy(event.target.value)}
                >
                    <option value="">Select who paid</option>

                    {members.map((member) => (
                        <option key={member} value={member}>
                            {member}
                        </option>
                    ))}
                </select>

                {error && <p className="auth-error">{error}</p>}

                <button
                    type="submit"
                    disabled={submitting || members.length < 2}
                >
                    {submitting ? "Adding..." : "Add Expense"}
                </button>
            </form>
        </div>
    );
}

export default ExpenseForm;
