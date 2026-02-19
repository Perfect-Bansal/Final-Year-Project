"use client";

import Link from "next/link";
import TopNavbar from "@/component/navbar";
import JoinProjectModal from "@/component/Recommend/JoinProjectModal";
import { useState } from "react";

export default function RecommendedProjectsPage() {
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");

  const projects = [
    {
      title: "E-commerce Platform Revamp",
      description: "Overhaul of existing e-commerce platform with new design",
      roles: ["Developer", "UI/UX"],
      visibility: "Public",
      domain: "E-commerce",
    },
    {
      title: "AI Healthcare Assistant",
      description: "AI-based assistant for patient support and diagnostics",
      roles: ["AI/ML", "Backend"],
      visibility: "Public",
      domain: "Healthcare",
    },
    {
      title: "Smart Education Platform",
      description: "Digital learning system with analytics and collaboration",
      roles: ["Frontend", "UI/UX"],
      visibility: "Public",
      domain: "EdTech",
    },
    {
      title: "Mental Health Support App",
      description: "Anonymous mental health support community platform",
      roles: ["Mobile", "UI/UX"],
      visibility: "Public",
      domain: "Health",
    },
    {
      title: "Blockchain Identity System",
      description: "Decentralized digital identity management platform",
      roles: ["Blockchain", "Backend"],
      visibility: "Public",
      domain: "Blockchain",
    },
    {
      title: "Smart City Dashboard",
      description: "Data-driven city management and analytics dashboard",
      roles: ["Data", "Frontend"],
      visibility: "Public",
      domain: "Smart City",
    },
  ];

  return (
    <div className="flex bg-[#f5f7fb] h-screen flex-col">
      {/* TOP NAVBAR */}
      <TopNavbar />

      <div className="min-h-screen bg-[#f5f7fb] px-10 py-10">
        {/* ---- HEADER ---- */}
        <div className="max-w-screen-2xl mx-auto mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Suggested Projects</h1>
          <p className="text-slate-600 mt-2">
            Projects recommended based on your profile, skills, and interests
          </p>
        </div>

        {/* ---- PROJECT GRID ---- */}
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition flex flex-col justify-between"
            >
              {/* ---- TOP ---- */}
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-gray-500">{p.domain}</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                    {p.visibility}
                  </span>
                </div>

                <h3 className="font-semibold text-lg text-black">{p.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{p.description}</p>
              </div>

              {/* ---- ROLES ---- */}
              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-1">Roles required:</p>
                <div className="flex flex-wrap gap-2">
                  {p.roles.map((r, idx) => (
                    <span
                      key={idx}
                      className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-md"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* ---- ACTION ---- */}
              <div className="mt-5 flex justify-between items-center">
                <Link
                  href="/onboarding"
                  className="text-sm text-blue-600 font-medium hover:underline"
                >
                  View Details
                </Link>

                <button
                  onClick={() => {
                    setSelectedProject(p.title);
                    setOpen(true);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                >
                  Join Project
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ---- JOIN PROJECT MODAL ---- */}
        <JoinProjectModal
          isOpen={open}
          onClose={() => setOpen(false)}
          projectName={selectedProject}
          projectOwner="Project Creator"
          onSubmit={(message) => {
            console.log("Join request sent:", message);
            // Add API call here
            setOpen(false);
          }}
        />
      </div>
    </div>
  );
}
