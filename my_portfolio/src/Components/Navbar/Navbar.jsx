// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-gray-900 text-white py-8 shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-20">
        <h1 className="text-3xl font-bold text-green-300">Rutuja Athane</h1>
        <ul className="flex gap-10 text-xl font-medium">
          {["home", "about", "projects", "contact"].map((section) => (
            <li key={section} className="hover:text-green-300 cursor-pointer">
              <Link to={section} smooth duration={500} offset={-80}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
