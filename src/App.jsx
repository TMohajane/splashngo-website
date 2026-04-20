import React from "react";
import {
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

const stats = [
  {
    value: "500+",
    title: "Washes Completed",
    description: "Across Gauteng & beyond",
  },
  {
    value: "200+",
    title: "Happy Customers",
    description: "And counting every day",
  },
  {
    value: "50+",
    title: "Active Splashers",
    description: "Trusted professionals",
  },
  {
    value: "99%",
    title: "Customer Satisfaction",
    description: "We go above and beyond",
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
          <p className="hero-tagline">
            Effortless clean, speedy gleam — premium on-demand car care brought to your doorstep.
          </p>

          <div className="hero-cta-row">
            <a href="#how-it-works" className="btn btn-primary shimmer-cta">
              See How It Works
            </a>
            <a href="#register" className="btn btn-secondary">
              Become a Splasher
            </a>
          </div>

          <p className="hero-description">
            Splash n Go is your on-demand mobile car wash and cleaning service. Book a wash wherever
            you are, and a trusted Splasher comes to you fast, easy, and secure.
          </p>
        </section>

        <section className="stats-section glass card-lift">
          <span className="pill-badge">By The Numbers</span>
          <h2 className="section-title stats-title">
            Proven <span>Results</span>
          </h2>
          <div className="stats-grid">
            {stats.map((stat) => (
              <article className="glass card-lift stat-card" key={stat.title}>
                <p className="stat-value">{stat.value}</p>
                <div className="stat-underline" />
                <h3>{stat.title}</h3>
                <p>{stat.description}</p>
              </article>
            ))}
          </div>
        </section>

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
