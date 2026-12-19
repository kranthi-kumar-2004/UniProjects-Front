import {
    Bell,
    ShieldCheck,
    UserCircle,
    Settings,
    LogOut,
    ChevronDown,
    CreditCard,
    ClipboardList,
    Gift,
    User,
    Headphones
} from "lucide-react";

import {
    useLocation,
    useNavigate
} from "react-router-dom";

import {
    useState,
    useRef,
    useEffect
} from "react";

import { useAuth } from "../../context/AuthContext";

const pageTitles = {
    "/admin": "Dashboard",
    "/admin/students": "Students",
    "/admin/projects": "Projects",
    "/admin/purchases": "Purchases",
    "/admin/payments": "Payments",
    "/admin/custom-requests": "Custom Requests",
    "/admin/referrals": "Referrals",
    "/admin/support": "Support Inbox",
    "/admin/settings": "Settings"
};

const adminMenuItems = [
    {
        name: "Payments",
        path: "/admin/payments",
        icon: CreditCard
    },
    {
        name: "Custom Requests",
        path: "/admin/custom-requests",
        icon: ClipboardList
    },
    {
        name: "Referrals",
        path: "/admin/referrals",
        icon: Gift
    },
    {
        name: "Support Inbox",
        path: "/admin/support",
        icon: Headphones
    },
    {
        name: "Settings",
        path: "/admin/settings",
        icon: Settings
    }
];

function AdminHeader() {

    const location = useLocation();
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [accountOpen, setAccountOpen] = useState(false);

    const dropdownRef = useRef(null);

    const title = pageTitles[location.pathname] || "Administration";

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setAccountOpen(false);
            }

        };

        const handleEscape = (event) => {

            if (event.key === "Escape") {
                setAccountOpen(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {

            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);

        };

    }, []);

    const handleLogout = () => {

        setAccountOpen(false);

        logout();

        navigate("/login", {
            replace: true
        });

    };

    const handleNavigation = (path) => {

        setAccountOpen(false);

        navigate(path);

    };

    return (

        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-8 lg:px-12">

            {/* LEFT SECTION */}

            <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <ShieldCheck size={22} />
                </div>

                <div>

                    <h1 className="text-lg font-bold text-gray-900">
                        {title}
                    </h1>

                    <p className="text-xs text-gray-500">
                        UniProjects Administration
                    </p>

                </div>

            </div>

            {/* RIGHT SECTION */}

            <div className="flex items-center gap-3">

                {/* Notifications */}

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative rounded-full p-2.5 text-gray-600 transition hover:bg-gray-100"
                >

                    <Bell size={21} />

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />

                </button>

                {/* PROFILE DROPDOWN */}

                <div
                    className="relative"
                    ref={dropdownRef}
                >

                    <button
                        type="button"
                        onClick={() => setAccountOpen(prev => !prev)}
                        aria-expanded={accountOpen}
                        aria-label="Admin account menu"
                        className="flex items-center gap-2 rounded-full p-1.5 transition hover:bg-gray-100"
                    >

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                            <UserCircle size={26} />
                        </div>

                        <ChevronDown
                            size={16}
                            className={`hidden text-gray-500 transition-transform sm:block ${
                                accountOpen ? "rotate-180" : ""
                            }`}
                        />

                    </button>

                    {/* DROPDOWN */}

                    {accountOpen && (

                        <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

                            {/* ADMIN INFORMATION */}

                            <div className="border-b border-gray-100 bg-gray-50/70 p-4">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                                        <User size={22} />
                                    </div>

                                    <div className="min-w-0">

                                        <p className="truncate text-sm font-semibold text-gray-900">
                                            {user?.fullName || "Administrator"}
                                        </p>

                                        <p className="truncate text-xs text-gray-500">
                                            {user?.email || "Admin Account"}
                                        </p>

                                    </div>

                                </div>

                                <span className="mt-3 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                                    Administrator
                                </span>

                            </div>

                            {/* MANAGEMENT LINKS */}

                            <div className="p-2">

                                <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                                    Management
                                </p>

                                {adminMenuItems.map(item => {

                                    const Icon = item.icon;

                                    const isActive =
                                        location.pathname === item.path ||
                                        location.pathname.startsWith(item.path + "/");

                                    return (

                                        <button
                                            key={item.path}
                                            type="button"
                                            onClick={() => handleNavigation(item.path)}
                                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                                                isActive
                                                    ? "bg-indigo-50 font-medium text-indigo-600"
                                                    : "text-gray-700 hover:bg-gray-50"
                                            }`}
                                        >

                                            <Icon size={19} />

                                            <span>{item.name}</span>

                                        </button>

                                    );

                                })}

                            </div>

                            {/* LOGOUT */}

                            <div className="border-t border-gray-100 p-2">

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                >

                                    <LogOut size={19} />

                                    Logout

                                </button>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </header>

    );

}

export default AdminHeader;