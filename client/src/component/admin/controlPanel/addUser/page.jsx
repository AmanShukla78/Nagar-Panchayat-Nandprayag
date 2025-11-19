import React, { useState } from "react";
import axios from "axios";

const AddUser = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9000/api/users/signup", form);
      alert("User added successfully!");
      setForm({ name: "", email: "", password: "", role: "user" });
    } catch (err) {
      alert("Error adding user");
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl ">
      <h2 className="text-2xl max-w-md font-semibold mb-4 text-center">Add New User</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-5 rounded shadow w-96">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2 w-full" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="border p-2 w-full" />
        <select name="role" value={form.role} onChange={handleChange} className="border p-2 w-full">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Add User</button>
      </form>
    </div>
  );
};

export default AddUser;
