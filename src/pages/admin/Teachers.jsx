import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import AdminLayout from "./AdminLayout";

const Teachers = () => {

  const [teachers, setTeachers] = useState([]);

  // ✅ Fetch teachers
  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await axios.get(
        "http://localhost:5000/api/teachers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTeachers(res.data);
    } catch (error) {
      console.error("Fetch teachers error:", error);
    }
  };

  // ✅ Delete teacher
  const deleteTeacher = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");

      await axios.delete(
        `http://localhost:5000/api/teachers/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTeachers();
    } catch (error) {
      console.error("Delete teacher error:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <AdminLayout>
      <div className="p-6">

        <h1 className="text-2xl font-bold mb-4">
          Teachers Management
        </h1>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {teachers.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="p-2">{t.name}</td>
                <td>{t.email}</td>
                <td>{t.phone}</td>
                <td>{t.specialization}</td>
                <td>
                  <button
                    onClick={() => deleteTeacher(t.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </AdminLayout>
  );
};

export default Teachers;