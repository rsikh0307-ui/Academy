import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "./AdminLayout";

const Admissions = () => {

  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchAdmissions = async () => {
      try {

        const res = await api.get("/admissions");

        setAdmissions(res.data);

      } catch (err) {
        console.error("Fetch admissions error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmissions();

  }, []);

  const updateStatus = async (id, status) => {
    try {

      await api.patch(`/admissions/${id}`, { status });

      setAdmissions((prev) =>
        prev.map((a) =>
          a._id === id ? { ...a, status } : a
        )
      );

    } catch (err) {
      console.error("Update status error", err);
    }
  };

  return (
    <AdminLayout>
      <div style={{ padding: 30 }}>

        <h1 style={{ marginBottom: 20 }}>
          Admissions
        </h1>

        {loading ? (
          <p>Loading admissions...</p>
        ) : (
          <table
            width="100%"
            cellPadding="10"
            style={{
              background: "#fff",
              borderRadius: 8,
              boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
            }}
          >
            <thead style={{ background: "#f4f8f5" }}>
              <tr>
                <th align="left">Student</th>
                <th align="left">Course</th>
                <th align="left">Status</th>
                <th align="left">Action</th>
              </tr>
            </thead>

            <tbody>

              {admissions.map((a) => (
                <tr key={a._id}>
                  <td>{a.studentName}</td>
                  <td>{a.course}</td>
                  <td>{a.status || "Pending"}</td>
                  <td>

                    <button
                      onClick={() => updateStatus(a._id, "Approved")}
                      style={approveBtn}
                      disabled={a.status === "Approved"}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(a._id, "Rejected")}
                      style={rejectBtn}
                      disabled={a.status === "Rejected"}
                    >
                      Reject
                    </button>

                  </td>
                </tr>
              ))}

              {admissions.length === 0 && (
                <tr>
                  <td colSpan="4">No admissions found</td>
                </tr>
              )}

            </tbody>

          </table>
        )}

      </div>
    </AdminLayout>
  );
};

const approveBtn = {
  padding: "6px 12px",
  background: "#163E73",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

const rejectBtn = {
  padding: "6px 12px",
  background: "#b91c1c",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  marginLeft: 8,
  cursor: "pointer",
};

export default Admissions;