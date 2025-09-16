"use client";
import React, { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-3">
      <div className="grid gap-2">
        <label className="text-sm text-gray-300">Your Name</label>
        <input
          className="rounded-md border border-gray-700 bg-[#141414] px-3 py-2 text-gray-100"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm text-gray-300">Your Email</label>
        <input
          type="email"
          className="rounded-md border border-gray-700 bg-[#141414] px-3 py-2 text-gray-100"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <label className="text-sm text-gray-300">Your Message</label>
        <textarea
          className="rounded-md border border-gray-700 bg-[#141414] px-3 py-2 text-gray-100"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="px-4 py-2 rounded-md bg-spectrum-gradient text-white shadow-md disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : status === "sent" ? "Sent ✓" : "Send Message"}
        </button>
        {status === "error" && <span className="text-sm text-red-400">Failed. Try again.</span>}
      </div>
    </form>
  );
}

export default ContactForm;
