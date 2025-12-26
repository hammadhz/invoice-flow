"use client";

import Link from "next/link";
import { register } from "@/app/actions/auth";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
      <form
        action={register}
        className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl space-y-6"
      >
        <h1 className="text-3xl font-extrabold text-center text-gray-900 mb-2">
          Create Account
        </h1>
        <p className="text-center text-gray-700 mb-4">
          Start managing your invoices today
        </p>

        <div className="flex flex-col gap-4">
          <input
            name="name"
            placeholder="Name (optional)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
          />
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-indigo-600 transition">
          Create Account
        </button>

        <p className="text-sm text-center text-gray-700">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-indigo-700 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
