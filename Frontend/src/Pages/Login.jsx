import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/Authcontext.jsx";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        const response = await axios.post(
        "http://localhost:4000/api/v1/user/login",
        formData,
        { withCredentials: true }
        );

        if (response.data.success) {
        login(response.data.user);
        navigate("/home");
        }

    } catch (error) {
        setError(
        error.response?.data?.message || "Login failed. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#101411] px-4 py-10">

        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#202820] p-8 shadow-xl">

            {/* Heading */}
            <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white">
                Welcome to <span className="text-lime-400">FitGenie</span>
            </h1>

            <p className="mt-3 text-sm text-gray-400">
                Login to continue your fitness journey.
            </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Username
                </label>

                <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none transition focus:border-lime-400"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Password
                </label>

                <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none transition focus:border-lime-400"
                />
            </div>

            {error && (
                <p className="text-sm text-red-400">{error}</p>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-lime-400 py-3 font-semibold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Logging in..." : "Login"}
            </button>

            </form>

            {/* Register Link */}
            <p className="mt-7 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
                to="/register"
                className="font-semibold text-lime-400 hover:text-lime-300"
            >
                Sign Up
            </Link>
            </p>

        </div>
        </div>
    );
}

export default Login;