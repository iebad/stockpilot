import { useState } from "react";
import { useEffect } from "react";
import api from "../../services/api";

const OwnerWelcome = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const getUser = async () => {
            try {
                const response = await api.get("/api/auth/me");
                setUser(response.data.user);
            } catch (error) {
                console.log(error);
            }
        };

        getUser();
    }, []);

    if (!user) {
        return <p className="text-gray-500">Loading...</p>;
    }

    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-gray-800">
                Welcome back, {user.name}!
            </h1>

            {user.role === "staff" ? (
                <p className="text-gray-500 mt-2">
                    Welcome to your StockPilot workspace. Access the sections
                    assigned to you by your owner.
                </p>
            ) : (
                <p className="text-gray-500 mt-2">
                    Welcome to StockPilot. Manage your business, inventory,
                    sales and team from one place.
                </p>
            )}
        </div>
    );
};

export default OwnerWelcome;