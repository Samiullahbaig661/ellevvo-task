import React, { useState, useEffect } from "react";

export default function Projects() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack online shopping platform with payment integration, user authentication, and admin dashboard.",
      status: "In Progress",
      progress: 75,
      color: "#6b7c59"
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Modern and responsive portfolio showcasing creative work with smooth animations and interactive elements.",
      status: "Completed",
      progress: 100,
      color: "#8b9474"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "Collaborative task tracker with real-time updates, team messaging, and deadline notifications.",
      status: "In Progress",
      progress: 60,
      color: "#6b7c59"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Real-time weather application with location search, forecasts, and beautiful data visualizations.",
      status: "Completed",
      progress: 100,
      color: "#8b9474"
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Content management system for writers with markdown support, SEO optimization, and analytics.",
      status: "Planning",
      progress: 25,
      color: "#a08c6b"
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "Health and fitness monitoring app with workout plans, nutrition tracking, and progress charts.",
      status: "In Progress",
      progress: 45,
      color: "#6b7c59"
    }
  ];

  return (
    <>
      <style>{`
        .projects-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 0;
        }

        .projects-header {
          margin-bottom: 40px;
          opacity: 0;
          animation: fadeInDown 0.6s ease forwards;
        }

        .projects-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #57534e;
          margin-bottom: 12px;
          background: linear-gradient(135deg, #57534e 0%, #6b7c59 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .projects-subtitle {
          font-size: 1.1rem;
          color: #78716c;
          font-weight: 400;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 28px;
          margin-top: 32px;
        }

        .project-card {
          background: linear-gradient(135deg, #ffffff 0%, #fefdfb 100%);
          border: 1px solid rgba(212, 197, 160, 0.3);
          border-radius: 16px;
          padding: 28px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(30px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .project-card.loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #6b7c59, #8b9474);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(107, 124, 89, 0.15);
          border-color: rgba(107, 124, 89, 0.4);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          gap: 12px;
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 600;
          color: #44403c;
          margin: 0;
          line-height: 1.3;
          flex: 1;
        }

        .status-badge {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
          transition: all 0.3s ease;
        }

        .status-badge.completed {
          background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
          color: #155724;
          border: 1px solid #b1dfbb;
        }

        .status-badge.in-progress {
          background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
          color: #856404;
          border: 1px solid #f4d58d;
        }

        .status-badge.planning {
          background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%);
          color: #4a5568;
          border: 1px solid #b8c5d4;
        }

        .project-description {
          font-size: 0.95rem;
          color: #78716c;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .progress-section {
          margin-top: 24px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .progress-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #57534e;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .progress-percentage {
          font-size: 0.9rem;
          font-weight: 700;
          color: #6b7c59;
        }

        .progress-bar-container {
          height: 8px;
          background: rgba(212, 197, 160, 0.2);
          border-radius: 20px;
          overflow: hidden;
          position: relative;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #6b7c59 0%, #8b9474 50%, #a08c6b 100%);
          border-radius: 20px;
          transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          width: 0;
        }

        .progress-bar-fill.animate {
          width: var(--progress);
        }

        .progress-bar-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Staggered animation delays */
        .project-card:nth-child(1) { transition-delay: 0.1s; }
        .project-card:nth-child(2) { transition-delay: 0.2s; }
        .project-card:nth-child(3) { transition-delay: 0.3s; }
        .project-card:nth-child(4) { transition-delay: 0.4s; }
        .project-card:nth-child(5) { transition-delay: 0.5s; }
        .project-card:nth-child(6) { transition-delay: 0.6s; }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .projects-container {
            padding: 12px 0;
          }

          .projects-title {
            font-size: 2rem;
          }

          .projects-subtitle {
            font-size: 1rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .project-card {
            padding: 24px;
          }

          .project-title {
            font-size: 1.25rem;
          }

          .card-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .status-badge {
            align-self: flex-start;
          }
        }

        @media (max-width: 480px) {
          .projects-title {
            font-size: 1.75rem;
          }

          .project-card {
            padding: 20px;
          }

          .project-title {
            font-size: 1.15rem;
          }

          .project-description {
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="projects-container">
        <div className="projects-header">
          <h1 className="projects-title">My Projects</h1>
          <p className="projects-subtitle">
            A collection of my recent work and ongoing developments
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-card ${isLoaded ? 'loaded' : ''}`}
            >
              <div className="card-header">
                <h3 className="project-title">{project.title}</h3>
                <span
                  className={`status-badge ${project.status
                    .toLowerCase()
                    .replace(' ', '-')}`}
                >
                  {project.status}
                </span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="progress-section">
                <div className="progress-header">
                  <span className="progress-label">Progress</span>
                  <span className="progress-percentage">{project.progress}%</span>
                </div>
                <div className="progress-bar-container">
                  <div
                    className={`progress-bar-fill ${isLoaded ? 'animate' : ''}`}
                    style={{ '--progress': `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}