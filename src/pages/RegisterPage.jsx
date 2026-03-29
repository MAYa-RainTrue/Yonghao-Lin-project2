import '../styles/auth.css';

function RegisterPage() {
    return (
        <main className="auth-page">
            <section className="auth-card">
                <h1 className="auth-title">Register</h1>
                <p className="auth-subtitle">
                    Register page for mock purpose. No real register process now.
                </p>

                <form className="auth-form">
                    <label className="auth-field">
                        <span className="auth-label">Username</span>
                        <input
                            className="auth-input"
                            type="text"
                            placeholder="Choose a username"
                        />
                    </label>

                    <label className="auth-field">
                        <span className="auth-label">Email</span>
                        <input
                            className="auth-input"
                            type="email"
                            placeholder="your_email@example.com"
                        />
                    </label>

                    <label className="auth-field">
                        <span className="auth-label">Password</span>
                        <input
                            className="auth-input"
                            type="password"
                            placeholder="Create a password"
                        />
                    </label>

                    <label className="auth-field">
                        <span className="auth-label">Confirm Password</span>
                        <input
                            className="auth-input"
                            type="password"
                            placeholder="Confirm your password"
                        />
                    </label>

                    <button className="auth-button" type="button">
                        Create Account
                    </button>
                </form>
            </section>
        </main>
    );
}

export default RegisterPage;