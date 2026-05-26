import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg,#0a0a0f 0%,#0f0f23 50%,#0a0a0f 100%)"
    }}>

      {/* Background glow */}
      <div style={{
        position: "absolute", width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(79,70,229,0.15), transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        pointerEvents: "none"
      }} />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div key={i}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          style={{
            position: "absolute",
            width: `${6 + i * 2}px`, height: `${6 + i * 2}px`,
            borderRadius: "50%",
            background: i % 2 === 0 ? "#4F46E5" : "#9333EA",
            top: `${20 + i * 12}%`,
            left: `${10 + i * 15}%`,
            opacity: 0.4
          }}
        />
      ))}

      <div style={{ textAlign: "center", zIndex: 2, padding: "0 20px" }}>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ color: "#818cf8", fontSize: "18px",
                   fontFamily: "monospace", marginBottom: "16px" }}
        >
          👋 Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontSize: "clamp(40px, 8vw, 80px)",
            fontWeight: "800", margin: "0 0 16px",
            background: "linear-gradient(45deg,#fff,#818cf8,#9333EA)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            lineHeight: 1.1
          }}
        >
          Sheta Freya
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ marginBottom: "24px" }}
        >
          <span style={{
            fontSize: "clamp(18px, 3vw, 26px)",
            color: "rgba(255,255,255,0.7)", fontWeight: "400"
          }}>
            Full Stack Developer &{" "}
          </span>
          <span style={{
            fontSize: "clamp(18px, 3vw, 26px)",
            background: "linear-gradient(45deg,#f472b6,#9333EA)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            fontWeight: "600"
          }}>
            SY Student
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            color: "rgba(255,255,255,0.5)", fontSize: "16px",
            maxWidth: "500px", margin: "0 auto 40px",
            lineHeight: 1.7
          }}
        >
          Passionate about building real-world web apps using
          React, Node.js, Express & MongoDB. Currently building SkillSwap 🚀
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: "flex", gap: "16px",
                   justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link to="/projects" style={{
            padding: "14px 32px", borderRadius: "30px",
            background: "linear-gradient(45deg,#4F46E5,#9333EA)",
            color: "white", textDecoration: "none",
            fontSize: "16px", fontWeight: "600",
            boxShadow: "0 8px 25px rgba(79,70,229,0.4)"
          }}>
            View Projects 🔥
          </Link>
          <Link to="/contact" style={{
            padding: "14px 32px", borderRadius: "30px",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white", textDecoration: "none",
            fontSize: "16px", fontWeight: "600",
            background: "rgba(255,255,255,0.05)"
          }}>
            Hire Me 💼
          </Link>
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ display: "flex", gap: "12px", justifyContent: "center",
                   flexWrap: "wrap", marginTop: "48px" }}
        >
          {["React", "Node.js", "MongoDB", "Express", "JavaScript"].map((tech) => (
            <span key={tech} style={{
              padding: "6px 16px", borderRadius: "20px",
              background: "rgba(129,140,248,0.1)",
              border: "1px solid rgba(129,140,248,0.3)",
              color: "#a5b4fc", fontSize: "13px", fontWeight: "500"
            }}>
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;