import React from "react";
import Link from "next/link";
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-gray-800">CollabHub</h1>
        <nav className="flex items-center gap-6">
          <a href="#" className="hover:text-green-600 font-medium">
            About
          </a>
          <a href="#" className="hover:text-green-600 font-medium">
            Features
          </a>
          <a href="#" className="hover:text-green-600 font-medium">
            Contact
          </a>
          <button className="px-5 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition">
            <Link href="/login">login</Link>
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20 gap-10">
        {/* LEFT TEXT */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Empower your team to plan, collaborate, and deliver — all in one
            smart workspace.
          </h2>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition">
              Get Started
            </button>
            <button className="px-6 py-3 text-green-600 font-medium rounded-lg border border-green-500 hover:bg-green-50 transition">
              See Demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/8698/8698365.png"
            alt="CollabHub Dashboard"
            className="w-96 h-auto"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-10 md:px-20 py-10 grid md:grid-cols-3 gap-8 text-center">
        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-md transition h-80">
          <div className="text-yellow-500 text-4xl mb-4">📍</div>
          <h3 className="font-bold text-lg mb-2">Smart Recommendations</h3>
          <p className="text-gray-600">
            AI-based suggestions for teammates and opportunities.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-md transition">
          <div className="text-blue-500 text-4xl mb-4">💬</div>
          <h3 className="font-bold text-lg mb-2">Real-Time Collaboration</h3>
          <p className="text-gray-600">
            Work together instantly with shared boards and live updates.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow hover:shadow-md transition">
          <div className="text-green-500 text-4xl mb-4">📊</div>
          <h3 className="font-bold text-lg mb-2">Progress Tracking</h3>
          <p className="text-gray-600">
            Stay on top of goals with automatic milestone updates.
          </p>
        </div>
      </section>

      {/* WHY COLLABHUB SECTION */}
      <section className="px-10 md:px-20 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="md:w-1/2 space-y-4">
          <h3 className="text-3xl font-bold mb-4">Why CollabHub</h3>
          <ul className="space-y-3 text-gray-700">
            <li>✅ Get everyone on the same page</li>
            <li>✅ Visualize team progress in real-time</li>
            <li>✅ Discover the best collaborators for your project</li>
            <li>✅ Stay updated with instant notifications</li>
          </ul>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/8705/8705978.png"
            alt="Team collaboration illustration"
            className="w-96 h-auto"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-6 text-center text-gray-600 text-sm">
        <div className="space-x-6 mb-2">
          <a href="#" className="hover:text-green-600">
            About
          </a>
          <a href="#" className="hover:text-green-600">
            Features
          </a>
          <a href="#" className="hover:text-green-600">
            Contact
          </a>
          <a href="#" className="hover:text-green-600">
            Privacy Policy
          </a>
        </div>
        <p>© 2025 CollabHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
