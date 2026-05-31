import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { account } from "../lib/appwrite";
const Login = () => {

  const navigate = useNavigate();

  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await loginUser(
        formData.email,
        formData.password
      );

      const user = await account.get();

      setUser(user);

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_10%_10%,rgba(34,197,94,0.16),transparent_60%),radial-gradient(40%_40%_at_90%_0%,rgba(59,130,246,0.12),transparent_60%),radial-gradient(30%_30%_at_70%_90%,rgba(250,204,21,0.12),transparent_55%)]" />

      <div className="relative w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-medium shadow-sm">
          Admin Access
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Sign in to manage your posts and drafts.
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >
          <div>
            <label className="text-sm font-medium text-slate-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-black caret-black placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-green-500/40"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Your password"
              value={formData.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-black caret-black placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-green-500/40"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-green-600 py-3 font-semibold text-white shadow-[0_12px_30px_-18px_rgba(22,163,74,0.8)] transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;