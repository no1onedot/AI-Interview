import React, { useState } from "react";
import api from "../utils/api";
import { useThemeContext } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { login } = useAuth();
  const { theme } = useThemeContext();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (isLogin) {
        response = await api.post("/users/login", {
          email,
          password,
        });
      } else {
        response = await api.post("/users/register", {
          name,
          email,
          password,
        });
      }

      login(response.data);
      toast.success(response.data.message);

      navigate("/");
    } catch (error) {
      
        toast.error(
          "Authentication failed:",
          error.response?.data || error.message
        )
      
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6
      bg-[#F8F0FF] text-black
      dark:bg-[#0B0618] dark:text-white
      relative overflow-hidden"
    >
      <div className="absolute h-96 w-96 bg-purple-700/20 blur-3xl rounded-full" />

      <div
        className="relative w-full max-w-md p-8 rounded-3xl
        border border-purple-500/20
        bg-white/80 dark:bg-white/5
        backdrop-blur-md"
      >
        <h1 className="text-4xl font-bold text-center">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="text-center text-slate-600 dark:text-slate-400 mt-2">
          {isLogin
            ? "Sign in to continue your interview journey."
            : "Start preparing smarter with InterviewEdge."}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl
              bg-white dark:bg-slate-900
              text-black dark:text-white
              border border-slate-300 dark:border-slate-700
              focus:border-purple-500 outline-none"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
            bg-white dark:bg-slate-900
            text-black dark:text-white
            border border-slate-300 dark:border-slate-700
            focus:border-purple-500 outline-none"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
            bg-white dark:bg-slate-900
            text-black dark:text-white
            border border-slate-300 dark:border-slate-700
            focus:border-purple-500 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl
            bg-purple-600 hover:bg-purple-700
            text-white font-medium transition"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-slate-600 dark:text-slate-400 mt-6">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-purple-500 hover:text-purple-600"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;