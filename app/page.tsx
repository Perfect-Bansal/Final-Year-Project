import React from "react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-inter">
      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-4 bg-white/70 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">CollabHub</h1>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-green-600 transition">Features</a>
          <a href="#workflow" className="hover:text-green-600 transition">Workflow</a>
          <a href="#contact" className="hover:text-green-600 transition">Contact</a>
        </nav>

        <div>
          <Link href="/login" className="px-5 py-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
            Login
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="px-10 md:px-20 py-24 flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl font-bold tracking-tight leading-tight text-gray-900">
            A smarter way to collaborate, plan, and deliver projects.
          </h2>
          <p className="text-gray-600 text-lg">
            Powerful tools for project creation, team discovery, real-time
            collaboration, and progress tracking — all in one clean workspace.
          </p>

          <div className="flex gap-4">
            <button className="px-7 py-3.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition">
              Get Started
            </button>
            <button className="px-7 py-3.5 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition">
              View Demo
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center relative">
          <div className="absolute w-72 h-72 bg-green-100 blur-3xl rounded-full -z-10"></div>

          <img
            src="https://cdn.dribbble.com/userupload/12285734/file/original-641c96c160e1a5da8647e865b5f0cc0f.png?resize=1200x900"
            alt="Team Collaboration Illustration"
            className="rounded-xl shadow-2xl w-[500px] object-cover"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="px-10 md:px-20 py-20 bg-gray-50 border-t">
        <h3 className="text-3xl font-bold text-center mb-14">
          Powerful Features for Every Team
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition group">
            <div className="mb-6">
              <svg className="w-12 h-12 text-green-600 group-hover:scale-110 transition"
                fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364 6.364l-2.121-2.121M8.757 8.757L6.636 6.636m12.728 0l-2.121 2.121M8.757 15.243l-2.121 2.121" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold mb-2">Smart Recommendations</h4>
            <p className="text-gray-600">
              Get AI-driven suggestions for collaborators, teams, and project opportunities based on your skills.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition group">
            <div className="mb-6">
              <svg className="w-12 h-12 text-blue-600 group-hover:scale-110 transition"
                fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M8 10h8m-8 4h5m7 2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v10l4-2 4 2 4-2 4 2z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold mb-2">Real-Time Collaboration</h4>
            <p className="text-gray-600">
              Work simultaneously with your team using shared workspaces, interactive boards, and instant updates.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition group">
            <div className="mb-6">
              <svg className="w-12 h-12 text-purple-600 group-hover:scale-110 transition"
                fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M3 3v18h18M7 14l4-4 4 4 4-4" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold mb-2">Progress Tracking</h4>
            <p className="text-gray-600">
              Track milestones, completion rates, and deadlines with visual analytics and auto-updated insights.
            </p>
          </div>
        </div>
      </section>

      {/* WHY SECTION */}
      <section id="workflow" className="px-10 md:px-20 py-24">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-5">
            <h3 className="text-3xl font-bold">Why teams love CollabHub</h3>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Clean, distraction-free dashboard</li>
              <li>✔ Powerful planning & task management tools</li>
              <li>✔ Instant collaboration & messaging</li>
              <li>✔ Real-time tracking & updates</li>
            </ul>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://cdn.dribbble.com/userupload/13291603/file/original-07a2e3c318d3e42bb1f1c5ceb923352f.jpg?resize=1200x900"
              alt="Workflow"
              className="w-[460px] rounded-xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* ⭐ NEW SECTION 1: TESTIMONIALS */}
      <section className="px-10 md:px-20 py-24 bg-gray-50 border-t">
        <h3 className="text-3xl font-bold text-center mb-14">Loved by teams everywhere</h3>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white p-7 rounded-2xl shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 mb-5">
              “CollabHub has transformed how our team works together. The real-time features are game-changing.”
            </p>
            <div className="flex items-center gap-4">
              <img src="https://i.pravatar.cc/80?img=12" className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold">Alex Carter</p>
                <p className="text-gray-500 text-sm">Product Manager</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-7 rounded-2xl shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 mb-5">
              “The project tracking tools help us stay aligned and focused. It’s simple yet extremely powerful.”
            </p>
            <div className="flex items-center gap-4">
              <img src="https://i.pravatar.cc/80?img=32" className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold">Taylor Smith</p>
                <p className="text-gray-500 text-sm">Team Lead</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-7 rounded-2xl shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 mb-5">
              “We found collaborators for our startup project instantly. The recommendations are spot on!”
            </p>
            <div className="flex items-center gap-4">
              <img src="https://i.pravatar.cc/80?img=45" className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold">Riya Sharma</p>
                <p className="text-gray-500 text-sm">Software Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐ NEW SECTION 2: PRICING PREVIEW CTA */}
      <section className="px-10 md:px-20 py-24">
        <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-12 rounded-2xl shadow-xl">
          <h3 className="text-3xl font-bold mb-3">Simple collaboration for teams of all sizes</h3>
          <p className="text-white/90 mb-6 text-lg">
            Choose the role that fits your team — upgrade anytime as you grow.
          </p>

          
        </div>
      </section>

      {/* ⭐ NEW SECTION 3: FINAL CTA */}
      <section className="px-10 md:px-20 py-24 bg-gray-900 text-white text-center rounded-t-3xl">
        <h3 className="text-4xl font-bold mb-6">Ready to get started?</h3>
        <p className="text-gray-300 text-lg mb-10">
          Join thousands of teams using CollabHub to collaborate smarter.
        </p>
        <button className="px-10 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition">
          Create Your Free Account
        </button>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-10 text-center text-gray-600 text-sm bg-gray-50">
        <div className="space-x-6 mb-3">
          <a className="hover:text-green-600" href="#features">Features</a>
          <a className="hover:text-green-600" href="#workflow">Workflow</a>
          <a className="hover:text-green-600" href="#contact">Contact</a>
          <a className="hover:text-green-600" href="#">Privacy Policy</a>
        </div>
        <p>© 2025 CollabHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
