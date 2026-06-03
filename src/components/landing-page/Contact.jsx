import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/7144176/pexels-photo-7144176.jpeg"
          alt="Contact"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Contact Us
          </h1>

          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            We're here to help. Reach out for bookings,
            support, or partnership inquiries.
          </p>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-2xl transition">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="font-bold text-xl mb-2">
              Address
            </h3>
            <p className="text-gray-600">
              Pune, Maharashtra, India
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-2xl transition">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-bold text-xl mb-2">
              Phone
            </h3>
            <p className="text-gray-600">
              +91 98765 43210
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-2xl transition">
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="font-bold text-xl mb-2">
              Email
            </h3>
            <p className="text-gray-600">
              support@carrental.com
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-2xl transition">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="font-bold text-xl mb-2">
              Working Hours
            </h3>
            <p className="text-gray-600">
              24 Hours Support
            </p>
          </div>

        </div>

      </section>

      {/* CONTACT FORM + OFFICE INFO */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* FORM */}
          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-3xl font-bold mb-8 text-gray-800">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition font-semibold"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* OFFICE DETAILS */}
          <div className="space-y-6">

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h2 className="text-3xl font-bold mb-6 text-gray-800">
                Our Office
              </h2>

              <p className="text-gray-600 leading-8">
                We provide premium car rental services across India with
                a focus on customer satisfaction, safety, and convenience.
              </p>

              <div className="mt-6 space-y-3">
                <p><strong>Location:</strong> Pune, Maharashtra</p>
                <p><strong>Phone:</strong> +91 98765 43210</p>
                <p><strong>Email:</strong> support@carrental.com</p>
              </div>

            </div>

            {/* MAP */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

              <iframe
                title="map"
                src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[350px]"
                allowFullScreen
                loading="lazy"
              />

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold mb-4">
            Need a Vehicle Today?
          </h2>

          <p className="text-blue-100">
            Browse our fleet and book your ride in minutes.
          </p>

          <button className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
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

export default Contact;