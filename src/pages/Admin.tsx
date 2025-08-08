import React from 'react';

const Admin: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Admin Panel</h1>
      <p className="text-gray-600 mt-1">Only admins can view this section.</p>

      <div className="bg-white rounded-xl shadow p-4 mt-6">
        <h2 className="font-semibold mb-2">User Management (demo)</h2>
        <ul className="list-disc pl-6 text-sm text-gray-700">
          <li>List / create / disable users (UI demo)</li>
          <li>Assign roles</li>
          <li>Audit logs</li>
        </ul>
      </div>
    </div>
  );
};

export default Admin;
