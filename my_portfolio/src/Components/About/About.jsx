import React from "react";
import { FaUserGraduate, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="bg-gray-800 py-16 px-6 md:px-20 text-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* About Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center justify-center gap-2">
          <FaLaptopCode className="text-green-400" />
          About Me
        </h2>

        {/* About Description */}
        <p className="text-lg md:text-xl leading-relaxed mb-10">
          I’m <span className="font-semibold">Rutuja Athane</span>, a Computer Science student 
          deeply interested in <span className="text-green-300">Web Development</span>,
          <span className="text-green-300"> Java Programming</span>, 
          <span className="text-green-300"> Cloud Computing</span>, and 
          <span className="text-green-300"> Database Management</span>.  
          I love creating modern applications and continuously improving my 
          technical skills to solve real-world problems.
        </p>

        {/* Education Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 flex items-center justify-center gap-2">
            <FaUserGraduate className="text-green-400" /> Education
          </h3>
          <div className="space-y-4 text-lg">
            <div className="bg-gray-700 p-4 rounded-lg shadow-md">
              🎓 B.Tech in Computer Science & Engineering - Pursuing (2026)
            </div>
            <div className="bg-gray-700 p-4 rounded-lg shadow-md">
              🎓 Diploma in Computer Science & Engineering - 2023
              
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 flex items-center justify-center gap-2">
            <FaLaptopCode className="text-green-400" /> My Skills
          </h3>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-lg">
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Java</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">HTML</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">CSS</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">JavaScript</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">React js</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Node js</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Tailwind CSS</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Database Management</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Cloud Computing</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Git & GitHub</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Figma</li>
            <li className="bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition">Postman</li>



          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
