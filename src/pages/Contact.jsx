import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setFormData({
          fullname: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        alert(data.message || "Failed to send message");
      }
    } catch (error) {
      console.log("Contact submit error:", error);
      alert("Server error while sending message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-green-700 mb-3">Contact Us</h1>
          <p className="text-gray-600 text-lg">
            We are here to help you with bookings, travel plans, and package details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white shadow-md rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Phone</h2>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Email</h2>
            <p className="text-gray-600">support@sivaramtourism.com</p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Address</h2>
            <p className="text-gray-600">Vijayawada, Andhra Pradesh, India</p>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-8 mb-10">
          <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="fullname"
              placeholder="Full Name"
              value={formData.fullname}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className="md:col-span-2 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 bg-green-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition disabled:bg-green-300"
            >
              {loading ? "Sending..." : "Submit Message"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-3">Office Hours</h2>
            <p className="text-gray-600 mb-2">Monday - Saturday</p>
            <p className="text-gray-600">9:00 AM - 6:00 PM</p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-3">Follow Us</h2>
            <p className="text-gray-600 mb-2">Instagram: @sivaramtourism</p>
            <p className="text-gray-600 mb-2">Facebook: Sivaram Tourism System</p>
            <p className="text-gray-600">WhatsApp: +91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;