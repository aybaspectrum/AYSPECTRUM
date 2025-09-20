"use client";
import React, { useEffect, useState, useRef } from "react";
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
  
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [serverHasToken, setServerHasToken] = useState<boolean | null>(null);
  const [compressedMode, setCompressedMode] = useState(false);
  const [rightRailScale, setRightRailScale] = useState(1);
  const [sidebarScale, setSidebarScale] = useState(1);
  const [showAvatars, setShowAvatars] = useState(true);
  const [debugMode, setDebugMode] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [sidebarClickOnly, setSidebarClickOnly] = useState(false);
  
  // Sidebar offset settings
  const [topOffset, setTopOffset] = useState(0);
  const [bottomOffset, setBottomOffset] = useState(0);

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
      setCompressedMode(localStorage.getItem("portfolioCompressedMode") === "1");
      setRightRailScale(Number(localStorage.getItem("rightRail.scale") || "1"));
      setSidebarScale(Number(localStorage.getItem("sidebar.scale") || "1"));
      setShowAvatars(localStorage.getItem("showAvatars") !== "false");
      setDebugMode(localStorage.getItem("debugMode") === "true");
      setSidebarPinned(localStorage.getItem("sidebar.settings.locked") !== "0");
      setSidebarClickOnly(localStorage.getItem("sidebar.clickOnly") === "true");
      setTopOffset(Number(localStorage.getItem("sidebar.topOffset") || "0"));
      setBottomOffset(Number(localStorage.getItem("sidebar.bottomOffset") || "0"));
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

  const saveCompressedMode = (value: boolean) => {
    setCompressedMode(value);
    try {
      localStorage.setItem("portfolioCompressedMode", value ? "1" : "0");
    } catch (e) {
      console.warn("Failed to save compressed mode:", e);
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

  const saveShowAvatars = (value: boolean) => {
    setShowAvatars(value);
    try {
      localStorage.setItem("showAvatars", value.toString());
    } catch (e) {
      console.warn("Failed to save show avatars setting:", e);
    }
  };

  const saveDebugMode = (value: boolean) => {
    setDebugMode(value);
    try {
      localStorage.setItem("debugMode", value.toString());
    } catch (e) {
      console.warn("Failed to save debug mode:", e);
    }
  };

  const saveTopOffset = (value: number) => {
    setTopOffset(value);
    try {
      localStorage.setItem("sidebar.topOffset", value.toString());
      window.dispatchEvent(new CustomEvent('sidebar:updateOffset', { detail: { top: value, bottom: bottomOffset } }));
    } catch (e) {
      console.warn("Failed to save top offset:", e);
    }
  };

  const saveBottomOffset = (value: number) => {
    setBottomOffset(value);
    try {
      localStorage.setItem("sidebar.bottomOffset", value.toString());
      window.dispatchEvent(new CustomEvent('sidebar:updateOffset', { detail: { top: topOffset, bottom: value } }));
    } catch (e) {
      console.warn("Failed to save bottom offset:", e);
    }
  };

  const resetAllSettings = () => {
    if (!confirm("Reset all settings to defaults? This cannot be undone.")) return;
    
    try {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("portfolioCompressedMode");
      localStorage.removeItem("rightRail.scale");
      localStorage.removeItem("sidebar.scale");
      localStorage.removeItem("showAvatars");
      localStorage.removeItem("debugMode");
      localStorage.removeItem("sidebar.settings.locked");
      localStorage.removeItem("sidebar.clickOnly");
      localStorage.removeItem("sidebar.topOffset");
      localStorage.removeItem("sidebar.bottomOffset");
      localStorage.removeItem("portfolio.collapsed.sections");
      
      // Reset state
      setToken("");
      setCompressedMode(false);
      setRightRailScale(1);
      setSidebarScale(1);
      setShowAvatars(true);
      setDebugMode(false);
      setSidebarPinned(false);
      setSidebarClickOnly(false);
      setTopOffset(0);
      setBottomOffset(0);
      
      window.location.reload(); // Ensure all components reset
    } catch (e) {
      console.warn("Failed to reset settings:", e);
    }
  };

  const exportSettings = () => {
    try {
      const settings = {
        adminToken: token,
        compressedMode,
        rightRailScale,
        sidebarScale,
        showAvatars,
        debugMode,
        sidebarPinned,
        sidebarClickOnly,
        topOffset,
        bottomOffset,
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
          if (typeof settings.compressedMode === "boolean") saveCompressedMode(settings.compressedMode);
          if (typeof settings.rightRailScale === "number") saveRightRailScale(settings.rightRailScale);
          if (typeof settings.sidebarScale === "number") saveSidebarScale(settings.sidebarScale);
          if (typeof settings.showAvatars === "boolean") saveShowAvatars(settings.showAvatars);
          if (typeof settings.debugMode === "boolean") saveDebugMode(settings.debugMode);
          if (typeof settings.sidebarPinned === "boolean") {
            setSidebarPinned(settings.sidebarPinned);
            localStorage.setItem("sidebar.settings.locked", settings.sidebarPinned ? "1" : "0");
          }
          if (typeof settings.sidebarClickOnly === "boolean") {
            setSidebarClickOnly(settings.sidebarClickOnly);
            localStorage.setItem("sidebar.clickOnly", settings.sidebarClickOnly ? "true" : "false");
          }
          if (typeof settings.topOffset === "number") saveTopOffset(settings.topOffset);
          if (typeof settings.bottomOffset === "number") saveBottomOffset(settings.bottomOffset);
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl w-full max-w-md max-h-[85vh] overflow-y-auto"
        role="dialog" 
        aria-modal="true"
        aria-labelledby="settings-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-neutral-800">
          <h2 id="settings-modal-title" className="text-sm font-semibold text-white flex items-center gap-1.5">
            <SettingsIcon className="h-3.5 w-3.5" />
            Settings
          </h2>
          <button
            ref={firstFocusableRef}
            onClick={onClose}
            className="p-1 hover:bg-neutral-800 rounded text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* General Settings */}
          <section>
            <h3 className="text-xs font-medium text-white mb-2 flex items-center gap-1.5">
              <Monitor className="h-3 w-3" />
              General
            </h3>
            
            <div className="space-y-2.5">
              {/* Compressed Mode */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs text-gray-200">Compact Layout</label>
                  <p className="text-[10px] text-gray-400">Dense spacing</p>
                </div>
                <button
                  onClick={() => saveCompressedMode(!compressedMode)}
                  className={`p-0.5 rounded transition-colors ${compressedMode ? 'text-blue-400' : 'text-gray-400'}`}
                  aria-label={compressedMode ? "Disable compact mode" : "Enable compact mode"}
                >
                  {compressedMode ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                </button>
              </div>

              {/* Right Rail Scale */}
              <div>
                <label className="text-xs text-gray-200 mb-1 block flex items-center gap-1">
                  <Sliders className="h-3 w-3" />
                  Scale: {rightRailScale}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={rightRailScale}
                  onChange={(e) => saveRightRailScale(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section>
            <h3 className="text-xs font-medium text-white mb-2 flex items-center gap-1.5">
              <Palette className="h-3 w-3" />
              Display
            </h3>
            
            <div className="space-y-2.5">
              {/* Show Avatars */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs text-gray-200">Avatars</label>
                  <p className="text-[10px] text-gray-400">Show profile images</p>
                </div>
                <button
                  onClick={() => saveShowAvatars(!showAvatars)}
                  className={`p-0.5 rounded transition-colors ${showAvatars ? 'text-blue-400' : 'text-gray-400'}`}
                  aria-label={showAvatars ? "Hide avatars" : "Show avatars"}
                >
                  {showAvatars ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                </button>
              </div>

              {/* Sidebar Scale */}
              <div>
                <label className="text-xs text-gray-200 mb-1 block flex items-center gap-1">
                  <Sliders className="h-3 w-3" />
                  Sidebar: {sidebarScale}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={sidebarScale}
                  onChange={(e) => saveSidebarScale(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Sidebar Pinned */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs text-gray-200">Pin Sidebar</label>
                  <p className="text-[10px] text-gray-400">Keep sidebar visible</p>
                </div>
                <button
                  onClick={toggleSidebarPin}
                  className={`p-0.5 rounded transition-colors ${sidebarPinned ? 'text-blue-400' : 'text-gray-400'}`}
                  aria-label={sidebarPinned ? "Unpin sidebar" : "Pin sidebar"}
                >
                  {sidebarPinned ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                </button>
              </div>

              {/* Sidebar Click Only */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs text-gray-200">Click to Show</label>
                  <p className="text-[10px] text-gray-400">Disable hover reveal</p>
                </div>
                <button
                  onClick={toggleSidebarClickOnly}
                  className={`p-0.5 rounded transition-colors ${sidebarClickOnly ? 'text-blue-400' : 'text-gray-400'}`}
                  aria-label={sidebarClickOnly ? "Enable hover" : "Disable hover"}
                >
                  {sidebarClickOnly ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                </button>
              </div>

              {/* Top Offset */}
              <div>
                <label className="text-xs text-gray-200 mb-1 block">Top Offset: {topOffset}px</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={topOffset}
                  onChange={(e) => saveTopOffset(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Bottom Offset */}
              <div>
                <label className="text-xs text-gray-200 mb-1 block">Bottom Offset: {bottomOffset}px</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={bottomOffset}
                  onChange={(e) => saveBottomOffset(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </section>

          {/* Security */}
          <section>
            <h3 className="text-xs font-medium text-white mb-2 flex items-center gap-1.5">
              <Shield className="h-3 w-3" />
              Security
            </h3>
            
            <div className="space-y-2.5">
              {/* Admin Token */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-gray-200">Token</label>
                  {serverHasToken !== null && (
                    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-medium ${
                      serverHasToken 
                        ? 'bg-green-900/30 text-green-300 ring-1 ring-green-700/60' 
                        : 'bg-yellow-900/30 text-yellow-300 ring-1 ring-yellow-700/60'
                    }`}>
                      {serverHasToken ? 'SET' : 'NOT SET'}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="relative flex-1">
                    <input
                      type={showToken ? "text" : "password"}
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      placeholder="Admin token"
                      className="w-full px-2 py-1.5 bg-neutral-800 border border-neutral-700 rounded text-xs focus:border-blue-500 focus:outline-none pr-7"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken(!showToken)}
                      className="absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-gray-200"
                      aria-label={showToken ? "Hide" : "Show"}
                    >
                      {showToken ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    </button>
                  </div>
                  <button
                    onClick={saveToken}
                    className="px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Advanced */}
          <section>
            <h3 className="text-xs font-medium text-white mb-2 flex items-center gap-1.5">
              <SettingsIcon className="h-3 w-3" />
              Advanced
            </h3>
            
            <div className="space-y-2.5">
              {/* Debug Mode */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs text-gray-200">Debug</label>
                  <p className="text-[10px] text-gray-400">Show debug info</p>
                </div>
                <button
                  onClick={() => saveDebugMode(!debugMode)}
                  className={`p-0.5 rounded transition-colors ${debugMode ? 'text-blue-400' : 'text-gray-400'}`}
                  aria-label={debugMode ? "Disable debug" : "Enable debug"}
                >
                  {debugMode ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
                </button>
              </div>

              {/* Import/Export */}
              <div className="flex gap-1.5">
                <button
                  onClick={exportSettings}
                  className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-gray-200 text-xs font-medium rounded transition-colors"
                >
                  <Download className="h-3 w-3" />
                  Export
                </button>
                <button
                  onClick={importSettings}
                  className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-gray-200 text-xs font-medium rounded transition-colors"
                >
                  <Upload className="h-3 w-3" />
                  Import
                </button>
              </div>

              {/* Reset All */}
              <button
                onClick={resetAllSettings}
                className="w-full flex items-center justify-center gap-1 px-2 py-1.5 bg-red-900/20 hover:bg-red-900/30 border border-red-700/40 text-red-300 text-xs font-medium rounded transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Reset All
              </button>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-800 p-3 flex justify-end">
          <button
            ref={lastFocusableRef}
            onClick={onClose}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
          >
            Done
          </button>
        </div>
      </div>

      {/* Custom styles for slider */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 1px solid #1f2937;
        }
        
        .slider::-moz-range-thumb {
          height: 12px;
          width: 12px;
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
}