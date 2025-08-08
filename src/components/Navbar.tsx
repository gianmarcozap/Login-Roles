import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Navbar: React.FC = () => {
  const { session, logout } = useAuth();

  return (
    <header className="h-14 bg-white shadow flex items-center justify-between px-4">
      <nav className="flex items-center gap-4 text-sm">
        <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <Link to="/admin" className="hover:text-blue-600">Admin</Link>
        <Link to="/user" className="hover:text-blue-600">User</Link>
      </nav>
      <div className="flex items-center gap-3 text-sm">
        {session && <span className="text-gray-600">{session.email} ({session.role})</span>}
        {session ? (
          <button onClick={logout} className="px-3 py-1 bg-gray-900 text-white rounded hover:bg-black">Logout</button>
        ) : (
          <Link to="/login" className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Login</Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
