"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Wrench, Save, ChevronDown, ChevronUp } from "lucide-react";
import { SettingsModal } from "./SettingsModal";
import { useCollapsedSections } from "@/components/providers/CollapsedSectionsProvider";

// Reusable icon button
function IconBtn({ title, onClick, children, variant = "default" }: { 
  title: string; 
  onClick?: () => void; 
  children: React.ReactNode;
  variant?: "default" | "primary" | "success";
}) {
  const baseClasses = "relative inline-flex h-6 w-6 items-center justify-center rounded-md transition";
  const variantClasses = {
    default: "text-gray-300 hover:bg-white/10 hover:text-white",
    primary: "text-blue-400 hover:bg-blue-500/10 hover:text-blue-300",
    success: "text-green-400 hover:bg-green-500/10 hover:text-green-300"
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {children}
    </button>
  );
}

export function HeaderControls() {
  const pathname = usePathname();
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  
  const { toggleExpandCollapseAll, allExpanded } = useCollapsedSections();

  // Check if we're on the edit page
  const isEditPage = pathname?.includes('/edit') || pathname?.includes('/admin');

  return (
    <>
      <div className="flex items-center gap-[3px] pl-2">
        {/* Unified Settings Modal */}
        <IconBtn 
          title="Settings" 
          onClick={() => setShowSettingsModal(true)}
          variant="default"
        >
          <Wrench className="h-3.5 w-3.5" />
        </IconBtn>

        {/* Edit Page Only Controls */}
        {isEditPage && (
          <>
            {/* Expand/Collapse All Button */}
            <IconBtn 
              title={allExpanded ? 'Collapse All Sections' : 'Expand All Sections'} 
              onClick={toggleExpandCollapseAll}
              variant="primary"
            >
              {allExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </IconBtn>
          </>
        )}
      </div>

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={showSettingsModal} 
        onClose={() => setShowSettingsModal(false)} 
      />
    </>
  );
}
