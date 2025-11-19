import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../footer/page";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [query, setQuery] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { name, email, number,query };
    try {
      await axios.post("http://localhost:9000/api/query", data);
      toast.success("Successfully Shared Query");
      console.log("Response from backend:", res.data);
      setName("");
      setEmail("");
      setNumber("");
      setQuery("");
    } catch (error) {
      // toast.error("Error to Send Query");
      console.log("Error :", error.message);
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="text-center w-full text-xl md:text-4xl font-bold tracking-wide p-4 text-black">CONTACT US</div>
      <div className="max-w-8xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="w-full">
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.JP_CTbtJSJPNJnbRaVr1zQHaEp?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Contact Visual"
              className="rounded-md w-full md:h-full"
            />
          </div>

          <div>
            <form
              onSubmit={handleSubmit}
              className="max-w-full mx-auto  border border-gray-800 text-black rounded-md p-6 flex flex-col"
            >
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
                <label className="float-left mb-1 font-semibold">Phone :</label>
                <input
                  type="number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="outline-none border border-gray-800 rounded-md px-2 py-1 w-full"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="float-left mb-1 font-semibold">Query :</label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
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
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
