"use client";
import React, { useState } from "react";
import StepLevel from "@/component/onboard/StepLevel";
import StepField from "@/component/onboard/StepField";
import StepSkills from "@/component/onboard/StepSkills";
import StepAvailability from "@/component/onboard/StepAvailability";
import StepExperience from "@/component/onboard/StepExperience";

export default function OnboardingContainer() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});

  const next = (data: any) => {
    setFormData({ ...formData, ...data });
    setStep(step + 1);
  };

  const prev = () => setStep(step - 1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f7fb]">
      <div className="bg-white w-[720px] p-10 rounded-2xl shadow-lg border text-black">
        {step === 1 && <StepLevel onNext={next} />}
        {step === 2 && <StepField onNext={next} onPrev={prev} />}
        {step === 3 && <StepSkills onNext={next} onPrev={prev} />}
        {step === 4 && <StepAvailability onNext={next} onPrev={prev} />}
        {step === 5 && (
          <StepExperience onNext={next} onPrev={prev} formData={formData} />
        )}
      </div>
    </div>
  );
}
