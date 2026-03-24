import React, { useRef } from "react";
import { Link } from "react-router-dom";

function Home() {
  const destinationsRef = useRef(null);

  const handleExploreClick = () => {
    destinationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const destinations = [
    {
      id: 1,
      name: "Goa",
      fromCity: "Hyderabad",
      price: "₹8,500",
      duration: "3 Days / 2 Nights",
      hotelType: "4 Star",
      transportType: "Train",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      description:
        "Enjoy beautiful beaches, nightlife, and unforgettable sea views.",
    },
    {
      id: 2,
      name: "Araku Valley",
      fromCity: "Vizag",
      price: "₹4,500",
      duration: "2 Days / 1 Night",
      hotelType: "3 Star",
      transportType: "Bus",
      image:
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80",
      description:
        "Experience hills, coffee plantations, waterfalls, and cool climate.",
    },
    {
      id: 3,
      name: "Tirupati",
      fromCity: "Chennai",
      price: "₹3,000",
      duration: "1 Day",
      hotelType: "Standard",
      transportType: "Bus",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80",
      description:
        "Visit one of the most famous spiritual destinations in India.",
    },
    {
      id: 4,
      name: "Kerala",
      fromCity: "Bangalore",
      price: "₹12,000",
      duration: "4 Days / 3 Nights",
      hotelType: "5 Star",
      transportType: "Flight",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      description:
        "Discover backwaters, greenery, houseboats, and scenic beauty.",
    },
  ];

  return (
    <div className="w-full">
      <div
        className="relative h-[90vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-light mb-6">
            Smart Tourism System
          </h1>

          <p className="text-xl md:text-2xl leading-relaxed mb-10">
            Discover breathtaking destinations, explore hidden gems, and plan
            unforgettable journeys with our tourism platform.
          </p>

          <button
            onClick={handleExploreClick}
            className="bg-green-600 hover:bg-green-700 transition text-white text-xl px-10 py-4 rounded-lg shadow-lg"
          >
            Explore Destinations
          </button>
        </div>
      </div>

      <section ref={destinationsRef} className="bg-green-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-700 mb-4">
              Featured Destinations
            </h2>
            <p className="text-gray-600 text-lg">
              Explore our most popular travel destinations and choose your next journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((place) => (
              <div
                key={place.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-2xl font-bold text-green-700 mb-2">
                    {place.name}
                  </h3>

                  <p className="text-gray-600 mb-3">{place.description}</p>

                  <p className="text-sm text-gray-500 mb-1">
                    Duration: {place.duration}
                  </p>

                  <p className="text-sm text-gray-500 mb-1">
                    From: {place.fromCity}
                  </p>

                  <p className="text-sm text-gray-500 mb-1">
                    Hotel: {place.hotelType}
                  </p>

                  <p className="text-sm text-gray-500 mb-4">
                    Starting Price: {place.price}
                  </p>

                  <Link
                    to="/booking"
                    state={{
                      destination: place.name,
                      departureCity: place.fromCity,
                      hotelType: place.hotelType,
                      transportType: place.transportType,
                    }}
                    className="inline-block w-full text-center bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;