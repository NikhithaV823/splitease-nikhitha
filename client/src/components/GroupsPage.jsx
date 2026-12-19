
import { useEffect, useState } from "react";
import API from "../api/axios";

function GroupsPage({ user, onLogout, onOpenGroup }) {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [deletingGroupId, setDeletingGroupId] = useState(null);
    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");
    const [success, setSuccess] = useState("");

    const [groupName, setGroupName] = useState("");
    const [members, setMembers] = useState(["", ""]);

    useEffect(() => {
        fetchGroups();
    }, []);

    async function fetchGroups() {
        try {
            const response = await API.get("/groups");
            setGroups(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load your groups. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    function handleMemberChange(index, value) {
        const updatedMembers = [...members];
        updatedMembers[index] = value;
        setMembers(updatedMembers);
    }

    function addMemberField() {
        if (members.length < 6) {
            setMembers([...members, ""]);
        }
    }

    function removeMemberField(index) {
        if (members.length > 2) {
            setMembers(members.filter((_, i) => i !== index));
        }
    }

    async function handleCreateGroup(event) {
        event.preventDefault();

        setFormError("");
        setSuccess("");

        const cleanedName = groupName.trim();
        const cleanedMembers = members.map((member) => member.trim());

        if (!cleanedName) {
            setFormError("Please enter a group name.");
            return;
        }

        if (cleanedMembers.some((member) => !member)) {
            setFormError("Please fill in all member names.");
            return;
        }

        if (cleanedMembers.length < 2 || cleanedMembers.length > 6) {
            setFormError("A group must have 2 to 6 members.");
            return;
        }

        const uniqueMembers = cleanedMembers.map((member) =>
            member.toLowerCase()
        );

        if (new Set(uniqueMembers).size !== cleanedMembers.length) {
            setFormError("Member names must be unique.");
            return;
        }

        try {
            setCreating(true);

            await API.post("/groups", {
                name: cleanedName,
                members: cleanedMembers
            });

            setGroupName("");
            setMembers(["", ""]);

            await fetchGroups();

            setSuccess("Group created successfully!");
        } catch (error) {
            setFormError(
                error.response?.data?.message ||
                "Unable to create the group. Please try again."
            );
        } finally {
            setCreating(false);
        }
    }
    
    async function handleDeleteGroup(group) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${group.name}"? This will also delete all its expenses.`
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingGroupId(group._id);
            setError("");

            await API.delete(`/groups/${group._id}`);

            setGroups((previousGroups) =>
                previousGroups.filter((item) => item._id !== group._id)
            );

            setSuccess("Group deleted successfully!");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete the group. Please try again."
            );
        } finally {
            setDeletingGroupId(null);
        }
    }

    return (
        <main className="groups-page">
            <header className="groups-header">
                <div className="groups-welcome">
                    Welcome, {user.name}!
                </div>

                <div className="groups-brand">
                    <h1>SplitEasy</h1>
                    <p>Share expenses. Settle easily.</p>
                </div>

                <div className="groups-actions">
                    <button onClick={onLogout}>Log Out</button>
                </div>
            </header>

            <section className="groups-content">
                <div className="groups-title">
                    <div>
                        <h2>Your Groups</h2>
                        <p>Manage your shared expenses in one place.</p>
                    </div>
                </div>

                <div className="create-group-card">
                    <h3>Create a New Group</h3>
                    <p>Add a group name and the members who will share expenses.</p>

                    <form onSubmit={handleCreateGroup}>
                        <label>Group Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Weekend Trip"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                        />

                        <label>Members (2–6)</label>

                        {members.map((member, index) => (
                            <div className="create-member-row" key={index}>
                                <input
                                    type="text"
                                    placeholder={`Member ${index + 1} name`}
                                    value={member}
                                    onChange={(e) =>
                                        handleMemberChange(index, e.target.value)
                                    }
                                />

                                {members.length > 2 && (
                                    <button
                                        type="button"
                                        className="remove-member-button"
                                        onClick={() => removeMemberField(index)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}

                        {members.length < 6 && (
                            <button
                                type="button"
                                className="add-member-button"
                                onClick={addMemberField}
                            >
                                + Add Member
                            </button>
                        )}

                        {formError && (
                            <p className="auth-error">{formError}</p>
                        )}

                        {success && (
                            <p className="create-success">{success}</p>
                        )}

                        <button
                            type="submit"
                            className="create-group-button"
                            disabled={creating}
                        >
                            {creating ? "Creating..." : "Create Group"}
                        </button>
                    </form>
                </div>

                {loading && <p>Loading your groups...</p>}

                {error && <p className="auth-error">{error}</p>}

                {!loading && !error && groups.length === 0 && (
                    <div className="groups-empty">
                        <h3>No groups yet</h3>
                        <p>Create your first group to start tracking shared expenses.</p>
                    </div>
                )}

                {!loading && !error && groups.length > 0 && (
                    <div className="groups-grid">
                        {groups.map((group) => (
                            <article className="group-card" key={group._id}>
                                <h3>{group.name}</h3>
                                <p>{group.members.length} members</p>

                                <div className="group-card-actions">
                                    <button
                                        onClick={() => onOpenGroup(group)}
                                        disabled={deletingGroupId === group._id}
                                    >
                                        Open Group
                                    </button>

                                    <button
                                        className="delete-group-button"
                                        onClick={() => handleDeleteGroup(group)}
                                        disabled={deletingGroupId === group._id}
                                    >
                                        {deletingGroupId === group._id ? "Deleting..." : "Delete Group"}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default GroupsPage;
