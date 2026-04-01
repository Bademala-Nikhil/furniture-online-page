import React, { useState, useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.includes("@")) {
      setError("Invalid email");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be 6+ characters");
      return;
    }

    setError("");
    alert("Login Successful ✅");
    navigate("/");
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 
    ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100"}`}>

      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-md p-6 rounded-xl shadow transition-all duration-700
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        ${isDarkMode ? "bg-black" : "bg-white"}`}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        />

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <button className="w-full bg-primary text-white py-2 rounded hover:scale-105 transition">
          Login
        </button>

        <p className="text-sm mt-3 text-center">
          Don’t have account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-primary cursor-pointer"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;