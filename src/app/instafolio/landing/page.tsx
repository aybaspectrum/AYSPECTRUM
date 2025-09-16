import React from "react";

export const metadata = {
  title: "InstaFolio | Lead Magnet",
  description: "How InstaFolio works and how to use it to capture leads.",
};

export default function InstaFolioLandingPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">InstaFolio</h1>
        <p className="mt-2 text-gray-300 max-w-3xl">
          A single source of truth for your portfolio—edit once, render natively (VersionN1), and embed anywhere (VersionKAZ).
          Use it as a lead magnet by driving visitors to a clear call-to-action and capturing interest.
        </p>
      </header>
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded border border-neutral-800 bg-[#101010] p-4">
          <h3 className="font-semibold">Edit</h3>
          <p className="mt-1 text-sm text-gray-300">Manage your data in a focused editor, save to JSON via a secure token.</p>
          <a href="/instafolio/edit" className="mt-3 inline-block text-cyan-300 hover:underline text-sm">Open Editor →</a>
        </div>
        <div className="rounded border border-neutral-800 bg-[#101010] p-4">
          <h3 className="font-semibold">VersionN1</h3>
          <p className="mt-1 text-sm text-gray-300">Native Next.js render with Spectrum-style sections and layout.</p>
          <a href="/instafolio/version-n1" className="mt-3 inline-block text-cyan-300 hover:underline text-sm">View VersionN1 →</a>
        </div>
        <div className="rounded border border-neutral-800 bg-[#101010] p-4">
          <h3 className="font-semibold">VersionKAZ</h3>
          <p className="mt-1 text-sm text-gray-300">Standalone animated HTML for embedding anywhere using an iframe.</p>
          <a href="/instafolio/version-kaz" className="mt-3 inline-block text-cyan-300 hover:underline text-sm">View VersionKAZ →</a>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold">How it works</h2>
        <ol className="mt-3 list-decimal pl-5 text-sm text-gray-300 space-y-2">
          <li>Go to <a className="text-cyan-300 hover:underline" href="/instafolio/edit">Edit</a> and update your hero, projects, experience, and contact details.</li>
          <li>Native render is available at <a className="text-cyan-300 hover:underline" href="/instafolio/version-n1">VersionN1</a>.</li>
          <li>Embed render is available at <a className="text-cyan-300 hover:underline" href="/instafolio/version-kaz">VersionKAZ</a> via an iframe.</li>
        </ol>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Lead Magnet</h2>
        <p className="mt-2 text-sm text-gray-300 max-w-3xl">
          Use InstaFolio to funnel traffic into a single high-intent action: contact or scheduling. Link VersionKAZ across your profiles and direct visitors to connect.
        </p>
        <div className="mt-4 flex gap-3 text-sm">
          <a href="#lead-contact" className="rounded-md bg-cyan-600 px-3 py-1.5 text-white hover:bg-cyan-500">Contact</a>
          <a href="/instafolio/version-kaz" className="rounded-md border border-gray-700 px-3 py-1.5 text-gray-200 hover:bg-[#1a1a1a]">See Demo</a>
        </div>
      </section>
      <section id="lead-contact" className="rounded border border-neutral-800 bg-[#101010] p-4">
        <h3 className="font-semibold">Get in touch</h3>
        <p className="mt-1 text-sm text-gray-300">Tell us a bit about your goals.</p>
        <ContactForm />
      </section>
    </div>
  );
}

function ContactForm() {
  async function action(formData: FormData) {
    "use server";
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };
    await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  }
  return (
    <form action={action} className="mt-3 grid gap-3 sm:grid-cols-2">
      <div>
        <label className="block text-xs text-gray-400">Name</label>
        <input name="name" className="mt-1 w-full rounded bg-neutral-800 px-3 py-2 text-sm ring-1 ring-neutral-700 outline-none focus:ring-cyan-600" />
      </div>
      <div>
        <label className="block text-xs text-gray-400">Email</label>
        <input name="email" type="email" className="mt-1 w-full rounded bg-neutral-800 px-3 py-2 text-sm ring-1 ring-neutral-700 outline-none focus:ring-cyan-600" />
      </div>
      <div className="sm:col-span-2">
        <label className="block text-xs text-gray-400">Message</label>
        <textarea name="message" rows={4} className="mt-1 w-full rounded bg-neutral-800 px-3 py-2 text-sm ring-1 ring-neutral-700 outline-none focus:ring-cyan-600" />
      </div>
      <div className="sm:col-span-2">
        <button className="rounded-md bg-cyan-600 px-3 py-2 text-sm font-medium hover:bg-cyan-500">Send</button>
      </div>
    </form>
  );
}
