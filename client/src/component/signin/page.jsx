import React, { useState } from "react";
import axios from "axios";
import Footer from "../footer/page";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [name , setName] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:9000/api/users/signin", {
        email,
        password,
      });

      console.log("Signin Successfully : ");

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      setEmail("");
      setPassword("");
      console.log("Login response:", res.data);
      if (res.data.user.role === "admin") {
        navigate("/admin/controlPanel/sidebar");
      } else {
        navigate("/event", { replace: true });
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
    }
  };

  return (
    <>
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://www.indiaspend.com/wp-content/uploads/2019/06/Gladson-Dungdung_Khunti_FRA_Meeting_730.jpg')",
        }}
      >
        <form
          onSubmit={handleSubmit}
          className="max-w-md md:min-w-md bg-[rgba(255,255,255,0.7)] rounded-xl p-6 flex flex-col shadow-lg text-black"
        >
          <h1 className="text-4xl font-bold text-center mb-6">SIGN IN</h1>

          <div className="mb-4">
            <label className="float-left mb-1 font-semibold">Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              className="outline-none border border-gray-800 rounded-md px-3 py-2 w-full"
              required
            />
          </div>
          <div className="mb-4">
            <label className="float-left mb-1 font-semibold">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              className="outline-none border border-gray-800 rounded-md px-3 py-2 w-full"
              required
            />
          </div>

          <div className="mb-6">
            <label className="float-left mb-1 font-semibold">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="outline-none border border-gray-800 rounded-md px-3 py-2 w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-800 rounded-md text-white font-semibold hover:bg-blue-900 transition"
          >
            Sign In
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Signin;
