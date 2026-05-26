import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // EmailJS ya backend sathe connect kari shakay
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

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
        Get In Touch 📬
      </motion.h2>
      <p style={{ textAlign: "center", color: "rgba(255,255,255,0.4)",
                  marginBottom: "60px" }}>
        I'm open to opportunities and collaborations!
      </p>

      <div style={{
        maxWidth: "800px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px"
      }}>

        {/* Left — Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3 style={{ color: "white", fontSize: "22px",
                       marginBottom: "32px" }}>
            Let's talk 💬
          </h3>

          {[
            { icon: "📧", label: "Email", value: "shetafreya@email.com",
              href: "mailto:shetafreya@email.com" },
            { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/FreyaSheta",
              href: "https://www.linkedin.com/in/freya-sheta-65a57131a/" },
            { icon: "🐙", label: "GitHub", value: "github.com/ShetaFreya",
              href: "https://github.com/shetafreya" },
          ].map((item) => (
            <a key={item.label} href={item.href}
              target="_blank" rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              <motion.div
                whileHover={{ x: 8 }}
                style={{
                  display: "flex", alignItems: "center",
                  gap: "16px", padding: "16px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", marginBottom: "16px"
                }}
              >
                <span style={{ fontSize: "24px" }}>{item.icon}</span>
                <div>
                  <div style={{ color: "rgba(255,255,255,0.4)",
                                 fontSize: "12px" }}>
                    {item.label}
                  </div>
                  <div style={{ color: "#818cf8", fontSize: "14px",
                                 fontWeight: "500" }}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            </a>
          ))}
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <form onSubmit={handleSubmit}>
            {["name", "email", "message"].map((field) => (
              <div key={field} style={{ marginBottom: "16px" }}>
                <label style={{ color: "rgba(255,255,255,0.5)",
                                 fontSize: "13px", display: "block",
                                 marginBottom: "6px", textTransform: "capitalize" }}>
                  {field}
                </label>
                {field === "message" ? (
                  <textarea
                    rows={5}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    placeholder={`Your ${field}...`}
                    style={{
                      width: "100%", padding: "12px 16px",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px", color: "white",
                      fontSize: "14px", resize: "vertical",
                      outline: "none", boxSizing: "border-box",
                      fontFamily: "sans-serif"
                    }}
                  />
                ) : (
                  <input
                    type={field === "email" ? "email" : "text"}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    placeholder={`Your ${field}...`}
                    style={{
                      width: "100%", padding: "12px 16px",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px", color: "white",
                      fontSize: "14px", outline: "none",
                      boxSizing: "border-box"
                    }}
                  />
                )}
              </div>
            ))}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%", padding: "14px",
                background: sent
                  ? "linear-gradient(45deg,#22c55e,#16a34a)"
                  : "linear-gradient(45deg,#4F46E5,#9333EA)",
                border: "none", borderRadius: "12px",
                color: "white", fontSize: "16px",
                fontWeight: "600", cursor: "pointer"
              }}
            >
              {sent ? "✅ Message Sent!" : "Send Message 🚀"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;