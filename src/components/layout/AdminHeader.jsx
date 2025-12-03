import { useNavigate } from "react-router-dom";
import { logout } from "../../services/auth.service";

export default function AdminHeader() {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6">
            <div className="font-semibold text-lg">Dashboard</div>

            <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600">Xin chào, Admin</span>
                <button
                    onClick={handleLogout}
                    className="px-3 py-1.5 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}
