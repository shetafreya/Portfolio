import React from "react";
import { motion } from "framer-motion";

const About = () => {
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
          background: "linear-gradient(45deg,#818cf8,#9333EA)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: "60px"
        }}
      >
        About Me
      </motion.h2>

      <div style={{
        maxWidth: "800px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "40px", alignItems: "center"
      }}>
        {/* Left — Photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            width: "100%", aspectRatio: "1",
            borderRadius: "24px", maxWidth: "280px", margin: "0 auto",
            background: "linear-gradient(135deg,#4F46E5,#9333EA)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "80px"
          }}
        >
          👨‍💻
        </motion.div>

        {/* Right — Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={{ color: "white", fontSize: "28px",
                       fontWeight: "700", marginBottom: "16px" }}>
            Hey! I'm <span style={{
              background: "linear-gradient(45deg,#818cf8,#9333EA)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>Sheta Freya</span> 👋
          </h3>

          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: "1.8",
                      fontSize: "15px", marginBottom: "24px" }}>
            I'm a <strong style={{ color: "#818cf8" }}>SY Student</strong> and
            passionate <strong style={{ color: "#9333EA" }}>Full Stack Developer</strong>.
            I love building real-world applications that solve actual problems.
            Currently working on <strong style={{ color: "#ec4899" }}>SkillSwap</strong> —
            a platform where people can exchange skills with each other.
          </p>

          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: "1.8",
                      fontSize: "15px", marginBottom: "32px" }}>
            My goal is to become a skilled developer and contribute to
            meaningful projects. I enjoy learning new technologies and
            turning ideas into reality! 🚀
          </p>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
                        gap: "16px" }}>
            {[
              { label: "Projects", value: "6+", icon: "🔥" },
              { label: "Technologies", value: "10+", icon: "⚡" },
              { label: "GitHub Repos", value: "10+", icon: "💻" },
              { label: "Status", value: "Open to work", icon: "✅" }
            ].map((stat) => (
              <div key={stat.label} style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px", padding: "16px", textAlign: "center"
              }}>
                <div style={{ fontSize: "24px", marginBottom: "4px" }}>
                  {stat.icon}
                </div>
                <div style={{ color: "white", fontWeight: "700",
                               fontSize: "20px" }}>
                  {stat.value}
                </div>
                <div style={{ color: "rgba(255,255,255,0.4)",
                               fontSize: "12px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;