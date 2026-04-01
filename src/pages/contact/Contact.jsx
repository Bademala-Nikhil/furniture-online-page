import React, { useState, useEffect } from 'react';
import contactBgImg from "../../assets/contact-background.jpg";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Materials from '../home/Materials';
import Testimonials from '../home/Testimonials';

const Contact = () => {
  const [animate, setAnimate] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 📩");
  };

  return (
    <section>

      {/* 🔥 BANNER */}
      <div
        className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${contactBgImg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <h1
          className={`relative text-white text-3xl sm:text-4xl md:text-5xl font-bold transition-all duration-700
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Contact Us 📞
        </h1>
      </div>

      {/* 🔥 CONTACT SECTION */}
      <div className="section-container px-4 my-16 grid md:grid-cols-2 gap-10">

        {/* LEFT - DETAILS */}
        <div
          className={`space-y-6 transition-all duration-700
          ${animate ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <h2 className="text-2xl font-bold">Get in Touch</h2>
          <p className="text-gray-500">
            We’d love to hear from you! Whether you have a question about products,
            pricing, or anything else, our team is ready to answer all your questions.
          </p>

          {/* DETAILS */}
          <div className="space-y-4">

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-primary text-xl" />
              <p>123 Furniture Street, Hyderabad, India</p>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-primary text-xl" />
              <p>+91 98765 43210</p>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-primary text-xl" />
              <p>support@furniture.com</p>
            </div>

          </div>
        </div>

        {/* RIGHT - FORM */}
        <form
          onSubmit={handleSubmit}
          className={`bg-white p-6 rounded-xl shadow space-y-4 transition-all duration-700
          ${animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          <h2 className="text-xl font-semibold">Send Message</h2>

          <input
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-primary"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-primary"
            required
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-primary"
            required
          ></textarea>

          <button
            className="w-full bg-primary text-white py-2 rounded hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>

      </div>

      {/* EXTRA SECTIONS */}
      <Materials />
      <Testimonials />

    </section>
  );
};

export default Contact;