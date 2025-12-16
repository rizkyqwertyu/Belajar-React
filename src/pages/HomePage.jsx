import React from "react";
import { Navbar } from "../components/NavBar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex items-center justify-center p-10">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-2xl w-full text-center">
          <h2 className="text-3xl font-bold mb-4">Welcome to Home Page</h2>
          <p className="text-gray-600 text-lg">
            You have successfully logged in. This is the homepage with a clean
            and modern layout, including a responsive navbar.
          </p>
        </div>
      </div>
    </div>
  );
}
