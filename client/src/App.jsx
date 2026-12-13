
import { useState, useEffect } from "react";
import API from "./api/axios";

import GroupSetup from "./components/GroupSetup";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import BalanceView from "./components/BalanceView";
import "./App.css";

function App() {
    const [tripName, setTripName] = useState("");
    const [members, setMembers] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch people and expenses when the app starts
    useEffect(() => {
        async function fetchData() {
            try {
                const [peopleResponse, expensesResponse] =
                    await Promise.all([
                        API.get("/people"),
                        API.get("/expenses")
                    ]);

                setMembers(peopleResponse.data);
                setExpenses(expensesResponse.data);
                setError("");
            } catch (error) {
                setError("Unable to connect to the server. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    // Add a person
    async function handleAddMember(name) {
        try {
            const response = await API.post("/people", { name });
            setMembers([...members, response.data]);
            setError("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to add member.");
        }
    }

    // Remove a person
    async function handleRemoveMember(memberToRemove) {
        const hasPaidExpenses = expenses.some(
            (expense) => expense.paidBy?._id === memberToRemove._id
        );

        if (hasPaidExpenses) {
            alert(
                `${memberToRemove.name} has already paid for expenses and cannot be removed.`
            );
            return;
        }

        try {
            await API.delete(`/people/${memberToRemove._id}`);

            setMembers(
                members.filter(
                    (member) => member._id !== memberToRemove._id
                )
            );
            setError("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to remove member.");
        }
    }

    // Add an expense
    async function handleAddExpense(newExpense) {
        try {
            const response = await API.post("/expenses", newExpense);
            setExpenses([...expenses, response.data]);
            setError("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to add expense.");
        }
    }

    // Delete an expense
    async function handleDeleteExpense(id) {
        try {
            await API.delete(`/expenses/${id}`);

            setExpenses(
                expenses.filter((expense) => expense._id !== id)
            );
            setError("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete expense.");
        }
    }

    if (loading) {
        return <p>Loading SplitEasy...</p>;
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>SplitEasy</h1>
                <p>Share expenses. Settle easily.</p>
            </header>

            {error && <p className="error-message">{error}</p>}

            <div className="section">
                <GroupSetup
                    tripName={tripName}
                    setTripName={setTripName}
                    members={members}
                    onAddMember={handleAddMember}
                    onRemoveMember={handleRemoveMember}
                />
            </div>

            <div className="section">
                <ExpenseForm
                    members={members}
                    onAddExpense={handleAddExpense}
                />
            </div>

            <div className="section">
                <ExpenseList
                    expenses={expenses}
                    onDeleteExpense={handleDeleteExpense}
                />
            </div>

            <div className="section">
                <ExpenseSummary
                    expenses={expenses}
                    members={members}
                />
            </div>

            <div className="section">
                <BalanceView
                    members={members}
                    expenses={expenses}
                />
            </div>
        </div>
    );
}

export default App;
