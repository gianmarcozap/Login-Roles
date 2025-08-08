import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized: React.FC = () => {
  return (
    <div className="min-h-screen grid place-items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md text-center space-y-4">
        <h1 className="text-2xl font-semibold">Unauthorized</h1>
        <p className="text-gray-600">You don’t have permission to view this page.</p>
        <Link to="/dashboard" className="text-blue-600 hover:underline">Back to dashboard</Link>
      </div>
    </div>
  );
};

export default Unauthorized;
