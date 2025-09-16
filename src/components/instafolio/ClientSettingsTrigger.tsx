"use client";
import { Wrench } from "lucide-react";
import React from "react";

export function ClientSettingsTrigger() {
  return (
    <div className="sticky top-0 z-30 flex justify-end pb-2">
      <button
        type="button"
        onClick={() => { window.dispatchEvent(new CustomEvent('sidebar:openSettings')); }}
        className="inline-flex items-center justify-center rounded-md bg-neutral-800/70 hover:bg-neutral-700/70 text-gray-200 h-8 w-8"
        title="Sidebar Settings"
        aria-label="Sidebar Settings"
      >
        <Wrench className="h-4 w-4" />
      </button>
    </div>
  );
}
