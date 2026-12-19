import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    FolderKanban,
    ShoppingBag,
    CreditCard,
    ClipboardList,
    Gift,
    Settings,
    X,
    GraduationCap,
    LogOut
} from "lucide-react";

const menuItems = [
    {
        name: "Overview",
        path: "/admin",
        icon: LayoutDashboard,
        end: true
    },
    {
        name: "Students",
        path: "/admin/students",
        icon: Users
    },
    {
        name: "Projects",
        path: "/admin/projects",
        icon: FolderKanban
    },
    {
        name: "Purchases",
        path: "/admin/purchases",
        icon: ShoppingBag
    },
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
    }
];

function AdminSidebar({ isOpen, onClose }) {

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside
                className={`
                    fixed top-0 left-0 z-50
                    flex h-screen w-72 flex-col
                    bg-slate-950 text-white
                    transition-transform duration-300
                    lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                `}
            >

                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500">
                            <GraduationCap size={23} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold">
                                UniProjects
                            </h1>

                            <p className="text-xs text-slate-400">
                                Administration
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="lg:hidden"
                    >
                        <X size={22} />
                    </button>

                </div>


                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-4 py-6">

                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Management
                    </p>

                    <nav className="space-y-1">

                        {menuItems.map((item) => {

                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.end}
                                    onClick={onClose}
                                    className={({ isActive }) => `
                                        flex items-center gap-3
                                        rounded-xl px-4 py-3
                                        text-sm font-medium
                                        transition-all
                                        ${
                                            isActive
                                                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }
                                    `}
                                >

                                    <Icon size={19} />

                                    <span>{item.name}</span>

                                </NavLink>
                            );
                        })}

                    </nav>


                    {/* Settings */}
                    <div className="mt-8">

                        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                            Preferences
                        </p>

                        <NavLink
                            to="/admin/settings"
                            onClick={onClose}
                            className={({ isActive }) => `
                                flex items-center gap-3 rounded-xl px-4 py-3
                                text-sm font-medium transition-all
                                ${
                                    isActive
                                        ? "bg-indigo-500 text-white"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                }
                            `}
                        >
                            <Settings size={19} />
                            Settings
                        </NavLink>

                    </div>

                </div>


                {/* Bottom */}
                <div className="border-t border-white/10 p-4">

                    <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                            <Users size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Administrator
                            </p>

                            <p className="text-xs text-slate-400">
                                Admin Account
                            </p>
                        </div>

                    </div>

                </div>

            </aside>
        </>
    );
}

export default AdminSidebar;