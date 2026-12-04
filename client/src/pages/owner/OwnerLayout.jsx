import { Outlet } from "react-router-dom";
import OwnerSidebar from "../../components/owner/OwnerSidebar";
import OwnerNavbar from "../../components/owner/OwnerNavbar";

const OwnerLayout = () => {
    return (
        <div className="min-h-screen bg-[#F5F7F6] flex">

            {/* Sidebar */}
            <OwnerSidebar />

            {/* Main section */}
            <div className="flex-1 min-w-0 md:ml-64">

                {/* Navbar */}
                <OwnerNavbar />

                {/* Page content */}
                <main className="p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default OwnerLayout;