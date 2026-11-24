import { useEffect, useState } from "react";
import api from '../../services/api';
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLogin = async() => {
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

    if(loading) return <p>Checking Login...</p>;

    if(!user) return <Navigate to="/login" replace />

    if(user.role !== "owner") {
        return <Navigate to="/login" replace />
    }
    return children;
}

export default ProtectedRoute