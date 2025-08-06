import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";

export default function Resume() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    education: "",
    experience: "",
    skills: "",
    photo: null,
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo" && files[0]) {
      setForm({ ...form, photo: files[0] });
      setPhotoPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPreview(true);
  };

  const handleDownload = () => {
    html2pdf(resumeRef.current, {
      margin: 0.5,
      filename: `${form.name}_Resume.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    });
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Resume Builder</h2>

      <div className="card shadow-sm p-4 mb-5">
        <h4 className="text-dark mb-3">Enter Your Details</h4>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">Upload Profile Photo</label>
            <input
              type="file"
              className="form-control"
              name="photo"
              accept="image/*"
              onChange={handleChange}
            />
          </div>
          <div className="col-12">
            <label className="form-label">Education</label>
            <textarea
              className="form-control"
              name="education"
              rows="2"
              value={form.education}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="col-12">
            <label className="form-label">Work Experience</label>
            <textarea
              className="form-control"
              name="experience"
              rows="3"
              value={form.experience}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="col-12">
            <label className="form-label">Skills (comma-separated)</label>
            <input
              type="text"
              className="form-control"
              name="skills"
              value={form.skills}
              onChange={handleChange}
            />
          </div>
          <div className="col-12 text-center mt-3">
            <button type="submit" className="btn btn-primary px-4 py-2 rounded-pill">
              Preview Resume
            </button>
          </div>
        </form>
      </div>

      {showPreview && (
        <>
          <div className="text-end mb-3">
            <button onClick={handleDownload} className="btn btn-success">
              Download PDF
            </button>
          </div>

          <div className="card shadow p-4" ref={resumeRef}>
            <div className="d-flex align-items-center mb-4">
              {photoPreview && (
                <img
                  src={photoPreview}
                  alt="Profile"
                  className="rounded-circle me-4"
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    border: "3px solid #0056b3",
                  }}
                />
              )}
              <div>
                <h3 className="mb-0" style={{ fontWeight: "bold", color: "#002B5B" }}>
                  {form.name}
                </h3>
                <p className="text-muted">{form.email}</p>
              </div>
            </div>

            <hr />

            <h5 className="text-dark">Education</h5>
            <p>{form.education}</p>

            <h5 className="text-dark mt-4">Work Experience</h5>
            <p>{form.experience}</p>

            <h5 className="text-dark mt-4">Skills</h5>
            <div className="d-flex flex-wrap gap-2">
              {form.skills
                .split(",")
                .filter((s) => s.trim() !== "")
                .map((skill, index) => (
                  <span key={index} className="badge bg-primary px-3 py-2 rounded-pill">
                    {skill.trim()}
                  </span>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
