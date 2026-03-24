import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Booking() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    mobile: "",
    destination: "",
    departureCity: "",
    travelDate: "",
    returnDate: "",
    travelers: "",
    hotelType: "",
    roomType: "",
    transportType: "",
    specialRequests: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state) {
      setFormData((prev) => ({
        ...prev,
        destination: location.state.destination || "",
        departureCity: location.state.departureCity || "",
        hotelType: location.state.hotelType || "",
        transportType: location.state.transportType || "",
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!formData.firstname || !formData.lastname || !formData.email || !formData.mobile) {
      alert("Please fill all personal details");
      return;
    }

    if (!formData.destination || !formData.departureCity) {
      alert("Please fill destination and departure city");
      return;
    }

    if (!formData.travelDate || !formData.returnDate) {
      alert("Please select travel and return date");
      return;
    }

    if (new Date(formData.returnDate) < new Date(formData.travelDate)) {
      alert("Return date should be after travel date");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Booking successful");

        setFormData({
          firstname: "",
          lastname: "",
          email: "",
          mobile: "",
          destination: location.state?.destination || "",
          departureCity: location.state?.departureCity || "",
          travelDate: "",
          returnDate: "",
          travelers: "",
          hotelType: location.state?.hotelType || "",
          roomType: "",
          transportType: location.state?.transportType || "",
          specialRequests: "",
        });
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (error) {
      console.log("Booking error:", error);
      alert("Server error while booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden">
        <div className="bg-green-600 text-white p-6">
          <h1 className="text-3xl font-bold text-center">Tourist Booking System</h1>
          <p className="text-center mt-2 text-green-100">
            Book your trip easily with comfort and convenience
          </p>
        </div>

        <form onSubmit={handleBooking} className="p-8">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Personal Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <input
              type="text"
              name="firstname"
              placeholder="First Name"
              value={formData.firstname}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="text"
              name="lastname"
              placeholder="Last Name"
              value={formData.lastname}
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
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Travel Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <input
              type="text"
              name="departureCity"
              placeholder="Departure City"
              value={formData.departureCity}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="text"
              name="destination"
              placeholder="Destination"
              value={formData.destination}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="date"
              name="travelDate"
              value={formData.travelDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <input
              type="number"
              name="travelers"
              placeholder="Number of Travelers"
              value={formData.travelers}
              onChange={handleChange}
              min="1"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />

            <select
              name="transportType"
              value={formData.transportType}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="">Select Transport Type</option>
              <option value="Bus">Bus</option>
              <option value="Train">Train</option>
              <option value="Flight">Flight</option>
              <option value="Car">Car</option>
            </select>

            <select
              name="hotelType"
              value={formData.hotelType}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="">Select Hotel Type</option>
              <option value="Standard">Standard</option>
              <option value="3 Star">3 Star</option>
              <option value="4 Star">4 Star</option>
              <option value="5 Star">5 Star</option>
            </select>

            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            >
              <option value="">Select Room Type</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Suite">Suite</option>
            </select>
          </div>

          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Additional Information
          </h2>

          <div className="mb-8">
            <textarea
              name="specialRequests"
              placeholder="Special Requests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows="5"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition disabled:bg-green-300"
          >
            {loading ? "Booking..." : "Book Now"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;