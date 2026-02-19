"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { verifyEmail } from "@/app/services/authapi";

export default function Verification({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (!token || typeof token !== "string") {
      setStatus("error");
      setMessage("Missing verification token. Please use the link from your email.");
      return;
    }

    let mounted = true;
    const run = async () => {
      try {
        const res = await verifyEmail(token);
        if (!mounted) return;
        if (res.success && res.data?.verified) {
          setStatus("success");
          setMessage(res.message || "Your email has been verified.");
        } else {
          setStatus("error");
          setMessage(res.message || "Verification failed.");
        }
      } catch (err: unknown) {
        if (!mounted) return;
        setStatus("error");
        const ax = err as { response?: { status?: number; data?: { message?: string } } };
        const msg = ax.response?.data?.message;
        if (ax.response?.status === 401) {
          setMessage(msg || "Verification link has expired. Please sign up again.");
        } else {
          setMessage(msg || "Verification link is invalid or has expired.");
        }
      }
    };
    run();
    return () => {
      mounted = false;
    };
  }, [token]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-10 max-w-md w-full text-center">
        {status === "loading" && (
          <>
            <div className="inline-block w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <h1 className="text-xl font-semibold text-gray-800">
              Verifying your email...
            </h1>
          </>
        )}
        {status === "success" && (
          <>
            <div className="text-5xl mb-4">✔</div>
            <h1 className="text-2xl font-semibold text-green-600 mb-2">
              Email Verified
            </h1>
            <p className="text-gray-600 mb-6">{message}</p>
            <Link
              href="/login"
              className="inline-block px-6 py-3 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition"
            >
              Go to Login
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <div className="text-5xl mb-4">✕</div>
            <h1 className="text-2xl font-semibold text-red-600 mb-2">
              Verification Failed
            </h1>
            <p className="text-gray-600 mb-6">{message}</p>
            <Link
              href="/signin"
              className="inline-block px-6 py-3 bg-gray-800 text-white font-medium rounded-xl hover:bg-gray-700 transition"
            >
              Sign up again
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
