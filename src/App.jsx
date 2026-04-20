import React from "react";
import NavBar from "./components/NavBar";
import HowItWorks from "./components/HowItWorks";
import { FaArrowDown } from "react-icons/fa";

export default function App() {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-yellow-900 min-h-screen flex flex-col items-center relative">
      {/* Top-left persistent logo with a subtle ring */}
      <a
        href="/"
        className="fixed top-4 left-4 z-50 flex items-center"
        style={{ width: '48px', height: '48px' }}
      >
        <img
          src="/splash_logo.jpg"
          alt="Splash n Go logo"
          className="w-12 h-12 rounded-full shadow-lg ring-4 ring-yellow-400"
          style={{ objectFit: "cover" }}
        />
      </a>

      <NavBar />

      {/* Card Hero Section */}
      <main className="pt-32 pb-16 w-full flex flex-col items-center justify-center px-2">
        <div className="bg-black/80 rounded-2xl shadow-2xl px-8 py-12 max-w-2xl w-full flex flex-col items-center border border-yellow-900/30">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white text-center mb-3 drop-shadow-lg tracking-tight">
            Splash <span className="text-yellow-400 font-normal">N Go</span>
          </h1>
          <p className="text-xl md:text-2xl text-yellow-100 text-center mb-8 font-light tracking-wide">
            Effortless Clean, Speedy Gleam
          </p>

          {/* Call to Action */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 w-full justify-center">
            <a
              href="#download"
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 hover:from-yellow-300 hover:to-yellow-200 text-black font-bold px-8 py-3 rounded-lg shadow-lg text-lg transition duration-300 transform hover:scale-105 text-center"
            >
              Download the App
            </a>
            <a
              href="#register"
              className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-3 rounded-lg shadow-inner text-lg border-2 border-yellow-400 transition duration-300 text-center"
            >
              Become a Splasher
            </a>
          </div>

          {/* App Store & Play Store buttons */}
          <div className="flex flex-row gap-4 mb-8" id="download">
            <a href="https://play.google.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-12 hover:opacity-80 transition duration-200"
              />
            </a>
            <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="h-12 hover:opacity-80 transition duration-200"
              />
            </a>
          </div>

          {/* Description */}
          <p className="text-gray-300 max-w-xl text-center mb-4 text-lg">
            Splash n Go is your on-demand mobile car wash and cleaning service.
            Book a wash wherever you are, and a trusted Splasher will come to you—fast, easy, and secure.
          </p>
        </div>

        {/* Animated scroll indicator */}
        <div className="mt-8 flex flex-col items-center animate-bounce text-yellow-400">
          <span className="text-xs uppercase tracking-widest mb-1">See How It Works</span>
          <FaArrowDown className="text-2xl" />
        </div>
      </main>

      {/* How It Works Section */}
      <HowItWorks />
    </div>
  );
}