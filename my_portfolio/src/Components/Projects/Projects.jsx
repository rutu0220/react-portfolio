// src/components/Projects.jsx
import React from "react";
import digipanchayat from "../../assets/digipanchayat.jpg";
import portfolio from "../../assets/portfolioo.jpg";
import dairymate from "../../assets/dairymate.jpg";
import buspass from "../../assets/buspass.jpg";

const projectList = [
  { 
    title: "Smart AI-Powered Rural Governance System (DigiPanchayat)", 
    desc: "An AI-driven governance platform built with the MERN stack to help rural areas with transparent decision-making, grievance redressal, and efficient resource management.", 
    img: digipanchayat 
  },
  { 
    title: "Portfolio Website", 
    desc: "Personal portfolio website built with React and Tailwind CSS to showcase my projects, skills, and achievements.", 
    img: portfolio 
  },
  { 
    title: "DAIRY MATE", 
    desc: "A milk billing & management system developed using JavaScript, Node.js, and MySQL for automating dairy operations like customer records, milk entry, and billing.", 
    img: dairymate 
  },
  { 
    title: "Bus Pass Booking System", 
    desc: "Designed a responsive web page for bus pass booking using HTML, CSS, and JavaScript to simplify the application process for daily commuters.", 
    img: buspass 
  },
];

const Projects = () => (
  <section id="projects" className="bg-gray-900 text-white py-20 px-6 md:px-20">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-green-300 mb-10 text-center">Projects</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {projectList.map((p) => (
          <div 
            key={p.title} 
            className="bg-gray-800 p-6 rounded-lg hover:scale-105 transition shadow-lg"
          >
            <img 
              src={p.img} 
              alt={p.title} 
              className="rounded-lg mb-4 w-full h-40 object-cover" 
            />
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-300 text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
