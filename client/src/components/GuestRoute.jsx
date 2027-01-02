import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../services/api";
import { setUser } from "../redux/authSlice";

const GuestRoute = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const response = await api.get("/api/auth/me");
                dispatch(setUser(response.data.user));
            } catch (error) {
            } finally {
                setLoading(false);
            }
        };

        checkLogin();
    }, [dispatch]);

    if (loading) return <p>Checking Login...</p>;

    if (user) return <Navigate to="/" replace />;

    return <Outlet />;
};

export default GuestRoute;