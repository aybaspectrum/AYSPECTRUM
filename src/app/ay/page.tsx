import React from "react";

export const metadata = {
  title: "AY | Embedded Portfolio",
  description: "Embedded version of aybaspectrum.github.io",
};

export default function AYEmbeddedPage() {
  return (
    <div className="w-full" style={{ height: "calc(100vh - 90px - 36px)" }}>
      <div className="h-full w-full bg-black/60">
        <div className="px-3 py-2 text-[11px] text-gray-400">
          If the embedded page doesn't load,
          <a
            href="https://aybaspectrum.github.io/"
            target="_blank"
            rel="noreferrer"
            className="ml-1 text-cyan-400 hover:underline"
          >
            open it in a new tab
          </a>
          .
        </div>
        <iframe
          src="https://aybaspectrum.github.io/"
          title="AY Portfolio"
          className="h-[calc(100%-32px)] w-full"
          style={{ border: "0" }}
          loading="lazy"
        />
      </div>
    </div>
  );
}
