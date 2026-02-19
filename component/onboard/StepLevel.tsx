"use client";
import React, { useState } from "react";

export default function StepLevel({ onNext }: any) {
  const [level, setLevel] = useState("");

  const options = [
    "School",
    "Bachelor",
    "Master",
    "PhD",
    "Working Professional",
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold text-center">
        Which level are you currently in?
      </h2>
      <p className="text-center text-slate-500 mt-2">
        Select the correct option
      </p>

      <div className="grid grid-cols-2 gap-4 mt-8">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setLevel(opt)}
            className={`p-4 border rounded-xl text-sm font-medium transition ${
              level === opt
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "hover:border-blue-400"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex justify-end mt-8">
        <button
          disabled={!level}
          onClick={() => onNext({ level })}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
