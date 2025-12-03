
import { Outlet } from "react-router-dom";
import AdminHeader from "../components/layout/AdminHeader.jsx";
import AdminSidebar from "../components/layout/AdminSidebar.jsx";
import AdminFooter from "../components/layout/AdminFooter.jsx";

export default function AdminLayout() {
    return (
        <div className="min-h-screen flex bg-slate-100">
            {/* AdminSidebar */}
            <AdminSidebar />

            {/* Main content */}
            <div className="flex-1 flex flex-col">
                <AdminHeader />

                <main className="flex-1 p-6">
                    <Outlet />
                </main>

                <AdminFooter />
            </div>
        </div>
    );
}
