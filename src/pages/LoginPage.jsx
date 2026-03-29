import '../styles/auth.css';

function LoginPage() {
    return (
        <main className="auth-page">
            <section className="auth-card">
                <h1 className="auth-title">Login</h1>
                <p className="auth-subtitle">
                    Login page for mock purpose. No real login process now. Only for mock purpose.
                </p>

                <form className="auth-form">
                    <label className="auth-field">
                        <span className="auth-label">Username</span>
                        <input
                            className="auth-input"
                            type="text"
                            placeholder="Enter your username"
                        />
                    </label>

                    <label className="auth-field">
                        <span className="auth-label">Password</span>
                        <input
                            className="auth-input"
                            type="password"
                            placeholder="Enter your password"
                        />
                    </label>

                    <button className="auth-button" type="button">
                        Submit
                    </button>
                </form>
            </section>
        </main>
    );
}

export default LoginPage;