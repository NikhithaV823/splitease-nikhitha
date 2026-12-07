
import { useState } from "react";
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

    function handleAddExpense(newExpense) {
        setExpenses([...expenses, newExpense]);
    }

    function handleDeleteExpense(id) {
        setExpenses(
            expenses.filter((expense) => expense.id !== id)
        );
    }

    function handleRemoveMember(memberToRemove) {
      const hasPaidExpenses = expenses.some(
        (expense) => expense.paidBy === memberToRemove
      );

      if (hasPaidExpenses) {
        alert(
            `${memberToRemove} has already paid for expenses and cannot be removed.`
        );
        return;
      }

      setMembers(
        members.filter((member) => member !== memberToRemove)
      );
    }

    return (
    <div className="app-container">
        <header className="app-header">
            <h1>SplitEasy</h1>
            <p>Share expenses. Settle easily.</p>
        </header>

        <div className="section">
            <GroupSetup
                tripName={tripName}
                setTripName={setTripName}
                members={members}
                setMembers={setMembers}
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
