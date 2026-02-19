"use client";

import Image from "next/image";
import bgimg from "@/public/loginimg.png";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { login } from "@/app/services/authapi";

interface LoginFormInputs {
  email: string;
  password: string;
}

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    setErrorMessage(null);
    setIsLoading(true);
    try {
      const res = await login({ email: data.email, password: data.password });
      if (res.success && res.data?.token) {
        localStorage.setItem("token", res.data.token);
        if (res.data.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
        router.push("/Dashboard");
        return;
      }
      setErrorMessage(res.message || "Login failed.");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      const msg = err.response?.data?.message;
      const fallback = err.response ? "Login failed. Please try again." : "Cannot reach server. Is the backend running on port 4000?";
      setErrorMessage(msg || fallback);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-200 flex">
      <div className="flex-1 flex items-center justify-center">
        <Image
          src={bgimg}
          alt="Login Illustration"
          className="w-5/6 max-w-md h-auto object-contain"
          priority
        />
      </div>

      <div className="w-[900px] flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 w-full"
        >
          <div className="w-full bg-white p-12 rounded-xl shadow-lg h-[870px] flex flex-col justify-start gap-8 text-black">
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-semibold mb-2">CollabHub</h1>
              <h2 className="text-xl mb-2">Welcome Back!</h2>
              <img src="/" alt="CollabHub" className="mb-4 w-26 h-auto" />
            </div>

            {errorMessage && (
              <div className="mx-auto w-[85%] max-w-[450px] p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {errorMessage}
              </div>
            )}

            <div className="mx-auto w-[85%] max-w-[450px] flex flex-col gap-5">
              <div>
                <label className="block text-base font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your college email"
                  className={`w-full border rounded-full p-3 text-base focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-500 focus:ring-red-400"
                      : "border-blue-500 focus:ring-blue-400"
                  }`}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className={`w-full border rounded-full p-3 text-base focus:outline-none focus:ring-2 ${
                      errors.password
                        ? "border-red-500 focus:ring-red-400"
                        : "border-green-500 focus:ring-blue-400"
                    }`}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mx-auto w-[85%] max-w-[450px] flex flex-col gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center justify-center bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-700 transition text-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Login"}
              </button>

              <p className="text-base mt-2 text-center text-gray-700">
                Don&apos;t have an account?{" "}
                <Link href="/signin" className="text-black font-semibold">
                  Sign Up
                </Link>
              </p>

              <div className="flex items-center my-5">
                <hr className="flex-grow border-gray-300" />
                <span className="mx-2 text-gray-500 text-base">OR</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              <button
                type="button"
                className="w-full border border-gray-300 flex items-center justify-center py-3 rounded-md hover:bg-gray-50 text-base"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
                  alt="Microsoft Logo"
                  className="w-6 h-6 mr-2"
                />
                <span>Log in with Google</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
