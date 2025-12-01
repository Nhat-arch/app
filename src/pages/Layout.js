import { Outlet, NavLink, Link } from "react-router";
import { useAuth } from "../providers/AuthProvider";


export default function Layout() {
    const { user } = useAuth();
    return (
        <div>
            <nav style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <NavLink to="/">Trang chủ</NavLink>
                {
                    user ?
                        <>
                            <NavLink to="/profile">{user.firstName}</NavLink>
                            <Link to="/logout" onClick={(e) => {
                                if (!window.confirm("Are you sure you want to logout?")) {
                                    e.preventDefault();
                                }
                            }}>Logout</Link>
                        </> :
                        <Link to="/login">Login</Link>
                }
            </nav>
            <Outlet />
        </div>
    );
}
