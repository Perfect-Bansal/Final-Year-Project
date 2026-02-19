"use client";
import React from "react";
import Sidebar from "@/component/sidebar";
import TopNavbar from "@/component/navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const stats = [
  { label: "Total Tasks", value: 100 },
  { label: "Completed Tasks", value: 80 },
  { label: "Tasks Overdue", value: 3 },
  { label: "In Progress", value: 20 },
];

const pieData = [
  { name: "Completed", value: 50 },
  { name: "In Progress", value: 25 },
  { name: "To Do", value: 25 },
];

const barData = [
  { name: "Bob", progress: 85 },
  { name: "Alice", progress: 80 },
  { name: "John", progress: 90 },
  { name: "Samir", progress: 65 },
  { name: "Smith", progress: 75 },
];

const lineData = [
  { month: "Jan", planned: 20, actual: 15 },
  { month: "Feb", planned: 25, actual: 20 },
  { month: "Mar", planned: 30, actual: 28 },
  { month: "Apr", planned: 40, actual: 35 },
  { month: "May", planned: 50, actual: 40 },
  { month: "Jun", planned: 60, actual: 45 },
];

const COLORS = ["#4ade80", "#facc15", "#fca5a5"];

export default function ProgressAnalytics() {
  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        <TopNavbar />
      <h1 className="text-2xl font-bold text-slate-800 mb-8">Progress Analytics</h1>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow"
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="text-2xl font-bold text-slate-800">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Pie */}
        <div className="col-span-4 bg-white p-6 rounded-xl border shadow">
          <h3 className="font-semibold mb-4">Task Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={90}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 text-xs mt-4">
            {pieData.map((p, i) => (
              <span key={i} className="flex items-center gap-1">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: COLORS[i] }}
                />
                {p.name}
              </span>
            ))}
          </div>
        </div>

        {/* Project Progress */}
        <div className="col-span-3 bg-white p-6 rounded-xl border shadow">
          <h3 className="font-semibold mb-4">Project Progress</h3>
          <p className="text-sm text-slate-600 mb-2">50%</p>
          <div className="h-2 bg-slate-200 rounded-full">
            <div className="h-2 bg-green-500 rounded-full w-1/2" />
          </div>
          <p className="text-xs text-slate-500 mt-3">Due: July 15, 2026</p>
        </div>

        {/* Per Member */}
        <div className="col-span-5 bg-white p-6 rounded-xl border shadow">
          <h3 className="font-semibold mb-4">Per Member Progress</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar dataKey="progress" fill="#4ade80" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white mt-10 p-6 rounded-xl border shadow">
        <h3 className="font-semibold mb-4">Progress Graph</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="planned" stroke="#f43f5e" />
            <Line type="monotone" dataKey="actual" stroke="#6366f1" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
    </div>
  );
}
