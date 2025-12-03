import { NavLink } from "react-router-dom";

const menuItems = [
    { to: "/dashboard", label: "Tổng quan" },
    { to: "/users", label: "Người dùng" },
    { to: "/role", label: "Vai trò" },
    { to: "/jobs", label: "Quyền hạn" },
];

export default function AdminSidebar() {
    return (
        <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col">
            <div className="h-16 flex items-center px-4 border-b border-slate-800">
                <span className="font-bold text-lg">Admin Panel</span>
            </div>

            <nav className="flex-1 px-2 py-4 space-y-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `block px-3 py-2 rounded-lg text-sm font-medium ${
                                isActive
                                    ? "bg-slate-700 text-white"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
