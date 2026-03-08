import React from "react";
import { Link, useNavigate } from "react-router-dom";
import adminLogout from "../utils/adminLogout";

const AdminSidebar = () => {

  const navigate = useNavigate();

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white flex flex-col p-4">

      {/* ===== LOGO / TITLE ===== */}
      <h2 className="text-xl font-bold mb-6">
        AL Mustafa Admin
      </h2>

      {/* ===== MENU LINKS ===== */}
      <nav className="flex flex-col gap-3">

        <Link to="/admin/dashboard" className="hover:bg-gray-700 p-2 rounded">
          Dashboard
        </Link>

        <Link to="/admin/admissions" className="hover:bg-gray-700 p-2 rounded">
          Admissions
        </Link>

        <Link to="/admin/testimonials" className="hover:bg-gray-700 p-2 rounded">
          Testimonials
        </Link>

        {/* ✅ NEW TEACHERS LINK */}
        <Link to="/admin/teachers" className="hover:bg-gray-700 p-2 rounded">
          Teachers
        </Link>

      </nav>
<Link to="/admin/live-classes">
  Live Classes
</Link>
      {/* ===== PUSH LOGOUT TO BOTTOM ===== */}
      <div className="mt-auto">

        <button
          onClick={() => adminLogout(navigate)}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default AdminSidebar;