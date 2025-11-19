import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = ({ requiredRole }) => {
  const location = useLocation();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // DEV bypass (only works in non-production)
  const params = new URLSearchParams(location.search);
  const devKey = params.get("devKey");
  const allowDevBypass =
    import.meta.env.MODE !== "production" &&
    devKey &&
    devKey === import.meta.env.VITE_ADMIN_BYPASS_KEY;

  if (!user && !allowDevBypass) {
    return <Navigate to="/signin" replace />;
  }

  if (requiredRole && user && user.role !== requiredRole && !allowDevBypass) {
    return <Navigate to="/event" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

// import React from "react";
// import { Navigate, Outlet } from "react-router-dom";

// const ProtectedRoute = ({ requiredRole }) => {
  
//   const storedUser = localStorage.getItem("user");
//   const user = storedUser ? JSON.parse(storedUser) : null;


//   if (!user) {
//     return <Navigate to="/signin" replace />;
//   }
//   if(user){
//     return <Navigate to="/signin" replace />;
//   }


//   if (requiredRole && user.role !== requiredRole) {
//     alert("Access denied: Admins only");
//     return <Navigate to="/" replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;
