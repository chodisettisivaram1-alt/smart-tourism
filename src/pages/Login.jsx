import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Admin login
        if (data.role === "admin" && data.admin) {
          localStorage.setItem("admin", JSON.stringify(data.admin));
          localStorage.removeItem("user");
          alert("Admin login successful");
          window.location.href = "/admin";
          return;
        }

        // User login
        if (data.role === "user" && data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.removeItem("admin");
          alert("Login successful");
          window.location.href = "/";
          return;
        }
      }

      alert(data.message || "Login failed");
    } catch (error) {
      console.log("Login error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <form onSubmit={handleLogin} autoComplete="off">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            autoComplete="off"
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            autoComplete="new-password"
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Login
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm mb-2">
            Don't have an account?{" "}
            <span
              className="text-green-700 font-semibold cursor-pointer"
              onClick={() => (window.location.href = "/signup")}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;