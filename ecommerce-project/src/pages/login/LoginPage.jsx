import { useState } from "react";
import {useNavigate, useLocation, Link} from 'react-router';
import {useAuth} from '../../context/AuthContext';
import './LoginPage.css';

export function LoginPage(){
    const {isLoggedIn, user, login, logout } = useAuth();
    const [email, setEmail] = useState('');
    const[password, setPassword] = useState('');
    const[error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from || '/';

    const handleSubmit = (event) => {
        event.preventDefault();
        if(!email.trim() || !password.trim()){
            setError('Please enter both email and password.');
            return;
        }

        setError('');
        login(email.trim());
        navigate(redirectTo);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if(isLoggedIn) {
        return(
            <div className="login-page">
                <div className="login-card">
                    <h1 className="login-title">You're logged in</h1>
                    <p className="login-subtitle">
                        Signed in as <strong>{user.email}</strong>
                    </p>
                    <button className="button-primary login-submit" onClick={handleLogout}>
                        Log out
                    </button>
                    <Link className="link-primary login-back" to="/">
                        Back to shopping
                    </Link>
                </div>
            </div>
        );
    }

    return(
        <div className="login-page">
            <form className="login-card" onSubmit={handleSubmit} >
                <h1 className="login-title">Log In</h1>
                <p className="login-subtitle">Welcome back! Enter your details to continue.</p>
                <label className="login-label" htmlFor="login-email">
                    Email
                </label>
                <input
                    id="login-email"
                    className="login-input"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <label className="login-label" htmlFor="login-password">Password</label>
                <input 
                    id="login-password"
                    className="login-input"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event)=>setPassword(event.target.value)}
                />

                {error && <div className="login-error">{error}</div>}

                <button className="button-primary login-submit" type="submit">
                    Login
                </button>

                <Link className="link-primary login-back" to="/">
                    Back to shopping
                </Link>
            </form>
        </div>
    );
}