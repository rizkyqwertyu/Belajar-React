import React from "react";
import { useNavigate } from "react-router-dom";

export function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white shadow-md p-4 flex justify-between items-center">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        MyApp
      </h1>

      <ul className="flex gap-6 font-medium">
        <li
          className="hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          Home
        </li>

        <li
          className="hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/about")}
        >
          About
        </li>

        <li
          className="hover:text-blue-600 cursor-pointer"
          onClick={() => navigate("/contact")}
        >
          Contact
        </li>

        <li
          className="bg-blue-600 text-white px-4 py-2 rounded-xl cursor-pointer hover:bg-blue-700"
          onClick={() => navigate("/login")}
        >
          Login
        </li>
      </ul>
    </nav>
  );
}
