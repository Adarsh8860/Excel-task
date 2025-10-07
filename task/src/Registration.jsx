import React, { useState } from "react";
import axios from "axios";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    branch: "",
    gender: "",
    address: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/students/register", student);
      setMsg(res.data.message);
      setStudent({
        name: "",
        email: "",
        phone: "",
        course: "",
        branch: "",
        gender: "",
        address: "",
      });
    } catch (err) {
      setMsg("Error: " + err.response.data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 p-4">
      <div
        className="bg-white/95 backdrop-blur-md p-8 rounded-3xl shadow-xl w-[400px]
                   transform transition-all duration-700 hover:scale-105 hover:shadow-gray-400"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-700 tracking-wide animate-fadeInUp">
          🎓 Student Registration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={student.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={student.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-100"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={student.phone}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-200"
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Course (e.g. B.Tech)"
            value={student.course}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-300"
            required
          />

          <input
            type="text"
            name="branch"
            placeholder="Branch (e.g. CSE)"
            value={student.branch}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-400"
            required
          />

          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-500"
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">👨 Male</option>
            <option value="Female">👩 Female</option>
            <option value="Other">🌈 Other</option>
          </select>

          <textarea
            name="address"
            placeholder="Address"
            value={student.address}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none animate-fadeIn delay-600"
            required
          />

          <button
            type="submit"
            className="w-full bg-gray-700 text-white py-3 rounded-lg 
                       hover:bg-gray-800 transform hover:-translate-y-1 transition-all duration-300 animate-bounce-slow"
          >
            Register Now
          </button>
        </form>

        {msg && (
          <p className="text-center text-green-600 font-medium mt-4 animate-fadeInUp">
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}

export default StudentForm;
