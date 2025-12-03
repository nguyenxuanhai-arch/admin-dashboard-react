import { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth.service.js";
import {isAuthenticated} from "../services/auth.service.js";
import {ROUTES} from "../configs/routes.js";

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const redirectToDashboard = () => {
        navigate(ROUTES.ADMIN.DASHBOARD, { replace: true });
    };

    useEffect(() => {
        if (isAuthenticated()) {
            redirectToDashboard();
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await login(email, password);
            redirectToDashboard();
        } catch (error) {
            alert("Đăng nhập thất bại : " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
                <h1 className="text-2xl font-bold text-center mb-6">Admin Login</h1>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block mb-1 font-semibold">Email</label>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border rounded-lg focus:ring focus:border-blue-500"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">Password</label>
                        <input
                            type="password"
                            className="w-full px-3 py-2 border rounded-lg focus:ring focus:border-blue-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}