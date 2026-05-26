import React from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "#4F46E5",
    skills: [
      { name: "React.js", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "HTML/CSS", level: 90 },
      { name: "MUI / Tailwind", level: 75 },
    ]
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "#9333EA",
    skills: [
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 75 },
      { name: "REST APIs", level: 80 },
      { name: "Socket.io", level: 65 },
    ]
  },
  {
    title: "Database & Tools",
    icon: "🗄️",
    color: "#ec4899",
    skills: [
      { name: "MongoDB", level: 75 },
      { name: "Git & GitHub", level: 80 },
      { name: "Postman", level: 70 },
      { name: "VS Code", level: 90 },
    ]
  }
];

const Skills = () => {
  return (
    <div style={{
      minHeight: "100vh", padding: "100px 40px 60px",
      background: "linear-gradient(135deg,#0a0a0f,#0f0f23)",
    }}>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: "center", fontSize: "42px", fontWeight: "800",
          background: "linear-gradient(45deg,#818cf8,#9333EA)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: "12px"
        }}
      >
        Skills & Technologies
      </motion.h2>
      <p style={{ textAlign: "center", color: "rgba(255,255,255,0.4)",
                  marginBottom: "60px" }}>
        Technologies I work with
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px", maxWidth: "1000px", margin: "0 auto"
      }}>
        {skillCategories.map((cat, ci) => (
          <motion.div key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.15 }}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "20px", padding: "28px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center",
                          gap: "12px", marginBottom: "24px" }}>
              <span style={{ fontSize: "28px" }}>{cat.icon}</span>
              <h3 style={{ color: "white", fontSize: "20px",
                           fontWeight: "700", margin: 0 }}>
                {cat.title}
              </h3>
            </div>

            {cat.skills.map((skill, si) => (
              <div key={skill.name} style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between",
                               marginBottom: "6px" }}>
                  <span style={{ color: "rgba(255,255,255,0.8)",
                                 fontSize: "14px" }}>
                    {skill.name}
                  </span>
                  <span style={{ color: cat.color, fontSize: "13px",
                                 fontWeight: "600" }}>
                    {skill.level}%
                  </span>
                </div>
                <div style={{
                  height: "6px", background: "rgba(255,255,255,0.08)",
                  borderRadius: "10px", overflow: "hidden"
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: ci * 0.15 + si * 0.1 }}
                    style={{
                      height: "100%", borderRadius: "10px",
                      background: `linear-gradient(90deg, ${cat.color}, #ec4899)`
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;