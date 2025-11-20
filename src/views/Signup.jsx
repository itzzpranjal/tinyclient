import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

function Signup() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const signupUser = async () => {
    if (!user.name.trim() || !user.email.trim() || !user.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/signup`, user);
      if (response?.data?.success) {
        toast.success("Account created! Please login.");
        navigate("/login");
      } else {
        toast.error(response?.data?.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error(error.response?.data?.message || "Signup error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#050014] text-white">
      <div className="glass-sheen w-full max-w-xl rounded-[32px] p-10 space-y-6">
        <div>
          <p className="uppercase text-xs tracking-[0.6em] text-violet-200">New identity</p>
          <h1 className="text-4xl font-black mt-2">Join VioletVerse</h1>
          <p className="text-sm text-violet-200 mt-2">
            Unlock the violet studio. Publish instantly, collect likes, and host graceful conversations.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-violet-200 block mb-2">Name</label>
            <input
              type="text"
              placeholder="Aurora Writer"
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-3 focus:outline-none focus:border-violet-300"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-violet-200 block mb-2">Email</label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-3 focus:outline-none focus:border-violet-300"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-violet-200 block mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-3 focus:outline-none focus:border-violet-300"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          <button
            className="w-full accent-gradient text-white py-3 cursor-pointer rounded-full font-semibold hover:scale-[1.01] transition disabled:opacity-60"
            type="button"
            onClick={signupUser}
            disabled={loading}
          >
            {loading ? "Creating profile..." : "Create account"}
          </button>

          <p className="mt-4 text-center text-violet-200 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-white font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
