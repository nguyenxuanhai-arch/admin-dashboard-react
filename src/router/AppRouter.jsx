import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage.jsx";
import DashboardPage from "../pages/Dashboard.jsx";
import ProtectedRoute from "../router/ProtectedRoute.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import { ROUTES } from "../configs/routes";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                {/* LOGIN */}
                <Route path={ROUTES.ADMIN.LOGIN} element={<LoginPage />} />

                {/* ADMIN AREA */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path={ROUTES.ADMIN.DASHBOARD.replace("/admin/", "")} element={<DashboardPage />} />
                </Route>

                {/* DEFAULT */}
                <Route path="*" element={<Navigate to={ROUTES.ADMIN.LOGIN} replace />} />

            </Routes>
        </BrowserRouter>
    );
}
