"use client";

import Image from "next/image";
import bgimg from "@/public/loginimg.png";
import React, { useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { register as registerApi } from "@/app/services/authapi";

interface SignupInputs {
  Fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupInputs>();

  const onSubmit: SubmitHandler<SignupInputs> = async (data) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsLoading(true);
    try {
      const res = await registerApi({
        Fullname: data.Fullname,
        email: data.email,
        password: data.password,
      });
      if (res.success) {
        setSuccessMessage(
          res.message || "Account created. Please check your email to verify."
        );
      } else {
        setErrorMessage(res.message || "Signup failed.");
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      const msg = err.response?.data?.message;
      const fallback = err.response ? "Signup failed. Please try again." : "Cannot reach server. Is the backend running on port 4000?";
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

      <div className="w-[900px] flex items-center justify-center px-4 text-black">
        <form
          className="flex flex-col gap-6 w-full"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="w-full bg-white p-12 rounded-xl shadow-lg h-[950px] flex flex-col justify-start gap-8">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl font-semibold mb-2">CollabHub</h2>
            </div>

            {successMessage && (
              <div className="mx-auto w-[85%] max-w-[450px] p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className="mx-auto w-[85%] max-w-[450px] p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {errorMessage}
              </div>
            )}

            <div className="mx-auto w-[85%] max-w-[450px] flex flex-col gap-5">
              <div>
                <label className="block text-base font-medium mb-2">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className="w-full border border-blue-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                  {...register("Fullname", {
                    required: "Username is required",
                    minLength: { value: 3, message: "At least 3 characters" },
                  })}
                />
                {errors.Fullname && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.Fullname.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your college email"
                  className="w-full border border-blue-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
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
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full border border-blue-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-base font-medium mb-2">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  className="w-full border border-blue-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  })}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword.message}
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
                {isLoading ? "Creating account..." : "Sign Up"}
              </button>

              <p className="text-base mt-2 text-center text-gray-700">
                Already have an account?{" "}
                <Link href="/login" className="text-black font-semibold">
                  Login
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
                <span>Log in with Microsoft</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
