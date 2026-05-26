import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "SkillSwap",
    emoji: "🔄",
    description: "Real-time skill exchange platform where users can teach and learn from each other. Features chat, video calls, and smart matching.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io", "WebRTC"],
    github: "https://github.com/shetafreya/skillswap",
    live: "#",
    color: "#4F46E5",
    category: "Full Stack"
  },
  {
    id: 2,
    title: "e-Tuition Website",
    emoji: "🎓",
    description: "Online tuition platform for students with course management, live sessions, and progress tracking.",
    tech: ["JavaScript", "HTML", "Tailwind CSS"],
    github: "https://github.com/shetafreya/e-tuition",
    live: "#",
    color: "#9333EA",
    category: "Frontend"
  },
  {
    id: 3,
    title: "Portfolio Website",
    emoji: "🌐",
    description: "Personal portfolio website with dark theme, smooth animations, and responsive design.",
    tech: ["React", "Framer Motion", "CSS"],
    github: "https://github.com/shetafreya/Portfolio",
    live: "#",
    color: "#ec4899",
    category: "Frontend"
  },
  {
    id: 4,
    title: "Restaurantly Website",
    emoji: "🍽️",
    description: "Elegant restaurant website with dark theme, interactive menu, and responsive design for a premium dining experience.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/shetafreya/Restaurantlyweb",
    live: "https://restaurantlyweb.vercel.app/",
    color: "#4F46E5",
    category: "Frontend"
  },
  {
    id: 5,
    title: "eStore Website",
    emoji: "🛍️",
    description: "A responsive fashion e-commerce website with product filtering, interactive UI, and modern layout.",
    tech: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/shetafreya/eStore",
    live: "#",
    color: "#9333EA",
    category: "Frontend"
  },
  {
    id: 6,
    title: "Educode Hub",
    emoji: "💻",
    description: "An interactive JavaScript learning platform with quizzes and PDF certificates.",
    tech: ["React", "MUI", "JavaScript"],
    github: "https://github.com/shetafreya/Educode_hub",
    live: "#",
    color: "#ec4899",
    category: "Frontend"
  }
];

const categories = ["All", "Full Stack", "Frontend", "Backend"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div style={{
      minHeight: "100vh", padding: "100px 40px 60px",
      background: "linear-gradient(135deg,#0a0a0f,#0f0f23)"
    }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: "center", fontSize: "42px", fontWeight: "800",
          background: "linear-gradient(45deg,#818cf8,#ec4899)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: "12px"
        }}
      >
        My Projects 🔥
      </motion.h2>
      <p style={{ textAlign: "center", color: "rgba(255,255,255,0.4)",
                  marginBottom: "40px" }}>
        Things I've built
      </p>

      {/* Filter buttons */}
      <div style={{ display: "flex", justifyContent: "center",
                    gap: "12px", marginBottom: "48px", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 24px", borderRadius: "25px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: activeCategory === cat
                ? "linear-gradient(45deg,#4F46E5,#9333EA)"
                : "rgba(255,255,255,0.05)",
              color: "white", cursor: "pointer",
              fontSize: "14px", fontWeight: "500",
              transition: "all 0.2s"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px", maxWidth: "1000px", margin: "0 auto"
      }}>
        <AnimatePresence>
          {filtered.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${project.color}33`,
                borderRadius: "20px", padding: "28px",
                cursor: "pointer"
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center",
                            gap: "12px", marginBottom: "16px" }}>
                <span style={{
                  width: "48px", height: "48px", borderRadius: "12px",
                  background: `${project.color}22`,
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "24px"
                }}>
                  {project.emoji}
                </span>
                <div>
                  <h3 style={{ color: "white", margin: 0,
                               fontSize: "18px", fontWeight: "700" }}>
                    {project.title}
                  </h3>
                  <span style={{
                    fontSize: "12px", padding: "2px 10px",
                    borderRadius: "10px", background: `${project.color}22`,
                    color: project.color
                  }}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p style={{ color: "rgba(255,255,255,0.55)",
                          fontSize: "14px", lineHeight: "1.6",
                          marginBottom: "20px" }}>
                {project.description}
              </p>

              {/* Tech stack */}
              <div style={{ display: "flex", flexWrap: "wrap",
                            gap: "8px", marginBottom: "24px" }}>
                {project.tech.map((t) => (
                  <span key={t} style={{
                    padding: "4px 12px", borderRadius: "15px",
                    background: "rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.6)", fontSize: "12px"
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: "12px" }}>
                <a href={project.github} target="_blank" rel="noreferrer"
                  style={{
                    flex: 1, padding: "10px", borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "white", textDecoration: "none",
                    textAlign: "center", fontSize: "13px",
                    fontWeight: "600", background: "rgba(255,255,255,0.05)"
                  }}>
                  GitHub 💻
                </a>
                <a href={project.live} target="_blank" rel="noreferrer"
                  style={{
                    flex: 1, padding: "10px", borderRadius: "12px",
                    background: `linear-gradient(45deg, ${project.color}, #9333EA)`,
                    color: "white", textDecoration: "none",
                    textAlign: "center", fontSize: "13px", fontWeight: "600"
                  }}>
                  Live Demo 🚀
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;