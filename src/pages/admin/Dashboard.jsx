import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "./AdminLayout";

const Dashboard = () => {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    const fetchStats = async () => {
      try {

        const res = await api.get("/admin/dashboard-stats");

        setStats(res.data);

      } catch (err) {
        console.error("Dashboard stats error", err);
      }
    };

    fetchStats();

  }, []);

  if (!stats) {
    return (
      <AdminLayout>
        <p style={{ padding: 30 }}>Loading dashboard...</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div style={{ padding: 30 }}>

        <h1 style={{ marginBottom: 30 }}>
          Admin Dashboard
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
          }}
        >

          <Card title="Total Admissions" value={stats.totalAdmissions} />
          <Card title="Pending Admissions" value={stats.pendingAdmissions} />
          <Card title="Approved Testimonials" value={stats.approvedTestimonials} />
          <Card title="Total Visitors" value={stats.totalVisitors} />

        </div>

      </div>
    </AdminLayout>
  );
};

const Card = ({ title, value }) => (

  <div
    style={{
      background: "#fff",
      padding: 20,
      borderRadius: 10,
      boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
    }}
  >
    <h3 style={{ marginBottom: 10 }}>{title}</h3>
    <h1 style={{ color: "#163E73" }}>{value}</h1>
  </div>

);

export default Dashboard;