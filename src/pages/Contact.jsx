import React from "react";

function Contact() {
  return (
    <>
      <div className=" bg-amber-50">
        <h1 className="text-center text-2xl font-semibold italic text-amber-600 mt-3">
          Get In Touch
        </h1>
        <h1 className="title-font font-medium text-4xl text-center mt-3 ">
          Contact Us
        </h1>
        <p className="text-center text-gray-800 mt-3 mb-3">
          Have a question, feedback, or want to plan a special event?
        </p>
        <p className="text-center text-gray-800">We'd love to hear from you.</p>

        {/* form section */}
        <div className=" flex items-center justify-center">
          <form className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full name */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Full Name
              </label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                type="text"
                placeholder="Enter Your Name"
              />
            </div>
            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email
              </label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                type="email"
                placeholder="Enter Your Email"
              />
            </div>
            {/* Phone Number */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Phone Number
              </label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                type="tel"
                placeholder="Enter Your Phone Number"
              />
            </div>
            {/* Subject */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Subject
              </label>

              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700 bg-white"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Your Subject
                </option>

                <option value="general">General Inquiry</option>
                <option value="feedback">Food Quality Feedback</option>
                <option value="order">Order Related Issue</option>
                <option value="catering">Catering / Special Events</option>
                <option value="other">Other</option>
              </select>
            </div>
            {/* Message */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-gray-700">
                Message
              </label>
              <textarea
                row="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-amber-700"
                placeholder="Write Your Message Here"
              />
            </div>
            <button className=" md:col-span-2 w-1/2 mx-auto mt-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg  ">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
