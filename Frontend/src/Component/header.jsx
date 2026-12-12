
import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/authContext";
import Logo from "./logo";

export default function Header() {
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const { isAuthenticated, logout } = useAuth();

    const handleSectionNavigation = (section) => {
        setOpen(false);

        if (location.pathname === "/") {
            document.getElementById(section)?.scrollIntoView({
                behavior: "smooth",
            });
        } else {
            navigate("/", {
                state: { scrollTo: section },
            });
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                "http://localhost:4000/api/v1/user/logout",
                {},
                { withCredentials: true }
            );

            logout();
            navigate("/", { replace: true });
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 text-white backdrop-blur">

            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
                
                <Logo />
                {isAuthenticated ? (

                    /* Logged-in Header */

                    <button
                        onClick={handleLogout}
                        className="rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
                    >
                        Logout
                    </button>

                ) : (

                    /* Public Header */

                    <>
                        {/* Desktop Navigation */}
                        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">

                            <button onClick={() => handleSectionNavigation("home")}
                                className="transition hover:text-lime-400">
                                Home
                            </button>

                            <button onClick={() => handleSectionNavigation("features")}
                                className="transition hover:text-lime-400">
                                Features
                            </button>

                            <button onClick={() => handleSectionNavigation("working")}
                                className="transition hover:text-lime-400">
                                How it works
                            </button>

                            <button onClick={() => handleSectionNavigation("about")}
                                className="transition hover:text-lime-400">
                                About
                            </button>

                        </div>

                        {/* Desktop Buttons */}
                        <div className="hidden items-center gap-3 md:flex">

                            <button
                                onClick={() => navigate("/login")}
                                className="rounded-xl px-4 py-2 text-sm text-zinc-300 transition hover:text-white"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => navigate("/register")}
                                className="rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
                            >
                                Get Started
                            </button>

                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden"
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-label="Toggle menu"
                        >
                            {open ? "✕" : "☰"}
                        </button>

                        {/* Mobile Menu */}
                        {open && (
                            <div className="absolute left-0 top-16 w-full border-t border-white/10 bg-zinc-950 px-5 py-5 md:hidden">

                                <div className="flex flex-col gap-4 text-zinc-300">

                                    <button onClick={() => handleSectionNavigation("home")}>
                                        Home
                                    </button>

                                    <button onClick={() => handleSectionNavigation("features")}>
                                        Features
                                    </button>

                                    <button onClick={() => handleSectionNavigation("working")}>
                                        How it works
                                    </button>

                                    <button onClick={() => handleSectionNavigation("about")}>
                                        About
                                    </button>

                                </div>

                                <div className="mt-5 grid grid-cols-2 gap-3">

                                    <button
                                        onClick={() => {
                                            setOpen(false);
                                            navigate("/login");
                                        }}
                                        className="rounded-xl border border-white/10 py-3 text-sm"
                                    >
                                        Login
                                    </button>

                                    <button
                                        onClick={() => {
                                            setOpen(false);
                                            navigate("/register");
                                        }}
                                        className="rounded-xl bg-lime-400 py-3 text-sm font-semibold text-black"
                                    >
                                        Get Started
                                    </button>

                                </div>

                            </div>
                        )}
                    </>
                )}

            </nav>
        </header>
    );
}
