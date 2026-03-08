import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "./AdminLayout";

const Testimonials = () => {

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {

      const res = await api.get("/testimonials?all=true");

      setPending(res.data.pending || []);
      setApproved(res.data.approved || []);

    } catch (err) {
      console.error("Fetch testimonials error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const approveTestimonial = async (id) => {
    try {

      await api.patch(`/testimonials/${id}/approve`);

      fetchData();

    } catch (err) {
      console.error("Approve testimonial error", err);
    }
  };

  return (
    <AdminLayout>

      <div style={{ padding: 30 }}>

        <h1>Testimonials Management</h1>

        {loading && <p>Loading testimonials...</p>}

        {/* ================= PENDING ================= */}

        <h3 style={{ marginTop: 30 }}>
          Pending Testimonials
        </h3>

        {pending.length === 0 && !loading && (
          <p>No pending testimonials</p>
        )}

        {pending.map((t) => (

          <div
            key={t._id}
            style={{
              border: "1px solid #ddd",
              padding: 15,
              marginBottom: 15,
              background: "#fff",
              borderRadius: 6,
            }}
          >

            <p style={{ fontStyle: "italic" }}>
              “{t.message}”
            </p>

            <strong>{t.name}</strong> — {t.role}

            <br />

            <button
              onClick={() => approveTestimonial(t._id)}
              style={{
                marginTop: 10,
                padding: "6px 12px",
                background: "#163E73",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Approve
            </button>

          </div>

        ))}

        {/* ================= APPROVED ================= */}

        <h3 style={{ marginTop: 40 }}>
          Approved Testimonials
        </h3>

        {approved.length === 0 && !loading && (
          <p>No approved testimonials</p>
        )}

        {approved.map((t) => (

          <div
            key={t._id}
            style={{
              border: "1px solid #eee",
              padding: 15,
              marginBottom: 10,
              background: "#f9f9f9",
              borderRadius: 6,
            }}
          >

            <p style={{ fontStyle: "italic" }}>
              “{t.message}”
            </p>

            <strong>{t.name}</strong> — {t.role}

          </div>

        ))}

      </div>

    </AdminLayout>
  );
};

export default Testimonials;