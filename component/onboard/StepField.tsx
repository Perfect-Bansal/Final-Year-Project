"use client";
import React, { useState } from "react";


export default function StepField({ onNext, onPrev }: any) {
const fields = ["Frontend", "Backend", "UI/UX", "AI/ML", "Blockchain", "Data Science", "Mobile Dev"];
const [field, setField] = useState("");


return (
<div>
<h2 className="text-2xl font-semibold text-center">Choose Your Field of Interest</h2>
<p className="text-center text-slate-500 mt-2">Select area you are experienced/interested in</p>


<div className="grid grid-cols-2 gap-4 mt-8">
{fields.map((f) => (
<button
key={f}
onClick={() => setField(f)}
className={`p-4 border rounded-xl text-sm font-medium transition ${
field === f ? "border-green-600 bg-green-50 text-green-700" : "hover:border-green-400"
}`}
>
{f}
</button>
))}
</div>


<div className="flex justify-between mt-8">
<button onClick={onPrev} className="text-slate-500">← Previous</button>
<button
disabled={!field}
onClick={() => onNext({ field })}
className="px-6 py-2 bg-green-600 text-white rounded-lg disabled:opacity-40"
>
Next →
</button>
</div>
</div>
);
}