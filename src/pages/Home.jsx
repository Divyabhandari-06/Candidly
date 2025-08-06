import React from "react";

function Home() {
  const features = [
    {
      icon: "📝",
      title: "Resume Builder",
      desc: "Easily create professional resumes that pass ATS checks.",
    },
    {
      icon: "🌐",
      title: "Portfolio Generator",
      desc: "Convert your resume into a personal portfolio website.",
    },
    {
      icon: "🤖",
      title: "AI Resume Analyzer",
      desc: "Get smart AI suggestions to improve your resume.",
    },
    {
      icon: "📊",
      title: "Job Tracker",
      desc: "Track your applications, interviews, and skill gaps.",
    },
  ];

  return (
    <div style={{ backgroundColor: "#f4f8ff" }}>
      {/* Hero Section */}
      <section className="text-center py-5">
        <div className="container">
          <h1 className="mb-3" style={{ fontSize: "3rem", color: "#002B5B" }}>
            Welcome to <span style={{ color: "#007bff" }}>Candidly</span>
          </h1>
          <p style={{ fontSize: "1.2rem", color: "#333" }}>
            Build your resume, generate your portfolio, and analyze your CV with AI.
          </p>
          <a href="/resume" className="btn btn-primary mt-3 px-4 py-2 fs-5 rounded-pill">
            Get Started
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5" style={{ color: "#002B5B" }}>
            What Candidly Offers
          </h2>
          <div className="row g-4">
            {features.map((f, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="card h-100 text-center p-4 shadow-sm border-0">
                  <div style={{ fontSize: "2rem" }}>{f.icon}</div>
                  <h5 className="mt-3">{f.title}</h5>
                  <p className="text-muted small">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
