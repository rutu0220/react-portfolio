// src/components/Home.jsx
import React from "react";
import myPhoto from "../../assets/rutuja.jpg";

const Home = () => (
  <section
    id="home"
    className="bg-gray-900 text-white min-h-[80vh] flex items-center justify-center pt-24 px-6 md:px-20"
  >
    <div className="max-w-6xl flex flex-col md:flex-row items-center gap-12">
      {/* Text */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold text-green-300">
          Hi, I'm Rutuja Athane
        </h1>
        <p className="text-lg md:text-xl leading-relaxed">
          I’m a passionate Web Developer with strong expertise in Java
          programming, Cloud Technologies, and Database Management. I enjoy
          building dynamic, user-friendly web applications and have hands-on
          experience with front-end and back-end development.
        </p>
        <div className="flex gap-6 justify-center md:justify-start">
          <a
            href="#contact"
            className="px-6 py-2 bg-green-300 text-black rounded-lg font-semibold hover:bg-green-400 transition"
          >
            Contact Me
          </a>
          <a
            href="/Rutuja_Athane_Resume.pdf"
            download
            className="px-6 py-2 border-2 border-green-300 text-green-300 rounded-lg font-semibold hover:bg-green-300 hover:text-black transition"
          >
            My Resume
          </a>
        </div>
      </div>

      {/* Photo */}
      <div className="flex-1 flex justify-center">
        <img
          src={myPhoto}
          alt="Rutuja Athane"
          className="w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-green-300 object-cover shadow-2xl"
        />
      </div>
    </div>
  </section>
);

export default Home;
