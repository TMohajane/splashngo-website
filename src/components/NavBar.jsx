import React from "react";

export default function NavBar() {
  return (
    <nav className="w-full bg-black border-b border-yellow-200 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2">
          {/* Logo removed */}
          <span className="text-white font-bold text-xl">
            Splash <span className="text-gray-400 font-normal">N Go</span>
          </span>
        </a>
        <div className="flex gap-6">
          <a href="#how-it-works" className="text-yellow-300 hover:text-white font-semibold transition">How It Works</a>
          <a href="#download" className="text-yellow-300 hover:text-white font-semibold transition">Download</a>
          <a href="#register" className="text-yellow-300 hover:text-white font-semibold transition">Become a Splasher</a>
        </div>
      </div>
    </nav>
  );
}