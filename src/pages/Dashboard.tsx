import React from 'react';
import { useAuth } from '../auth/AuthContext';

const Dashboard: React.FC = () => {
  const { session } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-gray-600 mt-1">Welcome back, <b>{session?.email}</b> — role: <b>{session?.role}</b></p>

      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Sessions</div>
          <div className="text-2xl font-bold">12,540</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Active users</div>
          <div className="text-2xl font-bold">1,203</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Conversion</div>
          <div className="text-2xl font-bold">4.6%</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
