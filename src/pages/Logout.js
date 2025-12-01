import { useNavigate } from "react-router";
import { useAuth } from "../providers/AuthProvider";
import { useEffect } from "react";
export default function Logout() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        setUser(null);
        navigate("/login");
    }, [setUser, navigate]);
    return null;
}
