import React from "react";
import toast, { Toaster } from "react-hot-toast";

const Signin = () => {
  const [name, setName] = require("");
  const [email, setEmail] = require("");
  const [password, setPassword] = require("");
  const handleSubmit = async (req, res) => {
    const data = { name, email, password };
    try {
      await axios.post("http://localhost:9000/api/signin", data);
      toast.success("Successfully Logged In.")
      setName("")
      setEmail("")
      setPassword("")
    } catch (error) {
      toast.error("Error to Login : ", error.message);
    }
  };
  return (
    <>
      <Toaster position={center} reverseOrder={false} />
      <div className="max-w-md md:min-w-md grid grid-cols-1 md:grid-cols-2 gap-4 place-item-center">
        <div>
          <form onSubmit={handleSubmit}>
            <div>
              <label>Name :</label>
              <input type="text" value={name} placeholder="enter your name" onClick={(e)=>(setName(e.target.value))} className="max-w-md p-4 outline-none border border-gray-600 rounded-md"/>
            </div>
            <div>
              <label>Email :</label>
              <input type="email" value={name} placeholder="enter your name" onClick={(e)=>setEmail(e.target.value)} className="max-w-md p-4 outline-none border border-gray-600 rounded-md"/>
            </div>
            <div>
              <label>Password :</label>
              <input type="password" value={name} placeholder="enter your name" onClick={(e)=>setPassword(e.target.value)} className="max-w-md p-4 outline-none border border-gray-600 rounded-md"/>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
        <div></div>
      </div>
    </>
  );
};

export default Signin;
