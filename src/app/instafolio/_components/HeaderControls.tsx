"use client";
import React, { useEffect, useState } from "react";
import { Wrench, Settings, Maximize2, Minimize2, Brain, Eye, EyeOff } from "lucide-react";

// Reusable icon button
function IconBtn({ title, onClick, children }: { title: string; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
  className="relative inline-flex h-6 w-6 items-center justify-center rounded-md text-gray-300 hover:bg-white/10 hover:text-white transition"
    >
      {children}
    </button>
  );
}

export function HeaderControls() {
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [serverHasToken, setServerHasToken] = useState<boolean | null>(null);
  const [compressed, setCompressed] = useState<boolean>(false);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<any>(null);

  // Load persisted UI prefs
  useEffect(() => {
    try {
      setToken(localStorage.getItem("adminToken") || "");
      setCompressed(localStorage.getItem("portfolioCompressedMode") === "1");
    } catch {}
    fetch("/api/admin-token", { cache: "no-store" })
      .then(r => r.json())
      .then(j => setServerHasToken(Boolean(j?.set)))
      .catch(() => setServerHasToken(null));
  }, []);

  // Optionally fetch current portfolio data for save (only if page needs editing context)
  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then(r => r.json())
      .then(j => setData(j))
      .catch(() => {});
  }, []);

  const toggleCompressed = () => {
    setCompressed(c => {
      const nv = !c; try { localStorage.setItem("portfolioCompressedMode", nv ? "1" : "0"); } catch {}
      return nv;
    });
  };

  async function onSave() {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(`Save failed: ${res.status} ${err?.error || ""}`);
      } else {
        alert("Saved!");
      }
    } catch {
      alert("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  return (
  <div className="flex items-center gap-[3px] pl-2">
      {/* Sidebar Settings */}
      <IconBtn title="Sidebar Settings" onClick={() => window.dispatchEvent(new CustomEvent('sidebar:openSettings'))}>
  <Wrench className="h-3.5 w-3.5" />
      </IconBtn>
      {/* Token popover */}
      <div className="relative group">
        <IconBtn title="Set Token" onClick={() => setShowToken(v => !v)}>
          <Settings className="h-3.5 w-3.5" />
        </IconBtn>
        {showToken && (
          <div className="absolute right-0 top-9 z-50 w-[300px] rounded-md border border-neutral-800 bg-[#0f0f0f] p-3 text-xs shadow-xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-semibold text-gray-200">Token Settings</span>
              {serverHasToken !== null && (
                <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] ${serverHasToken ? 'bg-green-900/30 text-green-300 ring-1 ring-green-700/60' : 'bg-yellow-900/30 text-yellow-300 ring-1 ring-yellow-700/60'}`}> {serverHasToken ? 'Server: SET' : 'Server: NOT SET'} </span>
              )}
            </div>
            <label className="block text-[11px] text-gray-400">Admin token</label>
            <div className="relative mt-1">
              <input
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={e => { setToken(e.target.value); try { localStorage.setItem('adminToken', e.target.value); } catch {} }}
                className="w-full rounded-md border border-neutral-700 bg-neutral-900 px-2 py-1 text-[11px] focus:border-cyan-600 focus:outline-none"
                placeholder="Enter admin token"
              />
              <button type="button" onClick={() => setShowToken(v => !v)} className="absolute inset-y-0 right-1 flex items-center text-gray-400 hover:text-gray-200">
                {showToken ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Density toggle */}
      <IconBtn title={compressed ? 'Expanded layout' : 'Compressed layout'} onClick={toggleCompressed}>
  {compressed ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
      </IconBtn>
      {/* Save */}
      <IconBtn title={saving ? 'Saving…' : 'Save'} onClick={onSave}>
  <Brain className="h-3.5 w-3.5" />
      </IconBtn>
    </div>
  );
}
