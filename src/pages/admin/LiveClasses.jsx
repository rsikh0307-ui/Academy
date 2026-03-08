import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "./AdminLayout";

const LiveClasses = () => {

  const [classes, setClasses] = useState([]);

  const [form, setForm] = useState({
    title: "",
    teacher: "",
    meetingLink: "",
    scheduledAt: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // ================= FETCH =================

  const fetchClasses = async () => {
    try {
      const res = await api.get("/live-classes");
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      setSubmitting(true);

      if (editingId) {
        await api.put(`/live-classes/${editingId}`, form);
        setEditingId(null);
      } else {
        await api.post("/live-classes", form);
      }

      setForm({
        title: "",
        teacher: "",
        meetingLink: "",
        scheduledAt: "",
      });

      fetchClasses();

    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // ================= DELETE =================

  const deleteClass = async (id) => {

    if (!window.confirm("Are you sure you want to delete this class?")) {
      return;
    }

    try {
      await api.delete(`/live-classes/${id}`);
      fetchClasses();
    } catch (err) {
      console.error(err);
    }
  };

  // ================= EDIT =================

  const editClass = (c) => {
    setForm({
      title: c.title,
      teacher: c.teacher,
      meetingLink: c.meetingLink,
      scheduledAt: c.scheduledAt.slice(0,16),
    });

    setEditingId(c._id);
  };

  // ================= SMART UI =================

  const now = new Date();

  const upcomingClasses = classes.filter(
    (c) => new Date(c.scheduledAt) >= now
  );

  const pastClasses = classes.filter(
    (c) => new Date(c.scheduledAt) < now
  );

  const cardStyle = {
    marginBottom: 15,
    background:"#fff",
    padding:15,
    borderRadius:6
  };

  // ================= UI =================

  return (
    <AdminLayout>

      <div style={{ padding: 30 }}>

        <h1>Live Classes Management</h1>

        {/* ===== FORM ===== */}

        <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>

          <input
            placeholder="Title"
            value={form.title}
            onChange={(e)=>setForm({...form,title:e.target.value})}
          />

          <input
            placeholder="Teacher"
            value={form.teacher}
            onChange={(e)=>setForm({...form,teacher:e.target.value})}
          />

          <input
            placeholder="Meeting Link"
            value={form.meetingLink}
            onChange={(e)=>setForm({...form,meetingLink:e.target.value})}
          />

          <input
            type="datetime-local"
            value={form.scheduledAt}
            onChange={(e)=>setForm({...form,scheduledAt:e.target.value})}
          />

          <button type="submit" disabled={submitting}>
            {submitting
              ? "Saving..."
              : editingId
                ? "Update Live Class"
                : "Create Live Class"}
          </button>

        </form>

        {/* ===== UPCOMING ===== */}

        <h2 style={{ marginTop: 30 }}>Upcoming Classes</h2>

        {upcomingClasses.length === 0 && <p>No upcoming classes</p>}

        {upcomingClasses.map((c) => (

          <div key={c._id} style={cardStyle}>

            <strong>{c.title}</strong>

            <p>{c.teacher}</p>

            <p>{new Date(c.scheduledAt).toLocaleString()}</p>

            <button onClick={()=>editClass(c)}>Edit</button>

            <button
              onClick={()=>deleteClass(c._id)}
              style={{ marginLeft:10 }}
            >
              Delete
            </button>

          </div>

        ))}

        {/* ===== PAST ===== */}

        <h2 style={{ marginTop: 40 }}>Past Classes</h2>

        {pastClasses.length === 0 && <p>No past classes</p>}

        {pastClasses.map((c) => (

          <div key={c._id} style={{...cardStyle, opacity:0.6}}>

            <strong>{c.title}</strong>

            <p>{c.teacher}</p>

            <p>{new Date(c.scheduledAt).toLocaleString()}</p>

          </div>

        ))}

      </div>

    </AdminLayout>
  );
};

export default LiveClasses;