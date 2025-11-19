import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../footer/page";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = { name, email, password };

    try {
      const res = await axios.post("http://localhost:9000/api/users/signup", user);
      toast.success("User registered successfully!");
      setName("");
      setEmail("");
      setPassword("");
      console.log("Response from backend:", res.data);
      // toast.success("Successfully Login :")
      if (data.user.role === "admin") {
        navigate("/admin/controlPanel/sidebar");
      } else {
        navigate("/signin", { replace: true });
      }
    } catch (error) {
      console.log("Error getting data:", error.message);
      // toast.error("Error :",error.message)
    }
  };
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div
        className="min-h-screen flex items-center justify-center  bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://aspire-india.org/wp-content/uploads/2023/02/SDP-ADP-GPDP-Cover-1024x575.jpg')",
        }}
      >
        <form
          onSubmit={handleSubmit}
          className="max-w-md md:min-w-md bg-[rgba(255,255,255,.6)] rounded-xl p-6 flex flex-col shadow-lg text-black"
        >
          <h1 className="text-4xl font-fold text-black text-center">SIGN UP</h1>
          <div className="mb-4">
            <label className="float-left mb-1 font-semibold">Name :</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="outline-none border border-gray-800 rounded-md px-2 py-1 w-full"
              required
            />
          </div>

          <div className="mb-4">
            <label className="float-left mb-1 font-semibold">Email :</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="outline-none border border-gray-800 rounded-md px-2 py-1 w-full"
              required
            />
          </div>

          <div className="mb-4">
            <label className="float-left mb-1 font-semibold">Password :</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="outline-none border border-gray-800 rounded-md px-2 py-1 w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-800 rounded-md text-white font-semibold hover:bg-blue-900 transition"
          >
            Submit
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Signup;
