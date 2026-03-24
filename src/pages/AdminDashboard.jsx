import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(true);

  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const [showUsersList, setShowUsersList] = useState(false);
  const [showBookingsList, setShowBookingsList] = useState(true);
  const [showMessagesList, setShowMessagesList] = useState(true);

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (!admin) {
      alert("Please login as admin first");
      window.location.href = "/login";
      return;
    }

    fetchUsers();
    fetchBookings();
    fetchContactMessages();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log("Fetch users error:", error);
      alert("Failed to fetch users");
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:5000/bookings");
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.log("Fetch bookings error:", error);
      alert("Failed to fetch bookings");
    } finally {
      setLoadingBookings(false);
    }
  };

  const fetchContactMessages = async () => {
    try {
      const response = await fetch("http://localhost:5000/contact-messages");
      const data = await response.json();
      setContactMessages(data);
    } catch (error) {
      console.log("Fetch contact messages error:", error);
      alert("Failed to fetch contact messages");
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        if (selectedUser && selectedUser.id === id) {
          setSelectedUser(null);
        }
        fetchUsers();
      } else {
        alert(data.message || "Failed to delete user");
      }
    } catch (error) {
      console.log("Delete user error:", error);
      alert("Server error while deleting user");
    }
  };

  const handleDeleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/bookings/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(null);
        }
        fetchBookings();
      } else {
        alert(data.message || "Failed to delete booking");
      }
    } catch (error) {
      console.log("Delete booking error:", error);
      alert("Server error while deleting booking");
    }
  };

  const handleDeleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/contact-messages/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        if (selectedMessage && selectedMessage.id === id) {
          setSelectedMessage(null);
        }
        fetchContactMessages();
      } else {
        alert(data.message || "Failed to delete message");
      }
    } catch (error) {
      console.log("Delete message error:", error);
      alert("Server error while deleting message");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    alert("Admin logged out");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl p-6 mb-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4 border border-green-100">
          <div>
            <h1 className="text-4xl font-bold text-green-700">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">
              Manage registered users, bookings, and contact messages
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition duration-300 shadow-md"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white shadow-xl rounded-2xl p-6 border-l-8 border-green-500 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-600">
                Total Registered Users
              </h2>
              <p className="text-4xl font-bold text-green-700 mt-3">
                {users.length}
              </p>
            </div>

            <button
              onClick={() => setShowUsersList(!showUsersList)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              {showUsersList ? "Hide" : "View"}
            </button>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 border-l-8 border-blue-500 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-600">
                Total Bookings
              </h2>
              <p className="text-4xl font-bold text-blue-700 mt-3">
                {bookings.length}
              </p>
            </div>

            <button
              onClick={() => setShowBookingsList(!showBookingsList)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              {showBookingsList ? "Hide" : "View"}
            </button>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 border-l-8 border-purple-500 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-600">
                Contact Messages
              </h2>
              <p className="text-4xl font-bold text-purple-700 mt-3">
                {contactMessages.length}
              </p>
            </div>

            <button
              onClick={() => setShowMessagesList(!showMessagesList)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              {showMessagesList ? "Hide" : "View"}
            </button>
          </div>
        </div>

        {showUsersList && (
          <div className="bg-white shadow-xl rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-green-700 mb-5">
              Registered Users
            </h2>

            {loadingUsers ? (
              <p className="text-gray-600">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="text-gray-600">No users found</p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-green-100 text-gray-700">
                      <th className="border p-3">ID</th>
                      <th className="border p-3">First Name</th>
                      <th className="border p-3">Last Name</th>
                      <th className="border p-3">Email</th>
                      <th className="border p-3">Mobile</th>
                      <th className="border p-3">View</th>
                      <th className="border p-3">Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr
                        key={user.id}
                        className="text-center hover:bg-green-50 transition duration-200"
                      >
                        <td className="border p-3">{user.id}</td>
                        <td className="border p-3">{user.firstname}</td>
                        <td className="border p-3">{user.lastname}</td>
                        <td className="border p-3">{user.email}</td>
                        <td className="border p-3">{user.mobile}</td>
                        <td className="border p-3">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                          >
                            View
                          </button>
                        </td>
                        <td className="border p-3">
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {showBookingsList && (
          <div className="bg-white shadow-xl rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold mb-5 text-blue-700">
              Booking Details
            </h2>

            {loadingBookings ? (
              <p className="text-gray-600">Loading bookings...</p>
            ) : bookings.length === 0 ? (
              <p className="text-gray-600">No bookings found</p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-blue-100 text-gray-700">
                      <th className="border p-3">ID</th>
                      <th className="border p-3">Name</th>
                      <th className="border p-3">Email</th>
                      <th className="border p-3">Mobile</th>
                      <th className="border p-3">Destination</th>
                      <th className="border p-3">Travel Date</th>
                      <th className="border p-3">View</th>
                      <th className="border p-3">Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr
                        key={booking.id}
                        className="text-center hover:bg-blue-50 transition duration-200"
                      >
                        <td className="border p-3">{booking.id}</td>
                        <td className="border p-3">
                          {booking.firstname} {booking.lastname}
                        </td>
                        <td className="border p-3">{booking.email}</td>
                        <td className="border p-3">{booking.mobile}</td>
                        <td className="border p-3">{booking.destination}</td>
                        <td className="border p-3">{booking.travelDate}</td>
                        <td className="border p-3">
                          <button
                            onClick={() => setSelectedBooking(booking)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                          >
                            View
                          </button>
                        </td>
                        <td className="border p-3">
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {showMessagesList && (
          <div className="bg-white shadow-xl rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-5 text-purple-700">
              Contact Messages
            </h2>

            {loadingMessages ? (
              <p className="text-gray-600">Loading messages...</p>
            ) : contactMessages.length === 0 ? (
              <p className="text-gray-600">No contact messages found</p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-purple-100 text-gray-700">
                      <th className="border p-3">ID</th>
                      <th className="border p-3">Name</th>
                      <th className="border p-3">Email</th>
                      <th className="border p-3">Phone</th>
                      <th className="border p-3">Subject</th>
                      <th className="border p-3">View</th>
                      <th className="border p-3">Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contactMessages.map((msg) => (
                      <tr
                        key={msg.id}
                        className="text-center hover:bg-purple-50 transition duration-200"
                      >
                        <td className="border p-3">{msg.id}</td>
                        <td className="border p-3">{msg.fullname}</td>
                        <td className="border p-3">{msg.email}</td>
                        <td className="border p-3">{msg.phone}</td>
                        <td className="border p-3">{msg.subject}</td>
                        <td className="border p-3">
                          <button
                            onClick={() => setSelectedMessage(msg)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                          >
                            View
                          </button>
                        </td>
                        <td className="border p-3">
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
              <button
                onClick={() => setSelectedUser(null)}
                className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-2xl"
              >
                ×
              </button>

              <h2 className="text-2xl font-bold text-green-700 mb-5">
                User Details
              </h2>

              <div className="space-y-3 text-gray-700">
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="font-semibold">User ID:</span> {selectedUser.id}
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="font-semibold">First Name:</span> {selectedUser.firstname}
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="font-semibold">Last Name:</span> {selectedUser.lastname}
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="font-semibold">Email:</span> {selectedUser.email}
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="font-semibold">Mobile:</span> {selectedUser.mobile}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="bg-gray-200 text-gray-800 py-2 rounded-xl hover:bg-gray-300 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDeleteUser(selectedUser.id)}
                  className="bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Delete User
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedBooking && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative">
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-2xl"
              >
                ×
              </button>

              <h2 className="text-2xl font-bold text-blue-700 mb-5">
                Booking Details
              </h2>

              <div className="space-y-3 text-gray-700">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Booking ID:</span> {selectedBooking.id}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">First Name:</span> {selectedBooking.firstname}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Last Name:</span> {selectedBooking.lastname}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Email:</span> {selectedBooking.email}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Mobile:</span> {selectedBooking.mobile}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Destination:</span> {selectedBooking.destination}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Departure City:</span> {selectedBooking.departureCity}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Travel Date:</span> {selectedBooking.travelDate}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Return Date:</span> {selectedBooking.returnDate}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Travelers:</span> {selectedBooking.travelers}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Hotel Type:</span> {selectedBooking.hotelType}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Room Type:</span> {selectedBooking.roomType}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Transport Type:</span> {selectedBooking.transportType}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold">Special Requests:</span> {selectedBooking.specialRequests || "No special requests"}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="bg-gray-200 text-gray-800 py-2 rounded-xl hover:bg-gray-300 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDeleteBooking(selectedBooking.id)}
                  className="bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Delete Booking
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedMessage && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative">
              <button
                onClick={() => setSelectedMessage(null)}
                className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-2xl"
              >
                ×
              </button>

              <h2 className="text-2xl font-bold text-purple-700 mb-5">
                Contact Message Details
              </h2>

              <div className="space-y-3 text-gray-700">
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Message ID:</span> {selectedMessage.id}
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Full Name:</span> {selectedMessage.fullname}
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Email:</span> {selectedMessage.email}
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Phone:</span> {selectedMessage.phone}
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Subject:</span> {selectedMessage.subject}
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="font-semibold">Message:</span> {selectedMessage.message}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="bg-gray-200 text-gray-800 py-2 rounded-xl hover:bg-gray-300 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDeleteMessage(selectedMessage.id)}
                  className="bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Delete Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;