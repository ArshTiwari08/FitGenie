import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101411] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold">
              Fit<span className="text-lime-400">Genie</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Your Body. Your Goals. Your AI Fitness Guide.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-lime-400">
              Home
            </Link>

            <a href="/#features" className="hover:text-lime-400">
              Features
            </a>

            <a href="/#about" className="hover:text-lime-400">
              About
            </a>

            <Link to="/login" className="hover:text-lime-400">
              Login
            </Link>

            <Link to="/register" className="hover:text-lime-400">
              Register
            </Link>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} FitGenie. All rights reserved.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Made with <span className="text-lime-400">♥</span> for a healthier life.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;