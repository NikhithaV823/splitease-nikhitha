import { useState, useEffect } from "react";
import API from "./api/axios";

import AuthPage from "./components/AuthPage";
import GroupsPage from "./components/GroupsPage";
import "./App.css";
import GroupExpensesPage from "./components/GroupExpensesPage";

function App() {
    const [user, setUser] = useState(null);
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [restoringGroup, setRestoringGroup] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);
    const [authLoading, setAuthLoading] = useState(false);
    const [error, setError] = useState("");

    // Check whether the user already has a valid login session
    useEffect(() => {
        async function checkSession() {
            const token = localStorage.getItem("token");

            if (!token) {
                sessionStorage.removeItem("selectedGroupId");
                setCheckingSession(false);
                return;
            }

         try {
                const response = await API.get("/auth/me");
                setUser(response.data.user);

                const savedGroupId = sessionStorage.getItem("selectedGroupId");

                if (savedGroupId) {
                    setRestoringGroup(true);

                    const groupsResponse = await API.get("/groups");

                    const savedGroup = groupsResponse.data.find(
                        (group) => group._id === savedGroupId
                    );

                    if (savedGroup) {
                        setSelectedGroup(savedGroup);
                    } else {
                        sessionStorage.removeItem("selectedGroupId");
                    }
                }
            } catch (error) {
                localStorage.removeItem("token");
                sessionStorage.removeItem("selectedGroupId");
                setUser(null);
            } finally {
                setRestoringGroup(false);
                setCheckingSession(false);
            }
        }

        checkSession();
    }, []);

    useEffect(() => {
        function handleUnauthorized() {
            setUser(null);
            setSelectedGroup(null);
            setError("");
        }

        window.addEventListener("auth:unauthorized", handleUnauthorized);

        return () => {
            window.removeEventListener("auth:unauthorized", handleUnauthorized);
        };
    }, []);

    // Handle both login and registration
    async function handleAuthentication(endpoint, userData) {
        setAuthLoading(true);
        setError("");

        try {
            const response = await API.post(endpoint, userData);

            localStorage.setItem("token", response.data.token);
            sessionStorage.removeItem("selectedGroupId");
            setUser(response.data.user);
            setSelectedGroup(null);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to complete your request. Please try again."
            );
        } finally {
            setAuthLoading(false);
        }
    }

    function handleLogin(userData) {
        return handleAuthentication("/auth/login", userData);
    }

    function handleRegister(userData) {
        return handleAuthentication("/auth/register", userData);
    }

    // Log out the current user
    function handleLogout() {
        localStorage.removeItem("token");
        sessionStorage.removeItem("selectedGroupId");
        setUser(null);
        setSelectedGroup(null);
        setError("");
    }

    if (checkingSession) {
        return (
            <div className="app-container">
                <p>Checking your session...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <AuthPage
                onLogin={handleLogin}
                onRegister={handleRegister}
                loading={authLoading}
                error={error}
            />
        );
    }

    // Show selected group's page when a group is selected
  if (selectedGroup) {
        return (
        <GroupExpensesPage
            group={selectedGroup}
            onBack={() => {
                sessionStorage.removeItem("selectedGroupId");
                setSelectedGroup(null);
            }}
            onUpdateGroup={(updatedGroup) => {
                setSelectedGroup(updatedGroup);
            }}
            onLogout={handleLogout}
        />
        );
    }

    return (
        <GroupsPage
            user={user}
            onLogout={handleLogout}
            onOpenGroup={(group) => {
            sessionStorage.setItem("selectedGroupId", group._id);
            setSelectedGroup(group);
            }}
        />
    );
}

export default App;
