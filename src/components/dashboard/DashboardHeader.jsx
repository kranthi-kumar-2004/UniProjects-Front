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
    ChevronRight,
    FileText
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
        },
        {
            name: "My Requests",
            path: "/my-custom-requests",
            icon: FileText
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
            {/* TOP HEADER */}

            <header className="sticky top-0 z-40 border-b border-purple-100 bg-white">

                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    {/* LOGO */}

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2"
                    >
                        <GraduationCap
                            size={30}
                            className="text-purple-700"
                        />

                        <span className="text-xl font-bold tracking-tight text-[#54218A]">
                            UniProjects
                        </span>
                    </Link>


                    {/* PROFILE SECTION */}

                    <div className="relative">

                        <button
                            type="button"
                            onClick={() => setProfileOpen(prev => !prev)}
                            className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
                                profileOpen
                                    ? "bg-purple-100"
                                    : "bg-purple-50 hover:bg-purple-100"
                            }`}
                            aria-label="Open profile menu"
                            aria-expanded={profileOpen}
                        >
                            <UserRound
                                size={23}
                                className="text-purple-700"
                            />
                        </button>


                        {/* PROFILE DROPDOWN */}

                        {profileOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setProfileOpen(false)}
                                />

                                <div className="absolute right-0 top-14 z-50 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-purple-100 bg-white p-3 shadow-xl">

                                    {/* USER INFORMATION */}

                                    <div className="mb-2 border-b border-gray-100 px-3 pb-4 pt-2">

                                        <div className="flex items-center gap-3">

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                                                <UserRound size={22} />
                                            </div>

                                            <div className="min-w-0">

                                                <p className="truncate text-sm font-bold text-gray-800">
                                                    {user?.fullName || "Student"}
                                                </p>

                                                <p className="mt-1 truncate text-xs text-gray-500">
                                                    {user?.email || ""}
                                                </p>

                                            </div>

                                        </div>

                                    </div>


                                    {/* MY PROFILE */}

                                    <Link
                                        to="/profile"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
                                    >

                                        <span className="flex items-center gap-3">
                                            <UserRound size={19} />
                                            My Profile
                                        </span>

                                        <ChevronRight size={17} />

                                    </Link>


                                    {/* REFERRALS */}

                                    <Link
                                        to="/referrals"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
                                    >
                                        <Gift size={19} />
                                        Referrals
                                    </Link>


                                    {/* SUPPORT */}

                                    <Link
                                        to="/support"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
                                    >
                                        <Headset size={19} />
                                        Help & Support
                                    </Link>


                                    {/* LOGOUT */}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="mt-2 flex w-full items-center gap-3 rounded-xl border-t border-gray-100 px-3 py-3 pt-4 text-sm font-semibold text-red-600 transition hover:bg-red-50"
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


            {/* BOTTOM MOBILE NAVIGATION */}

            <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-purple-100 bg-white shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">

                <div className="mx-auto grid max-w-3xl grid-cols-4">

                    {menuItems.map((item) => {

                        const Icon = item.icon;

                        return (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/dashboard"}
                                className={({ isActive }) =>
                                    `relative flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-3 transition ${
                                        isActive
                                            ? "text-purple-700"
                                            : "text-gray-500 hover:text-purple-600"
                                    }`
                                }
                            >

                                {({ isActive }) => (

                                    <>

                                        {isActive && (
                                            <span className="absolute left-1/2 top-0 h-0.5 w-9 -translate-x-1/2 rounded-full bg-purple-700" />
                                        )}

                                        <Icon
                                            size={21}
                                            strokeWidth={isActive ? 2.5 : 1.8}
                                        />

                                        <span className={`max-w-full truncate text-[10px] font-semibold sm:text-xs ${
                                            isActive
                                                ? "text-purple-700"
                                                : "text-gray-500"
                                        }`}>
                                            {item.name}
                                        </span>

                                    </>

                                )}

                            </NavLink>

                        );

                    })}

                </div>

            </nav>

        </>
    );
}

export default DashboardHeader;