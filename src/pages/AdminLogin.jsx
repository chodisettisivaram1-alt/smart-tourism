import React, { useState } from "react";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.admin) {
        localStorage.setItem("admin", JSON.stringify(data.admin));
        alert("Admin login successful");
        window.location.href = "/admin-dashboard";
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Admin login error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-green-700">
          Admin Login
        </h2>

        <form onSubmit={handleAdminLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Login as Admin
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Default Admin: admin@gmail.com / admin123
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;