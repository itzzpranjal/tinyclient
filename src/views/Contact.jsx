import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const contactChannels = [
  { label: "Support", detail: "support@violetverse.io" },
  { label: "Partnerships", detail: "partners@violetverse.io" },
  { label: "Press", detail: "press@violetverse.io" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Name, email and message are required");
      return;
    }

    setSending(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/contact`, form, {
        headers: { "Content-Type": "application/json" },
      });

      if (res?.data?.success) {
        toast.success("Message sent — thank you!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error(res?.data?.message || "Failed to send message");
      }
    } catch (err) {
      console.error("Contact error:", err?.response?.data || err.message);
      toast.error(err?.response?.data?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050014] text-white py-16 px-6">
      <div className="max-w-5xl mx-auto glass-sheen rounded-[40px] grid md:grid-cols-2 overflow-hidden">
        <div className="p-10 space-y-6 border-r border-white/5">
          <p className="uppercase text-xs tracking-[0.6em] text-violet-200">Signal us</p>
          <h1 className="text-4xl font-black leading-tight">Send a pulse to VioletVerse HQ</h1>
          <p className="text-violet-100">
            Whether you have feedback, want to showcase a collab, or just feel like saying hi, we read every note.
          </p>

          <div className="space-y-3">
            {contactChannels.map((channel) => (
              <div key={channel.label} className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.4em] text-violet-200">{channel.label}</span>
                <a href={`mailto:${channel.detail}`} className="text-white font-semibold hover:underline">
                  {channel.detail}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="p-10 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your name"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-violet-300"
            />
            <input
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="Your email"
              type="email"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-violet-300"
            />
            <input
              name="subject"
              value={form.subject}
              onChange={onChange}
              placeholder="Subject (optional)"
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-violet-300"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Your message"
              rows={6}
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-4 py-3 resize-none focus:outline-none focus:border-violet-300"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={submit}
              disabled={sending}
              className="accent-gradient text-white px-6 py-3 rounded-full font-semibold hover:scale-[1.02] disabled:opacity-50"
              type="button"
            >
              {sending ? "Sending..." : "Send message"}
            </button>
            <button
              onClick={() => setForm({ name: "", email: "", subject: "", message: "" })}
              className="border border-white/20 px-5 py-3 rounded-full text-sm text-violet-100 hover:bg-white/10"
              type="button"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
