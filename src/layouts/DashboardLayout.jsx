import { Outlet } from "react-router-dom";
import DashboardHeader from "../components/dashboard/DashboardHeader";

function DashboardLayout() {
    return (
        <div className="min-h-screen bg-[#FFF8FC]">

            <DashboardHeader />

            <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 pb-28">
                <Outlet />
            </main>

        </div>
    );
}

export default DashboardLayout;