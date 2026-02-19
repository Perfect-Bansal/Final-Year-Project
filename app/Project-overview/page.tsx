"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectOverviewPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/Dashboard");
  }, [router]);
  return (
    <div className="flex bg-gray-50 min-h-screen items-center justify-center">
      <p className="text-gray-600">Redirecting to Dashboard…</p>
    </div>
  );
}
