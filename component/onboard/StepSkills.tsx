"use client";
import React, { useState } from "react";


export default function StepSkills({ onNext, onPrev }: any) {
const skillsList = ["React", "Node", "Python", "Figma", "TensorFlow", "SQL", "Docker"];
const [skills, setSkills] = useState<string[]>([]);


const toggle = (s: string) => {
setSkills((prev) => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
};


return (
<div>
<h2 className="text-2xl font-semibold text-center">Select Your Skills</h2>
<p className="text-center text-slate-500 mt-2">Choose multiple</p>


<div className="grid grid-cols-3 gap-3 mt-8">
{skillsList.map((s) => (
<button
key={s}
onClick={() => toggle(s)}
className={`p-3 border rounded-lg text-sm ${
skills.includes(s) ? "bg-indigo-50 border-indigo-600 text-indigo-700" : "hover:border-indigo-400"
}`}
>
{s}
</button>
))}
</div>


<div className="flex justify-between mt-8">
<button onClick={onPrev} className="text-slate-500">← Previous</button>
<button
onClick={() => onNext({ skills })}
className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
>
Next →
</button>
</div>
</div>
);
}