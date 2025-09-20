"use client";
import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { 
  X, 
  Monitor, 
  Palette, 
  Shield,
  Settings as SettingsIcon, 
  Download, 
  Upload, 
  RotateCcw,
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
  Sliders
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);
  const lastFocusableRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [serverHasToken, setServerHasToken] = useState<boolean | null>(null);
  const [rightRailScale, setRightRailScale] = useState(1);
  const [sidebarScale, setSidebarScale] = useState(1);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [sidebarClickOnly, setSidebarClickOnly] = useState(false);

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Focus management for accessibility
  useEffect(() => {
    if (!isOpen) return;

    // Focus the modal when it opens
    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements && focusableElements.length > 0) {
      (focusableElements[0] as HTMLElement).focus();
    }

    // Handle Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Handle Tab key for focus trapping
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleTab);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleTab);
    };
  }, [isOpen, onClose]);

  // Load settings on mount
  useEffect(() => {
    if (!isOpen) return;
    
    try {
      setToken(localStorage.getItem("adminToken") || "");
      setRightRailScale(Number(localStorage.getItem("rightRail.scale") || "1"));
      setSidebarScale(Number(localStorage.getItem("sidebar.scale") || "1"));
      setSidebarPinned(localStorage.getItem("sidebar.settings.locked") !== "0");
      setSidebarClickOnly(localStorage.getItem("sidebar.clickOnly") === "true");
    } catch (e) {
      console.warn("Failed to load settings from localStorage:", e);
    }

    // Check server token status
    fetch("/api/admin-token", { cache: "no-store" })
      .then(r => r.json())
      .then(j => setServerHasToken(Boolean(j?.set)))
      .catch(() => setServerHasToken(null));
  }, [isOpen]);

  // Save settings handlers
  const saveToken = () => {
    try {
      localStorage.setItem("adminToken", token);
    } catch (e) {
      console.warn("Failed to save token:", e);
    }
  };

  const saveRightRailScale = (value: number) => {
    setRightRailScale(value);
    try {
      localStorage.setItem("rightRail.scale", value.toString());
      window.dispatchEvent(new CustomEvent('rightRail:scale', { detail: { value } }));
    } catch (e) {
      console.warn("Failed to save right rail scale:", e);
    }
  };

  const saveSidebarScale = (value: number) => {
    setSidebarScale(value);
    try {
      localStorage.setItem("sidebar.scale", value.toString());
      window.dispatchEvent(new CustomEvent('sidebar:scale', { detail: { value } }));
    } catch (e) {
      console.warn("Failed to save sidebar scale:", e);
    }
  };

  const toggleSidebarPin = () => {
    const newValue = !sidebarPinned;
    setSidebarPinned(newValue);
    try {
      localStorage.setItem("sidebar.settings.locked", newValue ? "1" : "0");
      window.dispatchEvent(new CustomEvent('sidebar:togglePin'));
    } catch (e) {
      console.warn("Failed to save sidebar pin state:", e);
    }
  };

  const toggleSidebarClickOnly = () => {
    const newValue = !sidebarClickOnly;
    setSidebarClickOnly(newValue);
    try {
      localStorage.setItem("sidebar.clickOnly", newValue ? "true" : "false");
      window.dispatchEvent(new CustomEvent('sidebar:toggleAutohide'));
    } catch (e) {
      console.warn("Failed to save sidebar click only state:", e);
    }
  };

  const resetAllSettings = () => {
    if (!confirm("Reset all settings to defaults? This cannot be undone.")) return;
    
    try {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("rightRail.scale");
      localStorage.removeItem("sidebar.scale");
      localStorage.removeItem("sidebar.settings.locked");
      localStorage.removeItem("sidebar.clickOnly");
      localStorage.removeItem("portfolio.collapsed.sections");
      
      // Reset state
      setToken("");
      setRightRailScale(1);
      setSidebarScale(1);
      setSidebarPinned(false);
      setSidebarClickOnly(false);
      
      window.location.reload(); // Ensure all components reset
    } catch (e) {
      console.warn("Failed to reset settings:", e);
    }
  };

  const exportSettings = () => {
    try {
      const settings = {
        adminToken: token,
        rightRailScale,
        sidebarScale,
        sidebarPinned,
        sidebarClickOnly,
        collapsedSections: localStorage.getItem("portfolio.collapsed.sections")
      };
      
      const blob = new Blob([JSON.stringify(settings, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "instafolio-settings.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert("Failed to export settings: " + e);
    }
  };

  const importSettings = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const settings = JSON.parse(e.target?.result as string);
          
          if (settings.adminToken) setToken(settings.adminToken);
          if (typeof settings.rightRailScale === "number") saveRightRailScale(settings.rightRailScale);
          if (typeof settings.sidebarScale === "number") saveSidebarScale(settings.sidebarScale);
          if (typeof settings.sidebarPinned === "boolean") {
            setSidebarPinned(settings.sidebarPinned);
            localStorage.setItem("sidebar.settings.locked", settings.sidebarPinned ? "1" : "0");
          }
          if (typeof settings.sidebarClickOnly === "boolean") {
            setSidebarClickOnly(settings.sidebarClickOnly);
            localStorage.setItem("sidebar.clickOnly", settings.sidebarClickOnly ? "true" : "false");
          }
          if (settings.collapsedSections) {
            localStorage.setItem("portfolio.collapsed.sections", settings.collapsedSections);
          }
          
          alert("Settings imported successfully!");
        } catch (e) {
          alert("Failed to import settings: Invalid file format");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/20 p-4" style={{ zIndex: 99999 }}>
      <div 
        ref={modalRef}
        className="bg-neutral-900 border border-neutral-800 rounded-md shadow-xl w-full max-w-xs max-h-[90vh] overflow-y-auto mx-auto"
        role="dialog" 
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        style={{ position: 'relative', zIndex: 100000 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-2 border-b border-neutral-800">
          <h2 id="settings-modal-title" className="text-xs font-medium text-white flex items-center gap-1">
            <SettingsIcon className="h-3 w-3" />
            Settings
          </h2>
          <button
            ref={firstFocusableRef}
            onClick={onClose}
            className="p-0.5 hover:bg-neutral-800 rounded text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-3 w-3" />
          </button>
        </div>

        <div className="p-2.5 space-y-3">
          {/* Scale Controls */}
          <section>
            <div className="grid grid-cols-2 gap-3">
              {/* Sidebar Scale */}
              <div>
                <label className="text-[10px] text-gray-200 mb-0.5 flex items-center gap-1">
                  <Sliders className="h-2.5 w-2.5" />
                  Sidebar: {sidebarScale}x
                </label>
                <input
                  type="range"
                  min="1"
                  max="2"
                  step="0.1"
                  value={sidebarScale}
                  onChange={(e) => saveSidebarScale(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
              
              {/* Right Rail Scale */}
              <div>
                <label className="text-[10px] text-gray-200 mb-0.5 flex items-center gap-1">
                  <Sliders className="h-2.5 w-2.5" />
                  Right SideRail: {rightRailScale}x
                </label>
                <input
                  type="range"
                  min="1"
                  max="1.5"
                  step="0.1"
                  value={rightRailScale}
                  onChange={(e) => saveRightRailScale(Number(e.target.value))}
                  className="w-full h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </section>

          {/* Interface */}
          <section>
            <div className="space-y-1.5">
              {/* Interface Controls Group */}
              <div className="bg-neutral-800/30 rounded p-1.5 space-y-1">
                {/* Sidebar Pinned */}
                <div className="flex items-center justify-between">
                  <label className="text-[9px] text-gray-200">Pin Sidebar</label>
                  <button
                    onClick={toggleSidebarPin}
                    className={`p-0.5 rounded transition-colors ${sidebarPinned ? 'text-blue-400' : 'text-gray-400'}`}
                    aria-label={sidebarPinned ? "Unpin sidebar" : "Pin sidebar"}
                  >
                    {sidebarPinned ? <ToggleRight className="h-2.5 w-2.5" /> : <ToggleLeft className="h-2.5 w-2.5" />}
                  </button>
                </div>

                {/* Sidebar Click Only */}
                <div className="flex items-center justify-between">
                  <label className="text-[9px] text-gray-200">AutoHide</label>
                  <button
                    onClick={toggleSidebarClickOnly}
                    className={`p-0.5 rounded transition-colors ${sidebarClickOnly ? 'text-blue-400' : 'text-gray-400'}`}
                    aria-label={sidebarClickOnly ? "Enable hover" : "Disable hover"}
                  >
                    {sidebarClickOnly ? <ToggleRight className="h-2.5 w-2.5" /> : <ToggleLeft className="h-2.5 w-2.5" />}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section>
            <h3 className="text-[10px] font-medium text-white mb-1.5 flex items-center gap-1">
              <Shield className="h-2.5 w-2.5" />
              Security
            </h3>
            
            <div className="space-y-1.5">
              {/* Admin Token */}
              <div>
                <div className="flex items-center gap-2">
                  <label className="text-[10px] text-gray-200 whitespace-nowrap">Token</label>
                  <div className="relative flex-1 max-w-[120px]">
                    <input
                      type={showToken ? "text" : "password"}
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      placeholder="Admin token"
                      className="w-full px-1.5 py-1 bg-neutral-800 border border-neutral-700 rounded text-[10px] focus:border-blue-500 focus:outline-none pr-5"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken(!showToken)}
                      className="absolute inset-y-0 right-1 flex items-center text-gray-400 hover:text-gray-200"
                      aria-label={showToken ? "Hide" : "Show"}
                    >
                      {showToken ? <EyeOff className="h-2.5 w-2.5" /> : <Eye className="h-2.5 w-2.5" />}
                    </button>
                  </div>
                  <button
                    onClick={saveToken}
                    className="px-1.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[9px] font-medium rounded transition-colors whitespace-nowrap"
                  >
                    Save
                  </button>
                  {serverHasToken !== null && (
                    <span className={`inline-flex items-center rounded px-1 py-0.5 text-[8px] font-medium whitespace-nowrap ${
                      serverHasToken 
                        ? 'bg-green-900/30 text-green-300 ring-1 ring-green-700/60' 
                        : 'bg-yellow-900/30 text-yellow-300 ring-1 ring-yellow-700/60'
                    }`}>
                      {serverHasToken ? 'SET' : 'NOT SET'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Advanced */}
          <section>
            <h3 className="text-[10px] font-medium text-white mb-1.5 flex items-center gap-1">
              <SettingsIcon className="h-2.5 w-2.5" />
              Advanced
            </h3>
            
            <div className="space-y-1.5">
              {/* Import/Export/Reset */}
              <div className="flex gap-1">
                <button
                  onClick={exportSettings}
                  className="flex-1 flex items-center justify-center gap-0.5 px-1.5 py-1 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-gray-200 text-[9px] font-medium rounded transition-colors"
                >
                  <Download className="h-2 w-2" />
                  Export
                </button>
                <button
                  onClick={importSettings}
                  className="flex-1 flex items-center justify-center gap-0.5 px-1.5 py-1 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-gray-200 text-[9px] font-medium rounded transition-colors"
                >
                  <Upload className="h-2 w-2" />
                  Import
                </button>
                <button
                  onClick={resetAllSettings}
                  className="flex-1 flex items-center justify-center gap-0.5 px-1.5 py-1 bg-red-900/20 hover:bg-red-900/30 border border-red-700/40 text-red-300 text-[9px] font-medium rounded transition-colors"
                >
                  <RotateCcw className="h-2 w-2" />
                  Reset All
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-800 p-2 flex justify-end">
          <button
            ref={lastFocusableRef}
            onClick={onClose}
            className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
          >
            Done
          </button>
        </div>
      </div>

      {/* Custom styles for slider */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 8px;
          width: 8px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 1px solid #1f2937;
        }
        
        .slider::-moz-range-thumb {
          height: 8px;
          width: 8px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 1px solid #1f2937;
        }

        @media (max-width: 640px) {
          .bg-neutral-900 {
            margin: 0.5rem;
            max-height: calc(100vh - 1rem);
          }
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, document.body);
}