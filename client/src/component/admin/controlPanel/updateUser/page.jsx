import React, { useState } from "react";
import axios from "axios";

const UpdateUser = () => {
  const [id, setId] = useState("");
  const [role, setRole] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:9000/api/admin/update/${id}`, { role });
      alert("User role updated!");
      setId("");
      setRole("");
    } catch (err) {
      alert("Error updating user");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Update User Role</h2>
      <form onSubmit={handleUpdate} className="space-y-4 bg-white p-5 rounded shadow w-96">
        <input
          placeholder="User ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border p-2 w-full"
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="border p-2 w-full">
          <option value="">Select Role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Update</button>
      </form>
    </div>
  );
};

export default UpdateUser;
