import React, { useState } from "react";

function Signup() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          firstname,
          lastname,
          email,
          mobile,
          password
        })
      });

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        setFirstname("");
        setLastname("");
        setEmail("");
        setMobile("");
        setPassword("");
        setConfirmPassword("");

        window.location.href = "/login";
      }
    } catch (error) {
      console.log("Signup error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            type="text"
            name="firstname"
            placeholder="First Name"
            value={firstname}
            autoComplete="off"
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setFirstname(e.target.value)}
            required
          />

          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            value={lastname}
            autoComplete="off"
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setLastname(e.target.value)}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            autoComplete="off"
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={mobile}
            autoComplete="off"
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setMobile(e.target.value)}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            autoComplete="new-password"
            className="w-full mb-3 p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={confirmPassword}
            autoComplete="new-password"
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <span
            className="text-green-700 font-semibold cursor-pointer"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;