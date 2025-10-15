import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

// This component acts as a guard for protected routes.
const PrivateRoute = () => {
  // We get the token from the Redux auth state.
  const { token } = useSelector((state) => state.auth);

  // If a token exists, the user is considered logged in.
  // The <Outlet /> component will render the child route element.
  // For example, in <Route path='/dashboard' element={<PrivateRoute />}><Route index element={<Dashboard />} /></Route>,
  // the <Dashboard /> component will be rendered where <Outlet /> is.
  if (token) {
    return <Outlet />;
  }

  // If there is no token, redirect the user to the login page.
  // The 'replace' prop is used to replace the current entry in the history stack,
  // so the user can't click the "back" button to get back to the protected route.
  return <Navigate to="/login" replace />;
};

export default PrivateRoute;