import React from "react";
import { Link } from "react-router-dom";

function Landing() {
    return (
        <div className="min-h-screen bg-[#101411] text-white">

        {/* Hero Section */}
        <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

            <span className="mb-6 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 text-sm text-lime-400">
            Your Personal AI Fitness Assistant
            </span>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
            Transform Your Body.
            <br />
            <span className="text-lime-400">
                Transform Your Life.
            </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Achieve your fitness goals with personalized workout plans,
            AI-powered meal recommendations, and smart progress tracking.
            Your fitness journey starts with FitGenie.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
                to="/register"
                className="rounded-lg bg-lime-400 px-8 py-3 font-semibold text-black transition hover:bg-lime-300"
            >
                Get Started
            </Link>

            <Link
                to="/login"
                className="rounded-lg border border-white/20 px-8 py-3 font-semibold text-white transition hover:border-lime-400 hover:text-lime-400"
            >
                Login
            </Link>
            </div>

        </section>

        {/* Features Section */}
        <section id="features" className="bg-[#151c16] px-6 py-20">

            <div className="mx-auto max-w-7xl">

            <div className="mb-14 text-center">
                <h2 className="text-3xl font-bold md:text-4xl">
                Everything You Need to Stay
                <span className="text-lime-400"> Fit</span>
                </h2>

                <p className="mt-4 text-gray-400">
                Smart tools to help you build a healthier lifestyle.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <h3 className="mb-3 text-xl font-semibold text-lime-400">
                    AI Meal Planner
                </h3>
                <p className="text-sm leading-7 text-gray-400">
                    Get personalized meal recommendations based on your fitness goals.
                </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <h3 className="mb-3 text-xl font-semibold text-lime-400">
                    Workout Plans
                </h3>
                <p className="text-sm leading-7 text-gray-400">
                    Follow workout routines designed according to your fitness level.
                </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <h3 className="mb-3 text-xl font-semibold text-lime-400">
                    Progress Tracking
                </h3>
                <p className="text-sm leading-7 text-gray-400">
                    Monitor your weight, activity, and fitness improvements.
                </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#202820] p-6">
                <h3 className="mb-3 text-xl font-semibold text-lime-400">
                    AI Assistant
                </h3>
                <p className="text-sm leading-7 text-gray-400">
                    Get guidance and answers to your everyday fitness questions.
                </p>
                </div>

            </div>
            </div>
        </section>

        {/* How It Works */}
        <section id="working" className="mx-auto max-w-7xl px-6 py-20">

            <h2 className="text-center text-3xl font-bold md:text-4xl">
            How <span className="text-lime-400">FitGenie</span> Works
            </h2>

            <div className="mt-14 grid gap-10 text-center md:grid-cols-3">

            <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 text-2xl font-bold text-black">
                1
                </div>
                <h3 className="mt-5 text-xl font-semibold">Create Account</h3>
                <p className="mt-3 text-gray-400">
                Register and enter your basic fitness information.
                </p>
            </div>

            <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 text-2xl font-bold text-black">
                2
                </div>
                <h3 className="mt-5 text-xl font-semibold">Set Your Goals</h3>
                <p className="mt-3 text-gray-400">
                Choose your fitness goals and get personalized guidance.
                </p>
            </div>

            <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 text-2xl font-bold text-black">
                3
                </div>
                <h3 className="mt-5 text-xl font-semibold">Track Progress</h3>
                <p className="mt-3 text-gray-400">
                Follow your plans and monitor your fitness journey.
                </p>
            </div>

            </div>
        </section>

        {/* CTA Section */}
        <section id="about" className="px-6 py-20 text-center">

            <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Your
            <span className="text-lime-400"> Fitness Journey?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Take the first step towards a healthier and stronger version of yourself.
            </p>

            <Link
            to="/register"
            className="mt-8 inline-block rounded-lg bg-lime-400 px-8 py-3 font-semibold text-black transition hover:bg-lime-300"
            >
            Join FitGenie Today
            </Link>

        </section>

        </div>
    );
}

export default Landing;