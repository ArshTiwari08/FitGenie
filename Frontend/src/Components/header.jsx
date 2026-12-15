import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import Logo from "./logo";

function Header() {
    const { isAuthenticated, loading, logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        setMenuOpen(false);
        navigate("/login");
    };

    const handleScroll = (section) => {
        setMenuOpen(false);

        if (location.pathname !== "/") {
        navigate(`/#${section}`);
        return;
        }

        document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    };

    if (loading) return null;

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101411]/95 px-6 py-4 text-white shadow-lg backdrop-blur-md">

        <div className="mx-auto flex max-w-7xl items-center justify-between">

            {/* Logo */}
            <Link to="/" onClick={() => setMenuOpen(false)}>
            <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex">

            <Link
                to="/"
                className="text-gray-300 transition hover:text-lime-400"
            >
                Home
            </Link>

            {!isAuthenticated && (
                <>
                <button
                    onClick={() => handleScroll("features")}
                    className="text-gray-300 transition hover:text-lime-400"
                >
                    Features
                </button>

                <button
                    onClick={() => handleScroll("working")}
                    className="text-gray-300 transition hover:text-lime-400"
                >
                    How It Works
                </button>

                <button
                    onClick={() => handleScroll("about")}
                    className="text-gray-300 transition hover:text-lime-400"
                >
                    About
                </button>
                </>
            )}

            {isAuthenticated && (
                <Link
                to="/home"
                className="text-gray-300 transition hover:text-lime-400"
                >
                Dashboard
                </Link>
            )}

            </nav>

            {/* Desktop Buttons */}
            <div className="hidden items-center gap-4 md:flex">

            {!isAuthenticated ? (
                <>
                <Link
                    to="/login"
                    className="rounded-lg px-5 py-2.5 font-medium text-white transition hover:text-lime-400"
                >
                    Login
                </Link>

                <Link
                    to="/register"
                    className="rounded-lg bg-lime-400 px-6 py-2.5 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-lime-300"
                >
                    Signup
                </Link>
                </>
            ) : (
                <button
                onClick={handleLogout}
                className="rounded-lg bg-lime-400 px-6 py-2.5 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-lime-300"
                >
                Logout
                </button>
            )}

            </div>

            {/* Mobile Menu Button */}
            <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-lime-400 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            >
            {menuOpen ? "✕" : "☰"}
            </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
            <div className="mt-5 flex flex-col gap-5 border-t border-white/10 py-5 md:hidden">

            <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-lime-400"
            >
                Home
            </Link>

            {!isAuthenticated && (
                <>
                <button
                    onClick={() => handleScroll("features")}
                    className="text-left text-gray-300 hover:text-lime-400"
                >
                    Features
                </button>

                <button
                    onClick={() => handleScroll("working")}
                    className="text-left text-gray-300 hover:text-lime-400"
                >
                    How It Works
                </button>

                <button
                    onClick={() => handleScroll("about")}
                    className="text-left text-gray-300 hover:text-lime-400"
                >
                    About
                </button>

                <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-gray-300 hover:text-lime-400"
                >
                    Login
                </Link>

                <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="w-fit rounded-lg bg-lime-400 px-6 py-2.5 font-semibold text-black"
                >
                    Signup
                </Link>
                </>
            )}

            {isAuthenticated && (
                <>
                <Link
                    to="/home"
                    onClick={() => setMenuOpen(false)}
                    className="text-gray-300 hover:text-lime-400"
                >
                    Dashboard
                </Link>

                <button
                    onClick={handleLogout}
                    className="w-fit rounded-lg bg-lime-400 px-6 py-2.5 font-semibold text-black"
                >
                    Logout
                </button>
                </>
            )}

            </div>
        )}

        </header>
    );
}

export default Header;