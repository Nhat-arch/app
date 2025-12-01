import { useEffect } from "react";
import { useAuth } from "../providers/AuthProvider";
import { useNavigate} from "react-router";

export default function Profile() {
    const { user } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        if (!user) {
            navigate("/login");
        }
    }, [user, navigate]);
    return (
        user ? (
            <div>
                <h1>My profile</h1>
                <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
            </div>
        ) : null
    );
}
