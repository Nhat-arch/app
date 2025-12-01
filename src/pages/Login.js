import { useAuth } from "../providers/AuthProvider";
import { useNavigate, useLocation } from "react-router";
import { useState } from "react";
import { useEffect } from "react";
export default function Login() {
    const { user, setUser } = useAuth();
    const [username, SetUsername] = useState("");
    const [password, SetPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (user) {
            navigate(location.state?.returnTo || "/");
        }
    }, [user, navigate]);
    function handleLogin() {
        fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username,
                password: password,
                expiresInMins: 30,
            }),
        })
            .then(res => {
                if (!res.ok) throw new Error('Đăng nhập thất bại');
                return res.json();
            })
            .then(data => {
                setLoading(true);
                setUser(data);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            })
            .finally(() => {
                if (!user) {
                    setError("Tên đăng nhập hoặc mật khẩu không đúng.");
                }
            });
    };
    return (
        <>
            <div>
                <h1>Login Page</h1>
                <input type="text" placeholder="Username" value={username} onChange={e => SetUsername(e.target.value)}/>
                <input type="password" placeholder="Password" value={password} onChange={e => SetPassword(e.target.value)}/>
                <button onClick={handleLogin} disabled={loading}>
                    {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>
        </>
    );
}
