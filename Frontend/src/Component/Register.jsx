import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Dumbbell, User, Mail, Lock, UserRound, ArrowRight, Activity } from "lucide-react";

export default function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullname: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:4000/api/v1/user/register",
                formData,
                {
                    withCredentials: true,
                }
            );

            console.log("Register Response:", response.data);

            alert("Registration successful!");

            navigate("/login");

        } catch (error) {
            console.error("Registration Error:", error);

            alert(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#101411] flex items-center justify-center px-4 py-10">

            {/* Main Container */}
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-[#171E19] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

                {/* Left Section */}
                <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#202C22] to-[#111713] relative overflow-hidden">

                    {/* Background Decoration */}
                    <div className="absolute w-80 h-80 bg-lime-400/10 blur-[100px] rounded-full -top-20 -left-20"></div>

                    {/* Logo */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-12 h-12 bg-lime-400 rounded-xl flex items-center justify-center">
                            <Dumbbell className="text-black" size={26} />
                        </div>

                        <h1 className="text-3xl font-bold text-white tracking-wide">
                            Fit<span className="text-lime-400">Genie</span>
                        </h1>
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400 text-sm mb-6">
                            <Activity size={16} />
                            Your AI Fitness Companion
                        </span>

                        <h2 className="text-5xl font-bold text-white leading-tight mb-6">
                            Transform Your
                            <span className="block text-lime-400">
                                Body & Mind.
                            </span>
                        </h2>

                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Start your fitness journey with personalized
                            workout plans, smart nutrition guidance, and
                            AI-powered fitness recommendations.
                        </p>

                        {/* Features */}
                        <div className="mt-10 space-y-5">

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-lime-400/10 flex items-center justify-center">
                                    <Dumbbell className="text-lime-400" size={20} />
                                </div>
                                <p className="text-gray-300">Personalized Workout Plans</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-lime-400/10 flex items-center justify-center">
                                    <Activity className="text-lime-400" size={20} />
                                </div>
                                <p className="text-gray-300">AI-Powered Fitness Guidance</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-lime-400/10 flex items-center justify-center">
                                    <UserRound className="text-lime-400" size={20} />
                                </div>
                                <p className="text-gray-300">Track Your Fitness Progress</p>
                            </div>

                        </div>
                    </div>

                    <p className="relative z-10 text-gray-500 text-sm">
                        © 2026 FitGenie. Your journey starts here.
                    </p>

                </div>


                {/* Right Section - Registration Form */}
                <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">

                    <div className="w-full max-w-md">

                        {/* Mobile Logo */}
                        <div className="flex lg:hidden items-center justify-center gap-3 mb-10">
                            <div className="w-11 h-11 bg-lime-400 rounded-xl flex items-center justify-center">
                                <Dumbbell className="text-black" size={24} />
                            </div>

                            <h1 className="text-3xl font-bold text-white">
                                Fit<span className="text-lime-400">Genie</span>
                            </h1>
                        </div>

                        {/* Heading */}
                        <div className="mb-8">

                            <p className="text-lime-400 text-sm font-semibold tracking-wider uppercase mb-3">
                                Start Your Journey
                            </p>

                            <h2 className="text-4xl font-bold text-white mb-3">
                                Create Account
                            </h2>

                            <p className="text-gray-400">
                                Join FitGenie and take control of your fitness journey.
                            </p>

                        </div>


                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Full Name */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                                    <input
                                        type="text"
                                        name="fullname"
                                        placeholder="Enter your full name"
                                        value={formData.fullname}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#101411] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                                    />
                                </div>
                            </div>


                            {/* Username */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Username
                                </label>

                                <div className="relative">
                                    <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                                    <input
                                        type="text"
                                        name="username"
                                        placeholder="Choose a username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#101411] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                                    />
                                </div>
                            </div>


                            {/* Email */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#101411] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                                    />
                                </div>
                            </div>


                            {/* Password */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Password
                                </label>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#101411] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                                    />
                                </div>
                            </div>


                            {/* Confirm Password */}
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-[#101411] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none transition-all focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                                    />
                                </div>
                            </div>


                            {/* Register Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-lime-400 hover:bg-lime-300 text-black font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-lime-400/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Creating Account..." : "Create Account"}

                                {!loading && <ArrowRight size={20} />}
                            </button>

                        </form>


                        {/* Login Link */}
                        <div className="mt-8 text-center">

                            <p className="text-gray-400">
                                Already have an account?

                                <button
                                    onClick={() => navigate("/login")}
                                    className="text-lime-400 font-semibold ml-2 hover:text-lime-300 transition-colors"
                                >
                                    Login
                                </button>

                            </p>

                        </div>

                        {/* Footer */}
                        <p className="text-center text-gray-600 text-xs mt-8">
                            By creating an account, you agree to our Terms of Service and Privacy Policy.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}