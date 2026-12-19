import { Outlet } from "react-router-dom";

import AdminHeader from "./AdminHeader";
import AdminBottomNav from "./AdminBottomNav";

function AdminLayout() {

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Header */}
            <AdminHeader />

            {/* Main Content */}
            <main className="mx-auto min-h-[calc(100vh-140px)] max-w-7xl px-4 py-6 pb-28 sm:px-6 lg:px-8">

                <Outlet />

            </main>

            {/* Bottom Navigation */}
            <AdminBottomNav />

        </div>
    );
}

export default AdminLayout;