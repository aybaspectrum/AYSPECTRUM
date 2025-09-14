"use client";
import React from "react";

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      setStatus("sending");
      const res = await fetch("/api/spectrumv/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-3 rounded-md border border-gray-800/60 bg-neutral-950/60 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Name<input name="name" required className="mt-1 w-full rounded bg-neutral-900 px-3 py-2 border border-gray-800/60" /></label>
        <label className="text-sm">Email<input type="email" name="email" required className="mt-1 w-full rounded bg-neutral-900 px-3 py-2 border border-gray-800/60" /></label>
      </div>
      <label className="text-sm block">Company<input name="company" className="mt-1 w-full rounded bg-neutral-900 px-3 py-2 border border-gray-800/60" /></label>
      <label className="text-sm block">Message<textarea name="message" required rows={5} className="mt-1 w-full rounded bg-neutral-900 px-3 py-2 border border-gray-800/60" /></label>
      <button disabled={status === "sending"} className="px-4 py-2 rounded-md bg-spectrum-gradient text-white shadow-spectrum-glow disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      {status === "sent" ? <div className="text-sm text-emerald-400">Thanks! We’ll get back to you.</div> : null}
      {status === "error" ? <div className="text-sm text-red-400">Something went wrong. Please try again.</div> : null}
    </form>
  );
}

export default ContactForm;
