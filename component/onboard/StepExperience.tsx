"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function StepExperience({ onPrev, formData }: any) {
  const [exp, setExp] = useState(2);
  const router = useRouter();

  const labels = ["New", "3 months", "6 months", "1 year", "2+ years"];

  const submit = () => {
    const finalData = { ...formData, experience: labels[exp] };
    console.log(finalData);

    // navigate to recommended projects page
    router.push("/Recommendation");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-center">
        How experienced are you?
      </h2>

      <div className="flex justify-center gap-6 mt-10">
        {labels.map((l, i) => (
          <button
            key={i}
            onClick={() => setExp(i)}
            className={`w-4 h-4 rounded-full ${
              i <= exp ? "bg-green-500" : "bg-slate-300"
            }`}
          ></button>
        ))}
      </div>

      <p className="text-center text-slate-600 mt-4">{labels[exp]}</p>

      <div className="flex justify-between mt-10">
        <button onClick={onPrev} className="text-slate-500">
          ← Previous
        </button>
        <button
          onClick={submit}
          className="px-6 py-2 bg-green-600 text-white rounded-lg"
        >
          Submit 
        </button>
      </div>
    </div>
  );
}
