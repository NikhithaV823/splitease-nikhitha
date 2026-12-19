
import { useState } from "react";


function AuthPage({ onLogin, onRegister, loading, error }) {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [validationError, setValidationError] = useState("");
    

    async function handleSubmit(event) {
        event.preventDefault();
        setValidationError("");

        if (!email.trim() || !password) {
            setValidationError("Please fill in all required fields.");
            return;
        }

        if (!isLogin && !name.trim()) {
            setValidationError("Please enter your name.");
            return;
        }

        if (!isLogin && password.length < 6) {
            setValidationError("Password must contain at least 6 characters.");
            return;
        }

        const userData = {
            email: email.trim().toLowerCase(),
            password
        };

        if (isLogin) {
            await onLogin(userData);
        } else {
            await onRegister({
                ...userData,
                name: name.trim()
            });
        }
    }

    function switchMode() {
        setIsLogin(!isLogin);
        setName("");
        setEmail("");
        setPassword("");
        setValidationError("");
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="auth-brand">
                    <div className="auth-logo">S</div>
                    <h1>SplitEasy</h1>
                    <p>Share expenses. Settle easily.</p>
                </div>

                <div className="auth-heading">
                    <h2>{isLogin ? "Welcome back!" : "Create your account"}</h2>
                    <p>
                        {isLogin
                            ? "Sign in to manage your groups and expenses."
                            : "Start managing shared expenses with ease."}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {!isLogin && (
                        <div className="auth-field">
                            <label htmlFor="auth-name">Full name</label>
                            <input
                                id="auth-name"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                autoComplete="name"
                            />
                        </div>
                    )}

                    <div className="auth-field">
                        <label htmlFor="auth-email">Email address</label>
                        <input
                            id="auth-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                        />
                    </div>

                    
                    <div className="auth-field">
                        <label htmlFor="auth-password">Password</label>

                        <div className="auth-password-wrapper">
                            <input
                                id="auth-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                autoComplete={isLogin ? "current-password" : "new-password"}
                            />

                            <button
                                type="button"
                                className="auth-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                title={showPassword ? "Hide password" : "Show password"}
                            >
                               {showPassword ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M3 3l18 18" />
                                    <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                                    <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 4 10 7-0.4 1.3-1.4 2.7-2.8 3.8" />
                                    <path d="M6.2 6.2C4 7.5 2.5 9.5 2 12c1 3 5 7 10 7 1.1 0 2.2-.2 3.2-.6" />
                                </svg>
                            ) : (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            )}
                            </button>
                        </div>
                    </div>


                    {(validationError || error) && (
                        <p className="auth-error" role="alert">
                            {validationError || error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : isLogin
                                ? "Sign In"
                                : "Create Account"}
                    </button>
                </form>

                <div className="auth-switch">
                    <span>
                        {isLogin
                            ? "Don't have an account?"
                            : "Already have an account?"}
                    </span>
                    <button
                        type="button"
                        onClick={switchMode}
                        disabled={loading}
                    >
                        {isLogin ? "Register" : "Sign In"}
                    </button>
                </div>

                <p className="auth-footer">
                    Your groups and expenses stay private to your account.
                </p>
            </section>
        </main>
    );
}

export default AuthPage;
