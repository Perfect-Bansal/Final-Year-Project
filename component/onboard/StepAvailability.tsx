"use client";
import React, { useState } from "react";

export default function StepAvailability({ onNext, onPrev }: any) {
  const options = [
    "<5 hrs/week",
    "5-10 hrs/week",
    "10-20 hrs/week",
    "Full-time",
  ];
  const [time, setTime] = useState("");

  return (
    <div>
      <h2 className="text-2xl font-semibold text-center">Your Availability</h2>

      <div className="grid grid-cols-2 gap-4 mt-8">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => setTime(o)}
            className={`p-4 border rounded-xl ${time === o ? "bg-purple-50 border-purple-600" : "hover:border-purple-400"}`}
          >
            {o}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={onPrev} className="text-slate-500">
          ← Previous
        </button>
        <button
          onClick={() => onNext({ availability: time })}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
