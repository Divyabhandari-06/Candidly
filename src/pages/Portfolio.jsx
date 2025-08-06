import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";

export default function Portfolio() {
  const [form, setForm] = useState({
    name: "",
    title: "",
    about: "",
    projects: "",
    skills: "",
  });

  const [showPreview, setShowPreview] = useState(false);
  const portfolioRef = useRef();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPreview(true);
  };

  const handleDownload = () => {
    html2pdf(portfolioRef.current, {
      margin: 0.5,
      filename: `${form.name}_Portfolio.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    });
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Portfolio Builder</h2>

      <div className="card shadow-sm p-4 mb-5">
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
            <label className="form-label">Title (e.g., Web Developer)</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">About Me</label>
            <textarea
              className="form-control"
              name="about"
              rows="3"
              value={form.about}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div className="col-12">
            <label className="form-label">Projects (one per line)</label>
            <textarea
              className="form-control"
              name="projects"
              rows="3"
              value={form.projects}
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
              required
            />
          </div>
          <div className="col-12 text-center mt-3">
            <button type="submit" className="btn btn-primary px-4 py-2 rounded-pill">
              Preview Portfolio
            </button>
          </div>
        </form>
      </div>

      {showPreview && (
        <>
          <div className="text-end mb-3">
            <button onClick={handleDownload} className="btn btn-success">
              Download Portfolio
            </button>
          </div>

          <div className="card shadow-lg p-5 rounded-4" ref={portfolioRef}>
            <h2 className="text-center text-primary mb-3">{form.name}</h2>
            <p className="text-center text-muted mb-4">{form.title}</p>

            <h5 className="text-dark">About Me</h5>
            <p>{form.about}</p>

            <h5 className="text-dark">Projects</h5>
            <ul>
              {form.projects
                .split("\n")
                .filter((line) => line.trim() !== "")
                .map((project, i) => (
                  <li key={i}>{project.trim()}</li>
                ))}
            </ul>

            <h5 className="text-dark">Skills</h5>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {form.skills
                .split(",")
                .filter((s) => s.trim() !== "")
                .map((skill, i) => (
                  <span key={i} className="badge bg-primary fs-6 px-3 py-2 rounded-pill">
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
