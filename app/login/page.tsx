"use client";
import Image from "next/image";
import bgimg from "@/public/loginimg.png";
import React, { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-200 flex">
      {/* LEFT SIDE */}
      <div className="flex-1 flex items-center justify-center">
        <Image
          src={bgimg}
          alt="Login Illustration"
          className="w-5/6 max-w-md h-auto object-contain"
          priority
           />
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[900px] flex items-center justify-center px-4">
        <form className="flex flex-col gap-6 w-full">
          <div className="w-full bg-white p-12 rounded-xl shadow-lg h-[870px] flex flex-col justify-start gap-8 text-black">
            <div className="flex flex-col items-center">
              
              <h1 className="text-3xl font-semibold mb-2"> CollabHub</h1>
              <h2 className="text-xl  mb-2">Welcome Back!</h2>
              
              <img
                src="/"
                alt="CollabHub"
                className="mb-4 w-26 h-auto"
              />
              
            </div>

            {/* Input Fields */}
            <div className="mx-auto w-[85%] max-w-[450px] flex flex-col gap-5">
              {/* Email */}
              <div>
                <label className="block text-base font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your college email"
                  className="w-full border border-blue-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-base font-medium mb-2">
                  Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full border border-green-500 rounded-full p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="mx-auto w-[85%] max-w-[450px] flex flex-col gap-4">
              <button
                type="button"
                className="flex items-center justify-center bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-700 transition text-lg"
              >Login
              </button>

              <p className="text-base mt-2 text-center text-gray-700">
                Don&apos;t have an account?{" "}
                <Link href="/signin" className="text-black font-semibold">
                  Sign Up
                </Link>
              </p>

              {/* Divider */}
              <div className="flex items-center my-5">
                <hr className="flex-grow border-gray-300" />
                <span className="mx-2 text-gray-500 text-base">OR</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              {/* Microsoft */}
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
