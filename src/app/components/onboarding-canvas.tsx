"use client";


import { useRef, useState, useEffect } from "react";
import { client } from "@/lib/client";
import ParallaxHero from "./parallax-hero";

interface Node {
  id: string;
  text: string;
  type?: string;
}

export default function OnboardingCanvas() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Typewriter effect for the main heading
  const fullText = "Start Your Map";
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    setTyped("");
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, []);


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;
    try {
      if (!client.node?.create?.$post) throw new Error("API not available");
      const response = await client.node.create.$post({ text: value });
      const node = await response.json();
      setNodes((prev) => [
        ...prev,
        { id: node.id.toString(), text: node.text, type: node.type ?? undefined }
      ]);
    } catch {
      // Optionally handle error (show toast, etc.)
    }
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center w-full mt-8 mb-2">
        <h1
          className="text-4xl font-bold mb-2 text-center doto-typewriter"
          style={{ fontFamily: 'Doto, sans-serif', fontWeight: 700, letterSpacing: '0.01em' }}
        >
          {typed}
          <span className="inline-block w-2 h-7 align-middle bg-white ml-1 animate-pulse" style={{ verticalAlign: 'middle' }} />
        </h1>
      </div>
      <ParallaxHero>
        <h2 className="text-xl text-gray-400 mb-6 text-center" style={{ fontFamily: 'Doto, sans-serif', fontWeight: 400 }}>
          Begin with something you&apos;re good at.
        </h2>
        <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col items-center gap-4">
          <input
            ref={inputRef}
            autoFocus
            className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-zinc-900 text-white text-lg focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
            placeholder="Type here..."
            value={input}
            onChange={e => setInput(e.target.value)}
          />
        </form>
        <div className="mt-10 flex flex-wrap gap-4 justify-center w-full">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-fuchsia-500 text-white font-semibold shadow-md text-lg animate-fade-in"
            >
              {node.text}
            </div>
          ))}
        </div>
      </ParallaxHero>
    </>
  );
}
