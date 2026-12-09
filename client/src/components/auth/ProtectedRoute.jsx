import { useEffect, useState } from "react";
import api from "../../services/api";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, permission, ownerOnly = false }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const response = await api.get("/api/auth/me");
                setUser(response.data.user);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkLogin();
    }, []);

    if (loading) return <p>Checking Login...</p>;

    if (!user) return <Navigate to="/login" replace />;

    if (ownerOnly && user.role !== "owner") {
        return <p>Access Denied</p>;
    }

    if (
        permission &&
        user.role !== "owner" &&
        user.role !== "admin" &&
        !user.permissions?.includes(permission)
    ) {
        return <p>Access Denied</p>;
    }

    return children;
};

export default ProtectedRoute;