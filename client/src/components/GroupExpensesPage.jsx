import { useEffect, useState, useRef } from "react";
import API from "../api/axios";

import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import BalanceView from "./BalanceView";


function GroupExpensesPage({ group, onBack, onUpdateGroup, onLogout }) {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    // Group management states
    const [showAddMemberForm, setShowAddMemberForm] = useState(false);
    const [newMemberName, setNewMemberName] = useState("");

    const [showRenameForm, setShowRenameForm] = useState(false);
    const [renamedGroupName, setRenamedGroupName] = useState(group.name);

    const [savingGroupChanges, setSavingGroupChanges] = useState(false);
    const [deletingGroup, setDeletingGroup] = useState(false);

    const [editingExpense, setEditingExpense] = useState(null);
    const [editDescription, setEditDescription] = useState("");
    const [editAmount, setEditAmount] = useState("");
    const [editPaidBy, setEditPaidBy] = useState("");
    const [editError, setEditError] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);
    const editFormRef = useRef(null);

    useEffect(() => {
        fetchExpenses();
    }, [group._id]);

    async function fetchExpenses() {
        try {
            setLoading(true);
            const response = await API.get(
                `/groups/${group._id}/expenses`
            );

            setExpenses(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load group expenses."
            );
        } finally {
            setLoading(false);
        }
    }
    async function handleAddMember(event) {
        event.preventDefault();

        const memberName = newMemberName.trim();

        if (!memberName) {
            setError("Please enter a member name.");
            return;
        }

        if (group.members.some(
            (member) => member.toLowerCase() === memberName.toLowerCase()
        )) {
            setError("This member already exists in the group.");
            return;
        }

        if (group.members.length >= 6) {
            setError("A group cannot have more than 6 members.");
            return;
        }

        try {
            setSavingGroupChanges(true);
            setError("");
            setSuccess("");

            const response = await API.post(
                `/groups/${group._id}/members`,
                { member: memberName }
            );

            onUpdateGroup(response.data.group);
            setNewMemberName("");
            setShowAddMemberForm(false);
            setSuccess("Member added successfully!");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to add member."
            );
        } finally {
            setSavingGroupChanges(false);
        }
    }

   async function handleAddExpense(expenseData) {
        setError("");
        setSuccess("");

        const response = await API.post(
            `/groups/${group._id}/expenses`,
            expenseData
        );

        setExpenses((previous) => [response.data.expense, ...previous]);
        setSuccess("Expense added successfully!");
    }
    async function handleRenameGroup(event) {
        event.preventDefault();

        const name = renamedGroupName.trim();

        if (!name) {
            setError("Please enter a group name.");
            return;
        }

        try {
            setSavingGroupChanges(true);
            setError("");
            setSuccess("");

            const response = await API.put(
                `/groups/${group._id}`,
                { name }
            );

            onUpdateGroup(response.data.group);
            setShowRenameForm(false);
            setSuccess("Group renamed successfully!");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to rename group."
            );
        } finally {
            setSavingGroupChanges(false);
        }
    }
    async function handleDeleteGroup() {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${group.name}"? This will also permanently delete all its expenses.`
        );

        if (!confirmed) return;

        try {
            setDeletingGroup(true);
            setError("");
            setSuccess("");

            await API.delete(`/groups/${group._id}`);

            sessionStorage.removeItem("selectedGroupId");
            onBack();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete the group."
            );
        } finally {
            setDeletingGroup(false);
        }
    }

    function handleEditExpense(expense) {
        setEditingExpense(expense);
        setEditDescription(expense.description);
        setEditAmount(String(expense.amount));
        setEditPaidBy(expense.paidBy);
        setEditError("");
        setSuccess("");

        setTimeout(() => {
            editFormRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);
    }

    async function handleUpdateExpense(event) {
        event.preventDefault();
        setEditError("");
        setSuccess("");

        const description = editDescription.trim();
        const amount = Number(editAmount);

        if (!description) {
            setEditError("Please enter an expense description.");
            return;
        }

        if (!editAmount || !Number.isFinite(amount) || amount <= 0) {
            setEditError("Please enter a valid amount greater than zero.");
            return;
        }

        if (!group.members.includes(editPaidBy)) {
            setEditError("Please select a valid group member.");
            return;
        }

        try {
            setSavingEdit(true);

            const response = await API.put(
                `/groups/${group._id}/expenses/${editingExpense._id}`,
                {
                    description,
                    amount,
                    paidBy: editPaidBy
                }
            );

            setExpenses((previous) => previous.map((expense) =>
                expense._id === editingExpense._id
                    ? response.data.expense
                    : expense
            ));

            setEditingExpense(null);
            setSuccess("Expense updated successfully!");
        } catch (error) {
            setEditError(
                error.response?.data?.message ||
                "Unable to update expense."
            );
        } finally {
            setSavingEdit(false);
        }
    }
    
    async function handleDeleteExpense(expenseId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await API.delete(
                `/groups/${group._id}/expenses/${expenseId}`
            );

            setExpenses((previous) =>
                previous.filter((expense) => expense._id !== expenseId)
            );

            if (editingExpense?._id === expenseId) {
                setEditingExpense(null);
            }

            setSuccess("Expense deleted successfully!");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete expense."
            );
        }
    }

    return (
        <main className="group-expenses-page">
            <header className="group-expenses-header">
                <button type="button" onClick={onBack}>
                    ← Back to Groups
                </button>

                <div className="group-page-brand">
                    <h1>SplitEasy</h1>
                    <p>Share expenses. Settle easily.</p>
                </div>

                <button
                    type="button"
                    className="logout-button"
                    onClick={onLogout}
                >
                    Logout
                </button>
            </header>

            <div className="group-page-title">
                <h2>{group.name}</h2>
                <p>Manage your group's shared expenses</p>
            </div>
            
            <section className="group-management-section">
                <h2>Group Settings</h2>

                <div className="group-management-actions">
                    <button
                        type="button"
                        onClick={() => {
                            setShowAddMemberForm(!showAddMemberForm);
                            setShowRenameForm(false);
                            setError("");
                        }}
                        disabled={savingGroupChanges || deletingGroup}
                    >
                        Add Member
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setRenamedGroupName(group.name);
                            setShowRenameForm(!showRenameForm);
                            setShowAddMemberForm(false);
                            setError("");
                        }}
                        disabled={savingGroupChanges || deletingGroup}
                    >
                        Rename Group
                    </button>

                    <button
                        type="button"
                        className="delete-group-button"
                        onClick={handleDeleteGroup}
                        disabled={deletingGroup || savingGroupChanges}
                    >
                        {deletingGroup ? "Deleting..." : "Delete Group"}
                    </button>
                </div>
            </section>
            {showAddMemberForm && (
                <form className="group-management-form" onSubmit={handleAddMember}>
                    <h3>Add a New Member</h3>

                    <input
                        type="text"
                        placeholder="Enter member name"
                        value={newMemberName}
                        onChange={(event) => setNewMemberName(event.target.value)}
                        maxLength={50}
                        required
                    />

                    <div className="group-management-form-actions">
                        <button type="submit" disabled={savingGroupChanges}>
                            {savingGroupChanges ? "Adding..." : "Add Member"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowAddMemberForm(false)}
                            disabled={savingGroupChanges}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {showRenameForm && (
                <form className="group-management-form" onSubmit={handleRenameGroup}>
                    <h3>Rename Group</h3>

                    <input
                        type="text"
                        placeholder="Enter new group name"
                        value={renamedGroupName}
                        onChange={(event) => setRenamedGroupName(event.target.value)}
                        maxLength={50}
                        required
                    />

                    <div className="group-management-form-actions">
                        <button type="submit" disabled={savingGroupChanges}>
                            {savingGroupChanges ? "Saving..." : "Save Name"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowRenameForm(false)}
                            disabled={savingGroupChanges}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <section className="group-members-section">
                <h2>Group Members</h2>

                <div className="group-members-list">
                    {group.members.map((member) => (
                        <span key={member} className="group-member">
                            {member}
                        </span>
                    ))}
                </div>
            </section>

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="create-success">{success}</p>}

            <section className="group-expense-content">
                <div className="group-expense-form-card">
                    <ExpenseForm
                        members={group.members}
                        onAddExpense={handleAddExpense}
                    />
                </div>

                <div className="group-expense-list-card">
                    <ExpenseList
                        expenses={expenses}
                        onDeleteExpense={handleDeleteExpense}
                        onEditExpense={handleEditExpense}
                    />
                </div>
            </section>

            {editingExpense && (
                <section className="edit-expense-card" ref={editFormRef}>
                    <h2>Edit Expense</h2>

                    <form onSubmit={handleUpdateExpense}>
                        <input
                            type="text"
                            placeholder="Expense description"
                            value={editDescription}
                            onChange={(event) =>
                                setEditDescription(event.target.value)
                            }
                        />

                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Amount"
                            value={editAmount}
                            onChange={(event) =>
                                setEditAmount(event.target.value)
                            }
                        />

                        <select
                            value={editPaidBy}
                            onChange={(event) =>
                                setEditPaidBy(event.target.value)
                            }
                        >
                            <option value="">Select who paid</option>

                            {group.members.map((member) => (
                                <option key={member} value={member}>
                                    {member}
                                </option>
                            ))}
                        </select>

                        {editError && (
                            <p className="auth-error">{editError}</p>
                        )}

                        <div className="edit-expense-actions">
                                <button type="submit" disabled={savingEdit}>
                                    {savingEdit ? "Saving..." : "Save Changes"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEditingExpense(null)}
                                >
                                    Cancel
                                </button>
                            </div>
                    </form>
                </section>
            )}

            <section className="group-balance-section">
                <BalanceView
                    members={group.members}
                    expenses={expenses}
                />
            </section>

            {loading && <p>Loading group expenses...</p>}
        </main>
    );
}

export default GroupExpensesPage;
