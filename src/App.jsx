import React from "react";
import {
  FaArrowDown,
  FaCreditCard,
  FaHeart,
  FaLeaf,
  FaMapMarkedAlt,
  FaUserShield,
} from "react-icons/fa";
import "./App.css";
import HowItWorks from "./components/HowItWorks";
import NavBar from "./components/NavBar";

const features = [
  {
    title: "Eco-Friendly",
    description: "Water-saving techniques and environmentally conscious products in every wash.",
    icon: FaLeaf,
  },
  {
    title: "Trusted Pros",
    description: "Background-checked Splashers trained to deliver consistent, premium quality.",
    icon: FaUserShield,
  },
  {
    title: "Cashless",
    description: "Secure in-app payments make every service fast, safe, and frictionless.",
    icon: FaCreditCard,
  },
  {
    title: "Real-Time Tracking",
    description: "Know exactly when your Splasher is arriving with live service updates.",
    icon: FaMapMarkedAlt,
  },
];

export default function App() {
  return (
    <div className="app-shell">
      <div className="premium-orb premium-orb--one" />
      <div className="premium-orb premium-orb--two" />
      <div className="premium-orb premium-orb--three" />

      <a href="/" className="top-logo" aria-label="Splash n Go logo">
        <img src="/splash_logo.jpg" alt="Splash n Go logo" />
      </a>

      <NavBar />

      <main className="main-content">
        <section className="hero-card glass glow-soft animate-fade-in-up">
          <h1>
            Splash <span>N Go</span>
          </h1>
          <p className="hero-tagline">Effortless Clean, Speedy Gleam</p>

          <div className="hero-cta-row">
            <a href="#download" className="btn btn-primary shimmer-cta">
              Download the App
            </a>
            <a href="#register" className="btn btn-secondary">
              Become a Splasher
            </a>
          </div>

          <div className="store-links" id="download">
            <a href="https://play.google.com/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
              />
            </a>
            <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
              />
            </a>
          </div>

          <p className="hero-description">
            Splash n Go is your on-demand mobile car wash and cleaning service. Book a wash wherever
            you are, and a trusted Splasher comes to you fast, easy, and secure.
          </p>
        </section>

        <div className="scroll-indicator">
          <span>See How It Works</span>
          <FaArrowDown />
        </div>

        <HowItWorks />

        <section className="features-section">
          <h2 className="section-title">Why Splash N Go</h2>
          <div className="gold-divider" />
          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="glass card-lift feature-card">
                  <Icon className="feature-icon" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="register" className="register-section">
          <div className="glass card-lift register-card">
            <h2>Become a Splasher</h2>
            <p>
              Join the Splash N Go network, set flexible hours, and earn by delivering premium car care.
            </p>
            <a href="/become-a-splasher.html" className="btn btn-primary shimmer-cta">
              Register as a Splasher
            </a>
          </div>
        </section>
      </main>

      <footer className="premium-footer">
        <p>© 2025 Splash N Go. All rights reserved.</p>
        <p className="footer-links">
          <a href="/terms.html">Terms</a>
          <span>|</span>
          <a href="/privacy.html">Privacy</a>
          <span>|</span>
          <a href="/refunds.html">Refunds</a>
          <span>|</span>
          <a href="/contact.html">Contact</a>
        </p>
        <p className="footer-signature">
          Created with <FaHeart aria-label="love" /> by C401 Studios
        </p>
      </footer>
    </div>
  );
}
