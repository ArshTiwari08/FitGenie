import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:4000/api/v1/user/logout",
        {},
        { withCredentials: true }
      );

      logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#101411] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-gray-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-lime-400">
          FitGenie
        </h1>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-lime-400 px-5 py-2 font-semibold text-black transition hover:bg-lime-300"
        >
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div>
          <h2 className="text-3xl font-bold">
            Welcome back, {user?.fullname || "User"}! 👋
          </h2>

          <p className="mt-2 text-gray-400">
            Let's make today count. Your fitness journey continues here.
          </p>
        </div>

        {/* Fitness Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-[#202820] p-6">
            <h3 className="text-lg font-semibold">🔥 Calories Burned</h3>
            <p className="mt-4 text-3xl font-bold text-lime-400">450 kcal</p>
            <p className="mt-2 text-sm text-gray-400">
              Daily activity progress
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#202820] p-6">
            <h3 className="text-lg font-semibold">💧 Water Intake</h3>
            <p className="mt-4 text-3xl font-bold text-lime-400">1.5 L</p>
            <p className="mt-2 text-sm text-gray-400">
              Daily hydration
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#202820] p-6">
            <h3 className="text-lg font-semibold">🏃 Steps</h3>
            <p className="mt-4 text-3xl font-bold text-lime-400">6,250</p>
            <p className="mt-2 text-sm text-gray-400">
              Daily step count
            </p>
          </div>
        </div>

        {/* Features */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Your Fitness Activities</h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-800 bg-[#202820] p-6">
              <h3 className="text-xl font-semibold text-lime-400">
                AI Meal Planner
              </h3>
              <p className="mt-3 text-gray-400">
                Get personalized meal recommendations based on your fitness goals.
              </p>
              <button className="mt-5 rounded-lg bg-lime-400 px-5 py-2 font-semibold text-black hover:bg-lime-300">
                Explore Meals
              </button>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-[#202820] p-6">
              <h3 className="text-xl font-semibold text-lime-400">
                Workout Plans
              </h3>
              <p className="mt-3 text-gray-400">
                Discover workouts designed to help you achieve your goals.
              </p>
              <button className="mt-5 rounded-lg bg-lime-400 px-5 py-2 font-semibold text-black hover:bg-lime-300">
                Explore Workouts
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;