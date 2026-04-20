import React from "react";

export default function HowItWorks() {
  return (
    <section className="bg-black py-16 text-white w-full" id="how-it-works">
      <h2 className="text-3xl font-bold text-center mb-10 text-yellow-400">How It Works</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 px-4">
        {/* For Users */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">For Users</h3>
          <ol className="space-y-4 list-decimal list-inside">
            <li>
              <span className="font-bold text-yellow-300">Open the Splash n Go App</span> and enter your location.
            </li>
            <li>
              <span className="font-bold text-yellow-300">Request a Service:</span> Select your car wash or cleaning package.
            </li>
            <li>
              <span className="font-bold text-yellow-300">Get Matched Instantly:</span> A nearby Splasher accepts and heads your way.
            </li>
            <li>
              <span className="font-bold text-yellow-300">Enjoy a Gleaming Car:</span> Your car is cleaned at your location. Pay securely in-app!
            </li>
          </ol>
        </div>
        {/* For Splashers */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">For Splashers</h3>
          <ol className="space-y-4 list-decimal list-inside">
            <li>
              <span className="font-bold text-yellow-300">Get Notified:</span> Receive job requests in your area.
            </li>
            <li>
              <span className="font-bold text-yellow-300">Accept Jobs:</span> Review and accept the jobs you want.
            </li>
            <li>
              <span className="font-bold text-yellow-300">Provide Service & Get Paid:</span> Arrive, clean, and get paid directly through the app.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}