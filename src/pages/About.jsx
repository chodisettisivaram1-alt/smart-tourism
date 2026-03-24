import tourismImg from "../assets/tourism.avif";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <div className="relative h-80">

        <img
          src={tourismImg}
          alt="tourism"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">

          <h1 className="text-5xl text-white font-bold">
            About Smart Tourism
          </h1>

        </div>

      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-10 py-12 grid md:grid-cols-2 gap-10">

        {/* Left Text */}
        <div>

          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Our Mission
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Smart Tourism System is a modern travel platform designed to help
            users explore beautiful destinations, book trips, and plan their
            travel easily. Our goal is to simplify tourism by providing a
            smart digital platform for travelers.
          </p>

          <p className="text-gray-700 mt-4">
            With our system, users can discover popular tourist places,
            check travel information, and make bookings with ease.
          </p>

        </div>

        {/* Right Image */}
        <div>

          <img
            src={tourismImg}
            alt="tourism"
            className="rounded-lg shadow-lg"
          />

        </div>

      </div>

      {/* Features Section */}
      <div className="bg-green-100 py-12">

        <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
          Why Choose Our Tourism System
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-10">

          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-xl font-bold text-green-700">
              Explore Destinations
            </h3>
            <p className="mt-2 text-gray-600">
              Discover amazing tourist places across the country.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-xl font-bold text-green-700">
              Easy Booking
            </h3>
            <p className="mt-2 text-gray-600">
              Book your trips quickly and conveniently.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-xl font-bold text-green-700">
              Smart Travel
            </h3>
            <p className="mt-2 text-gray-600">
              Plan your journey using our smart tourism technology.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;