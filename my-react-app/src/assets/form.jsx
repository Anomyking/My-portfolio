import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import UnicornScene from "unicornstudio-react";

// ─────────────────────────────────────────────────────────────────────────────
//  EmailJS Setup Guide (one-time, ~3 min):
//  1. Create a free account at https://www.emailjs.com
//  2. Add a Gmail service → copy its Service ID into SERVICE_ID below
//  3. Create a template with variables {{from_name}}, {{from_email}},
//     {{message}} and set "To Email" to aiensleyshield@gmail.com
//     Copy the Template ID into TEMPLATE_ID below
//  4. Go to Account → Public Key and paste it into PUBLIC_KEY below
// ─────────────────────────────────────────────────────────────────────────────
const SERVICE_ID  = "service_yw4l3nx";   // ← replace
const TEMPLATE_ID = "template_b9ncptq"; // ← replace
const PUBLIC_KEY  = "D_OWneK-qeiJjF7aW";  // ← replace

function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [fields, setFields] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: fields.name,
          from_email: fields.email,
          message: fields.message,
        },
        PUBLIC_KEY
      );
      setStatus("success");
      setFields({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section className="form-section">
      {/* ── Animated background ── */}
      <div className="form-bg" aria-hidden="true">
        <UnicornScene
          projectId="dHNEAjCTERV4sra2AxHl"
          width="1440px"
          height="900px"
          scale={1}
          dpi={1.5}
          sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.11/dist/unicornStudio.umd.js"
        />
      </div>

      {/* ── Glass card ── */}
      <div className="form-card">
        <h2 className="form-heading">Get Started Here</h2>

        <form ref={formRef} onSubmit={handleSubmit} className="form-body" noValidate>
          <div className="form-group">
            <input
              id="form-name"
              type="text"
              name="name"
              placeholder="Name"
              value={fields.name}
              onChange={handleChange}
              className="form-input"
              required
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <input
              id="form-email"
              type="email"
              name="email"
              placeholder="Email"
              value={fields.email}
              onChange={handleChange}
              className="form-input"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <textarea
              id="form-message"
              name="message"
              placeholder="Project Description"
              value={fields.message}
              onChange={handleChange}
              className="form-input form-textarea"
              required
              rows={4}
            />
          </div>

          <button
            id="form-submit"
            type="submit"
            className={`form-submit ${status === "sending" ? "form-submit--sending" : ""}`}
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>

          {status === "success" && (
            <p className="form-feedback form-feedback--success">
              ✓ Message sent! I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="form-feedback form-feedback--error">
              ✕ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
