
import React from "react";
import { useNavigate } from "react-router-dom";

const NotAuthorized = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf5ec] text-[#4b2a1a]">
      <h1 className="text-4xl font-serif font-bold mb-4">Not authorized</h1>
      <p className="text-center text-[#4b2a1a]/80 mb-8 max-w-md leading-relaxed">
        Your account doesn't have admin access. Ask the owner to grant you the admin role.
      </p>

      <button
        onClick={handleSignOut}
        className="bg-[#4b2a1a] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#3a1f14] transition"
      >
        Sign out
      </button>

      <a
        href="/"
        className="mt-6 text-sm text-[#4b2a1a]/80 underline decoration-transparent hover:decoration-[#4b2a1a] transition"
      >
        ← Back to site
      </a>
    </div>
  );
};

export default NotAuthorized;
