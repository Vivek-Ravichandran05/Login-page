import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../Services/api";

function Auth() {
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();
  const isLogin = mode === "login";

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!isLogin) {
        if (password !== confirmPassword) {
          alert("Passwords do not match.");
          return;
        }

        await api.post("/auth/signup", {
        name,
        email,
        password,
        });

        alert("Signup Successful");
        setMode("login");
      } else {
        const response = await api.post("/auth/login", {
        email,
        password,
        });

        // ✅ Store correct token
        localStorage.setItem("token", response.data.token);

        navigate("/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
      console.log(err);
    }
  };


  return (
  <div className="flex min-h-screen">
    
    {/* Left panel */}
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 items-center justify-center p-12 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          {isLogin ? "Welcome Back" : "Join Us Today"}
        </h1>
        <p className="mt-4 text-white/70">
          {isLogin
            ? "Login to access your dashboard."
            : "Create an account to get started."}
        </p>
      </div>
    </div>

    {/* Right panel */}
    <div className="flex w-full items-center justify-center p-6 lg:w-1/2 bg-slate-900 text-white">
      <div className="w-full max-w-md">
        <div className="bg-slate-800 p-8 rounded-2xl shadow-xl">

          {/* Toggle */}
          <div className="mb-8 flex rounded-xl bg-slate-700 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-all ${
                isLogin ? "bg-amber-500 text-white" : "text-gray-300"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition-all ${
                !isLogin ? "bg-amber-500 text-white" : "text-gray-300"
              }`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="mb-6 text-2xl font-bold text-center">
            {isLogin ? "Login" : "Create Account"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full py-3 px-4 bg-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full py-3 px-4 bg-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full py-3 px-4 bg-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            {!isLogin && (
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full py-3 px-4 bg-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            )}

            <button
              type="submit"
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 rounded-xl font-semibold transition"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>

          </form>
        </div>
      </div>
    </div>
  </div>
);
}

export default Auth;