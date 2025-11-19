import React from "react";
import Sidebar from "../sidebar/page";
import { Outlet } from "react-router-dom";
const AdminLayout = () => {
  return (
  
    <div className="min-h-screen mx-auto flex">
      <Sidebar />
        <Outlet />
    </div>
 
  );
};

export default AdminLayout;
