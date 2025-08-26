// src/components/Contact.jsx
import React from "react";
import { Mail, Linkedin, Github } from "lucide-react";

const Contact = () => (
  <section id="contact" className="bg-gray-800 text-white py-20 px-6 md:px-20">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-green-300 mb-6">Get In Touch</h2>

      {/* Contact Form */}
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
        <form className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg bg-gray-700 text-white border border-white-100 focus:border-green-300 focus:outline-none"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg bg-gray-700 text-white border border-white-100 focus:border-green-300 focus:outline-none"
            required
          />
          <textarea
            placeholder="Your Message"
            className="p-3 rounded-lg bg-gray-700 text-white border border-white-100 focus:border-green-300 focus:outline-none h-32"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-green-300 text-black rounded-lg font-semibold hover:bg-green-400 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mt-8">
        <a
          href="rutujaathane29@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-300 transition"
        >
          <Mail size={28} />
        </a>
        <a
          href="https://www.linkedin.com/in/rutuja-athane-ba0b5a221/?originalSubdomain=in"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-300 transition"
        >
          <Linkedin size={28} />
        </a>
        <a
          href="https://github.com/rutu0220"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-300 transition"
        >
          <Github size={28} />
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
