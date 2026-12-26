"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black-100">
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          setError("");
          setLoading(true);

          try {
            const response = await fetch("/api/users", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                name,
                email,
                password,
              }),
            });

            const data = await response.json();

            if (!response.ok) {
              setError(
                data.message ||
                data.errors?.[0]?.message ||
                "Registration failed"
              );
              return;
            }

            router.push("/login");
          } catch (error) {
            setError("Something went wrong. Please try again.");
          } finally {
            setLoading(false);
          }
        }}
        className="w-full max-w-md bg-black p-8 rounded-xl shadow-md"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h1>

        {/* Name */}
        <div className="mb-4">
          <label className="block mb-2">
            Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-2">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            minLength={6}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-4">
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-center text-sm mt-5">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="text-blue-600 hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
