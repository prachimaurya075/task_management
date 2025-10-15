import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, reset } from '../../features/auth/authSlice';
import Button from '../common/Button';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset()); // Reset the auth state
    navigate('/login'); // Redirect to the login page after logout
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">Task Manager</h1>
        <Button onClick={onLogout} className="bg-red-500 hover:bg-red-600 focus:ring-red-500">
          Logout
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;

