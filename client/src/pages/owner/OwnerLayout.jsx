import { Outlet } from "react-router-dom";
import OwnerSidebar from "../../components/owner/OwnerSidebar";
import OwnerNavbar from "../../components/owner/OwnerNavbar";
import socket from "../../services/socket";
import { useState } from "react";
import { useEffect } from "react";
import api from "../../services/api";

const OwnerLayout = () => {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
      const fetchNotifications = async () => {
        try {
            const response = await api.get("/api/notifications");
            setNotifications(response.data.notifications || []);
        } catch (error) {
            console.error("failed to fetch notifications:", error);
        }
      }

      const handleNewNotification = (notification) => {
        setNotifications(prev => [notification, ...prev]);
      };
    
      socket.on("newNotification", handleNewNotification);
      socket.connect();

      fetchNotifications();
      return () => {
        socket.off("newNotification", handleNewNotification);
        socket.disconnect();
      }
    }, []);
    

    return (
        <div className="min-h-screen bg-[#F5F7F6] flex">

            {/* Sidebar */}
            <OwnerSidebar />

            {/* Main section */}
            <div className="flex-1 min-w-0 md:ml-64">

                {/* Navbar */}
                <OwnerNavbar notifications={notifications}/>

                {/* Page content */}
                <main className="p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default OwnerLayout;