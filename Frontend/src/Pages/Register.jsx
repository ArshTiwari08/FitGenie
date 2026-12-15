import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullname: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
        }

        setLoading(true);

        try {
        const response = await axios.post(
            "http://localhost:4000/api/v1/user/register",
            formData,
            { withCredentials: true }
        );

        if (response.data.success) {
            navigate("/login");
        }
        } catch (error) {
        setError(
            error.response?.data?.message || "Registration failed. Please try again."
        );
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#101411] px-4 py-10">

        <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#202820] p-8 shadow-xl">

            {/* Heading */}
            <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white">
                Join <span className="text-lime-400">FitGenie</span>
            </h1>

            <p className="mt-3 text-sm text-gray-400">
                Create your account and start your fitness journey.
            </p>
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Full Name
                </label>

                <input
                type="text"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none focus:border-lime-400"
                />
            </div>

            {/* Username */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Username
                </label>

                <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none focus:border-lime-400"
                />
            </div>

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Email Address
                </label>

                <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none focus:border-lime-400"
                />
            </div>

            {/* Password */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Password
                </label>

                <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none focus:border-lime-400"
                />
            </div>

            {/* Confirm Password */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                Confirm Password
                </label>

                <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                className="w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 text-white outline-none focus:border-lime-400"
                />
            </div>

            {/* Error Message */}
            {error && (
                <p className="text-sm text-red-400">{error}</p>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-lime-400 py-3 font-semibold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Creating Account..." : "Create Account"}
            </button>

            </form>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
                to="/login"
                className="font-semibold text-lime-400 hover:text-lime-300"
            >
                Login
            </Link>
            </p>

        </div>
        </div>
    );
}

export default Register;