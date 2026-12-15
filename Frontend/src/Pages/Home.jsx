import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-[#101411] px-6 py-10 text-white">

        <div className="mx-auto max-w-7xl">

            {/* Welcome Section */}
            <div className="mb-10">
            <h1 className="text-3xl font-bold md:text-4xl">
                Welcome Back to <span className="text-lime-400">FitGenie!</span>
            </h1>

            <p className="mt-3 text-gray-400">
                Stay consistent, stay healthy, and keep moving towards your goals.
            </p>
            </div>

            {/* Overview Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <p className="text-gray-400">Daily Calories</p>
                <h2 className="mt-3 text-3xl font-bold text-lime-400">450</h2>
                <p className="mt-2 text-sm text-gray-500">Calories burned</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <p className="text-gray-400">Water Intake</p>
                <h2 className="mt-3 text-3xl font-bold text-lime-400">2.0 L</h2>
                <p className="mt-2 text-sm text-gray-500">Daily water intake</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <p className="text-gray-400">Steps</p>
                <h2 className="mt-3 text-3xl font-bold text-lime-400">6,500</h2>
                <p className="mt-2 text-sm text-gray-500">Today's steps</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <p className="text-gray-400">Workout</p>
                <h2 className="mt-3 text-3xl font-bold text-lime-400">45 Min</h2>
                <p className="mt-2 text-sm text-gray-500">Today's activity</p>
            </div>

            </div>

            {/* Main Sections */}
            <div className="mt-12 grid gap-8 lg:grid-cols-2">

            {/* Workout */}
            <div className="rounded-2xl border border-white/10 bg-[#202820] p-8">

                <h2 className="text-2xl font-bold">
                Your <span className="text-lime-400">Workout Plan</span>
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                Follow your personalized workout routine and build a stronger,
                healthier body.
                </p>

                <div className="mt-6 space-y-3 text-gray-300">
                <p>• Push-ups</p>
                <p>• Squats</p>
                <p>• Plank</p>
                <p>• Running</p>
                </div>

                <button className="mt-8 rounded-lg bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300">
                View Workouts
                </button>

            </div>

            {/* Meal Planner */}
            <div className="rounded-2xl border border-white/10 bg-[#202820] p-8">

                <h2 className="text-2xl font-bold">
                AI <span className="text-lime-400">Meal Planner</span>
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                Get meal recommendations based on your fitness goals,
                calorie requirements, and daily protein intake.
                </p>

                <div className="mt-6 space-y-3 text-gray-300">
                <p>• Breakfast – Oats and fruits</p>
                <p>• Lunch – Rice, dal and vegetables</p>
                <p>• Snacks – Nuts and fruits</p>
                <p>• Dinner – Paneer and vegetables</p>
                </div>

                <button className="mt-8 rounded-lg bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300">
                View Meal Plan
                </button>

            </div>

            </div>

            {/* Bottom CTA */}
            <div className="mt-10 rounded-2xl border border-lime-400/20 bg-lime-400/10 p-8 text-center">

            <h2 className="text-2xl font-bold">
                Ready to improve your fitness?
            </h2>

            <p className="mt-3 text-gray-400">
                Track your progress and achieve your fitness goals with FitGenie.
            </p>

            <Link
                to="/profile"
                className="mt-6 inline-block rounded-lg bg-lime-400 px-7 py-3 font-semibold text-black transition hover:bg-lime-300"
            >
                Complete Your Fitness Profile
            </Link>

            </div>

        </div>

        </div>
    );
}

export default Home;