import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/page";
import Home from "./component/home/page";
import About from "./component/about/page";
import Contact from "./component/contact/page";
import Event from "./component/event/page";
import Signin from "./component/signin/page"
import Signup from "./component/signup/page"
import ProtectedRoute from "./component/protectedroute/page"

import AdminLayout from "./component/admin/controlPanel/adminLayout/page";
import UsersList from "./component/admin/controlPanel/userList/page";
import AddUser from "./component/admin/controlPanel/addUser/page";
import DeleteUser from "./component/admin/controlPanel/deleteUser/page";
import UpdateUser from "./component/admin/controlPanel/updateUser/page";
import Sidebar from "./component/admin/controlPanel/sidebar/page";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/event", element: <Event /> },
      { path: "/contact", element: <Contact /> },
      { path: "/signin", element : <Signin />},
      { path : "/signup", element : <Signup />}
    ],
  },

  // ⚙️ Admin routes (NO Layout, NO Navbar, NO Footer)
  {
    element: <ProtectedRoute requiredRole="admin" />,
    children: [
      {
        element: <AdminLayout />, // this includes Sidebar + <Outlet>
        children: [
          {path: "/admin/controlPanel/sidebar", element : <Sidebar />},
          { path: "/admin/controlPanel/getAll", element: <UsersList /> },
          { path: "/admin/controlPanel/add", element: <AddUser /> },
          { path: "/admin/controlPanel/update", element: <UpdateUser /> },
          { path: "/admin/controlPanel/delete", element: <DeleteUser /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
