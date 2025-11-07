import React from "react";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6">Oops! Page not found.</p>
      <a
        href="/"
        className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-500 transition"
      >
        Go Home
      </a>
    </div>
  );
}

export default NotFound;
