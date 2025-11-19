import React, { useState } from "react";
import axios from "axios";

const DeleteUser = () => {
  const [id, setId] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await axios.delete(`http://localhost:9000/api/admin/delete/${id}`);
      alert("User deleted successfully!");
      setId("");
    } catch (err) {
      alert("Error deleting user");
    }
  };

  return (
    <div className="flex flex-col">
      <h2 className="text-2xl font-semibold text-center mt-4">Delete User</h2>
      <form onSubmit={handleDelete} className="space-y-4 bg-white p-5 rounded shadow w-96">
        <input
          placeholder="User ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border p-2 w-full"
        />
        <button className="bg-red-600 text-white px-4 py-2 rounded w-full">Delete User</button>
      </form>
    </div>
  );
};

export default DeleteUser;
