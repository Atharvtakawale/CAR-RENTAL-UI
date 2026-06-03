import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  const stats = [
    { value: "500+", label: "Vehicles" },
    { value: "50K+", label: "Customers" },
    { value: "100+", label: "Cities" },
    { value: "24/7", label: "Support" },
  ];

  const fleet = [
    {
      title: "Premium Sedan",
      image:
        "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
    },
    {
      title: "Luxury SUV",
      image:
        "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg",
    },
    {
      title: "Sports Car",
      image:
        "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg",
    },
  ];

  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg"
          alt="Hero Car"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 text-white animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            About Car Rental
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-200">
            Experience seamless travel with our premium fleet, transparent
            pricing, and customer-first approach.
          </p>

          <button
            className="mt-8 px-8 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition duration-300"
            onClick={() => {
              navigate("/cars/reversed");
            }}
          >
            Explore Vehicles
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              Car Rental is a trusted platform providing convenient and
              affordable vehicle rental solutions across India.
            </p>

            <p className="text-gray-600 leading-8">
              Whether you're planning a business trip, family vacation,
              airport transfer, or weekend getaway, we offer a wide range
              of vehicles to suit every journey.
            </p>
          </div>

          <div>
            <img
              src="https://images.pexels.com/photos/3156482/pexels-photo-3156482.jpeg"
              alt="About"
              className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {item.value}
              </h3>
              <p className="mt-2 text-gray-600">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-blue-50 p-10 rounded-3xl hover:shadow-xl transition">
            <h3 className="text-3xl font-bold mb-4 text-blue-700">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-8">
              To provide affordable, reliable, and convenient car rental
              services that make travel easier and more enjoyable.
            </p>
          </div>

          <div className="bg-green-50 p-10 rounded-3xl hover:shadow-xl transition">
            <h3 className="text-3xl font-bold mb-4 text-green-700">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-8">
              To become India's most trusted and innovative mobility platform
              by delivering exceptional customer experiences.
            </p>
          </div>

        </div>
      </section>

      {/* FLEET */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Our Premium Fleet
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {fleet.map((car, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-500"
              >
                <img
                  src={car.image}
                  alt={car.title}
                  className="h-64 w-full object-cover hover:scale-110 transition duration-700"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {car.title}
                  </h3>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Affordable Pricing",
            "Wide Vehicle Selection",
            "24/7 Customer Support",
            "Easy Online Booking",
            "Verified Vehicles",
            "Flexible Rental Plans",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <h3 className="font-semibold text-xl text-gray-800">
                {item}
              </h3>
            </div>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold mb-4">
            Ready For Your Next Journey?
          </h2>

          <p className="text-blue-100">
            Book your dream vehicle today and travel with confidence.
          </p>

          <button className="mt-8 px-8 py-4 bg-white text-blue-700 rounded-xl font-semibold hover:bg-gray-100 transition"
            onClick={() => {
              navigate("/");
            }}>
            Book Now
          </button>

        </div>
      </section>

    </div>
  );
};

export default About;