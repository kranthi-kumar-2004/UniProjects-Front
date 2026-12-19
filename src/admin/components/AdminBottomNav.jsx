import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    FolderKanban,
    BriefcaseBusiness
} from "lucide-react";

const mainItems = [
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
        name: "Workspaces",
        path: "/admin/workspaces",
        icon: BriefcaseBusiness
    }
];

function AdminBottomNav() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]">

            <div className="mx-auto grid h-[68px] max-w-4xl grid-cols-4">

                {mainItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) =>
                                `flex flex-col items-center justify-center gap-1 transition ${
                                    isActive
                                        ? "text-indigo-600"
                                        : "text-gray-500 hover:text-indigo-500"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon
                                        size={23}
                                        strokeWidth={isActive ? 2.5 : 1.8}
                                    />

                                    <span className="text-[11px] font-medium">
                                        {item.name}
                                    </span>
                                </>
                            )}
                        </NavLink>
                    );
                })}

            </div>

        </nav>
    );
}

export default AdminBottomNav;