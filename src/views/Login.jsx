import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    if (!user.email || !user.password) {
      toast.error("Email and password are required");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/login`, user);
      if (response?.data?.success) {
        const token = response.data.token;
        const userObj = response.data.user || {};
        const userWithToken = { ...userObj, token };
        localStorage.setItem("loggedInUser", JSON.stringify(userWithToken));
        toast.success("Welcome back to VioletVerse!");
        navigate("/blogs");
      } else {
        toast.error(response?.data?.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error(err.response?.data?.message || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#050014] text-white">
      <div className="glass-sheen w-full max-w-lg rounded-[32px] p-10 space-y-6">
        <div>
          <p className="uppercase text-xs tracking-[0.6em] text-violet-200">Welcome back</p>
          <h1 className="text-4xl font-black mt-2">Sign in to VioletVerse</h1>
          <p className="text-sm text-violet-200 mt-2">
            Access your drafts, react to blogs, and keep the violet community buzzing.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-violet-200 block mb-2">Email</label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-3 focus:outline-none focus:border-violet-300"
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-violet-200 block mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-3 focus:outline-none focus:border-violet-300"
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          <button
            className="w-full accent-gradient text-white py-3 cursor-pointer rounded-full font-semibold hover:scale-[1.01] transition disabled:opacity-60"
            onClick={loginUser}
            type="button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <p className="text-center text-violet-200 text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-white font-semibold hover:underline">
              Join VioletVerse
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
