import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
    GraduationCap,
    UserRound,
    LogOut,
    Gift,
    Headset,
    Compass,
    FolderOpen,
    Home,
    ChevronRight
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function DashboardHeader() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [profileOpen, setProfileOpen] = useState(false);

    // Mobile Navigation Items
    const menuItems = [
        {
            name: "Home",
            path: "/dashboard",
            icon: Home
        },
        {
            name: "Explore",
            path: "/projects",
            icon: Compass
        },
        {
            name: "My Projects",
            path: "/my-projects",
            icon: FolderOpen
        }
    ];

    // Logout
    const handleLogout = () => {
        setProfileOpen(false);
        logout();
        navigate("/", { replace: true });
    };

    return (
        <>
            {/* Top Header */}

            <header className="sticky top-0 z-40 bg-white border-b border-purple-100">

                <div className="max-w-7xl mx-auto h-16 px-4 md:px-8 flex items-center justify-between">

                    {/* Logo */}

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2"
                    >
                        <GraduationCap
                            size={30}
                            className="text-purple-700"
                        />

                        <span className="text-xl font-bold text-[#54218A]">
                            UniProjects
                        </span>
                    </Link>

                    {/* Profile Section */}

                    <div className="relative">

                        <button
                            type="button"
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 p-1.5 rounded-full hover:bg-purple-50 transition"
                            aria-label="Open profile menu"
                            aria-expanded={profileOpen}
                        >
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
                                <UserRound size={22} />
                            </div>
                        </button>

                        {/* Profile Dropdown */}

                        {profileOpen && (
                            <>
                                {/* Outside Click Overlay */}

                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setProfileOpen(false)}
                                />

                                <div className="absolute right-0 top-14 z-50 w-72 bg-white rounded-2xl shadow-xl border border-purple-100 p-3">

                                    {/* User Information */}

                                    <div className="px-3 py-3 border-b border-gray-100 mb-2">

                                        <p className="font-bold text-gray-800">
                                            {user?.fullName || "Student"}
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1 break-all">
                                            {user?.email || ""}
                                        </p>

                                    </div>

                                    {/* My Profile */}

                                    <Link
                                        to="/profile"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-purple-50 text-gray-700 transition"
                                    >
                                        <span className="flex items-center gap-3">
                                            <UserRound size={19} />
                                            My Profile
                                        </span>

                                        <ChevronRight size={17} />
                                    </Link>

                                    {/* Referrals */}

                                    <Link
                                        to="/referrals"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-purple-50 text-gray-700 transition"
                                    >
                                        <Gift size={19} />
                                        Referrals
                                    </Link>

                                    {/* Help & Support */}

                                    <Link
                                        to="/support"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-purple-50 text-gray-700 transition"
                                    >
                                        <Headset size={19} />
                                        Help & Support
                                    </Link>

                                    {/* Logout */}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex items-center gap-3 w-full px-3 py-3 mt-2 rounded-xl text-red-600 hover:bg-red-50 border-t border-gray-100 transition"
                                    >
                                        <LogOut size={19} />
                                        Logout
                                    </button>

                                </div>
                            </>
                        )}

                    </div>

                </div>

            </header>

            {/* Bottom Mobile Navigation */}

            <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-purple-100 shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">

                <div className="max-w-3xl mx-auto grid grid-cols-3">

                    {menuItems.map((item) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/dashboard"}
                                className={({ isActive }) =>
                                    `flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium transition ${
                                        isActive
                                            ? "text-purple-700"
                                            : "text-gray-500 hover:text-purple-600"
                                    }`
                                }
                            >

                                <Icon size={21} />

                                <span>
                                    {item.name}
                                </span>

                            </NavLink>
                        );

                    })}

                </div>

            </nav>

        </>
    );
}

export default DashboardHeader;