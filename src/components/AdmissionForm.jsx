import api from "../api/axios";
import { useState } from "react";

export default function AdmissionForm() {

  // form fields state
  const [form, setForm] = useState({
    studentName: "",
    email: "",
    whatsapp: "",
    parentName: "",
    parentPhone: "",
    course: "",
    fee: "",
    voucher: ""
  });

  // file state
  const [slipFile, setSlipFile] = useState(null);

  // input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // submit form
  const submitForm = async (e) => {
    e.preventDefault();

    try {

      const formData = new FormData();

      // add text fields
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      // add slip file
      if (slipFile) {
        formData.append("slip", slipFile);
      }

      // IMPORTANT:
      // agar axios baseURL me /api hai to yahan sirf "/admissions" likho
      const res = await api.post("/admissions", formData);

      alert("Admission ID: " + res.data.admissionId);

      // reset form
      setForm({
        studentName: "",
        email: "",
        whatsapp: "",
        parentName: "",
        parentPhone: "",
        course: "",
        fee: "",
        voucher: ""
      });

      setSlipFile(null);

    } catch (err) {
      console.log(err);
      alert("Submission failed");
    }
  };

  return (
    <form onSubmit={submitForm}>

      <input
        name="studentName"
        placeholder="Student Name"
        value={form.studentName}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="whatsapp"
        placeholder="WhatsApp"
        value={form.whatsapp}
        onChange={handleChange}
      />

      <input
        name="parentName"
        placeholder="Parent Name"
        value={form.parentName}
        onChange={handleChange}
      />

      <input
        name="parentPhone"
        placeholder="Parent Phone"
        value={form.parentPhone}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Course"
        value={form.course}
        onChange={handleChange}
      />

      <input
        name="fee"
        placeholder="Fee"
        value={form.fee}
        onChange={handleChange}
      />

      <input
        name="voucher"
        placeholder="Voucher"
        value={form.voucher}
        onChange={handleChange}
      />

      <input
        type="file"
        onChange={(e) => setSlipFile(e.target.files[0])}
      />

      <button type="submit">Submit</button>

    </form>
  );
}