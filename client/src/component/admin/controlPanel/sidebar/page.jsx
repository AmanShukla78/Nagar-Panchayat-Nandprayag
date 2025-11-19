import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { to: "/admin/controlPanel/getall", label: "All Users" },
    { to: "/admin/controlPanel/add", label: "Add User" },
    { to: "/admin/controlPanel/update", label: "Update User Role" },
    { to: "/admin/controlPanel/delete", label: "Delete User" },
  ];

  return (
    
    <div className="max-w-5xl  border border-blue-800 bg-gray-900 text-white flex flex-col p-5">
      <h1 className="text-2xl font-bold mb-6 text-center">Admin Panel</h1>

      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={index}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md ${
                  isActive ? "bg-blue-600" : "hover:bg-gray-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
