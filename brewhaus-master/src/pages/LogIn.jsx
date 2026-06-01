import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LogIn = () => {
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "edonisaqerimi1@gmail.com" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      navigate("/orders");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf5ec] text-[#4b2a1a]">
      <div className="w-full max-w-md px-6">
        <a href="/" className="text-sm tracking-widest text-[#4b2a1a] mb-6 inline-block">
          ← BACK TO SITE
        </a>

        <h1 className="text-4xl font-serif font-bold mb-2">Staff access</h1>
        <p className="text-sm mb-8 text-[#4b2a1a]/80">
          Sign in to view and manage incoming orders.
        </p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-xs font-medium mb-1">
              EMAIL
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#e8d9c5] bg-[#fdf5ec] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4b2a1a]/40"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium mb-1">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#e8d9c5] bg-[#fdf5ec] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4b2a1a]/40"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4b2a1a] text-white font-semibold py-3 rounded-full hover:bg-[#3a1f14] transition"
          >
            Log In
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-[#4b2a1a]/80">
          Don't have an account? <a href="/createaccount" className="underline">Create one</a>
        </p>
      </div>
    </div>
  );
};

export default LogIn;

