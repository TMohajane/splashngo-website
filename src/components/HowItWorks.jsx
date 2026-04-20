import React from "react";
import { FaBell, FaCheckCircle, FaMobileAlt, FaMoneyBillWave } from "react-icons/fa";

const userSteps = [
  {
    title: "Open the Splash n Go App",
    description: "Enter your location and choose your preferred wash package in seconds.",
    icon: FaMobileAlt,
  },
  {
    title: "Request a Service",
    description: "Choose your service and get matched quickly with a trusted nearby Splasher.",
    icon: FaBell,
  },
  {
    title: "Enjoy a Gleaming Car",
    description: "Your car is cleaned right where you are, then payment is completed securely in-app.",
    icon: FaCheckCircle,
  },
];

const splasherSteps = [
  {
    title: "Get Notified",
    description: "Receive real-time service requests in your area on your phone.",
    icon: FaBell,
  },
  {
    title: "Accept Jobs",
    description: "Review job details and accept services that fit your schedule.",
    icon: FaCheckCircle,
  },
  {
    title: "Provide Service & Get Paid",
    description: "Deliver premium service and receive secure cashless payouts directly in-app.",
    icon: FaMoneyBillWave,
  },
];

function StepList({ title, steps }) {
  return (
    <div>
      <h3 className="how-subtitle">{title}</h3>
      <ol className="steps-list">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="glass card-lift step-card">
              <span className="step-badge">{index + 1}</span>
              <div>
                <div className="step-title-row">
                  <Icon />
                  <span>{step.title}</span>
                </div>
                <p>{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <h2 className="section-title">How It Works</h2>
      <div className="gold-divider" />
      <div className="how-grid">
        <StepList title="For Users" steps={userSteps} />
        <StepList title="For Splashers" steps={splasherSteps} />
      </div>
    </section>
  );
}
