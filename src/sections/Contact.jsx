import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import profile from "../data/profile.json";
import { confetti } from "../utils";

const EMOJI = {
  github: "https://cdn-icons-png.flaticon.com/256/25/25231.png",
  linkedin:
    "https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdjk4Mi1kMS0xMC5wbmc.png",
  x: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE_nf6_Ass1Kd9-IwOipb3pQJM4-bNlBGc6pxFMT0R0v7uhl1g6mR1yg8y&s=10",
  mail: "https://i.pinimg.com/474x/e1/98/9c/e1989c3fece726e382ac1c78256c9b84.jpg",
};
const EMPTY = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const btn = e.currentTarget.querySelector("button[type=submit]");
    setBusy(true);
    setError("");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || "Not provided",
          message: form.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      setSent(true);
      setForm(EMPTY);
      if (btn) confetti(btn);
      setTimeout(() => setSent(false), 3000);
    } catch (err) {
      console.error("Email sending failed", err);
      setError(`Couldn't send: ${err?.text || "unknown error"}`);
    } finally {
      setBusy(false);
    }
  }

  const href = (s) =>
    s.icon === "mail" && !s.url.startsWith("mailto:")
      ? `mailto:${s.url}`
      : s.url;

  return (
    <section className="sec" id="contact">
      <div className="sn cv">06 — let's discuss</div>
      <h2>
        My <span className="mk">Contacts.</span>
      </h2>
      <div className="ct">
        <div>
          <p className="sub">
            Open to freelance work, internships and interesting problems. Reach
            out directly or drop a message.
          </p>
          {profile.socials.map((s) => (
            <a
              key={s.name}
              className="lk"
              href={href(s)}
              target={s.icon === "mail" ? undefined : "_blank"}
              rel="noreferrer"
            >
              <img src={EMOJI[s.icon]} width="30" height="30"></img>
              {s.name}
            </a>
          ))}
        </div>

        <form className="fm" onSubmit={onSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={onChange}
            placeholder="Your name"
          />
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={onChange}
            placeholder="you@example.com"
          />
          <label htmlFor="phone">
            Phone <span>(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={onChange}
            placeholder="+91 XXXXX XXXXX"
          />
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={onChange}
            placeholder="What are you building?"
          />
          <button type="submit" className="cta" disabled={busy}>
            {sent ? "Message sent ✓" : busy ? "Sending…" : "Send Message ✈️"}
          </button>
          {error && <p className="err">{error}</p>}
        </form>
      </div>
    </section>
  );
}
