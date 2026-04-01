import React, { useState, useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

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

    if (!form.name) return setError("Name required");
    if (!form.email.includes("@")) return setError("Invalid email");
    if (form.password.length < 6) return setError("Password too short");
    if (form.password !== form.confirm) return setError("Passwords not match");

    setError("");
    alert("Signup Successful 🎉");
    navigate("/login");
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
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full border p-2 mb-3 rounded" />
        <input name="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 mb-3 rounded" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 mb-3 rounded" />
        <input name="confirm" type="password" placeholder="Confirm Password" onChange={handleChange} className="w-full border p-2 mb-3 rounded" />

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <button className="w-full bg-primary text-white py-2 rounded hover:scale-105 transition">
          Sign Up
        </button>

        <p className="text-sm mt-3 text-center">
          Already have account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-primary cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;