"use client";
import { useContext } from "react";
import { createContext, useState, ReactNode } from "react";

interface CollapsedSectionsContextType {
  toggleExpandCollapseAll: () => void;
  allExpanded: boolean;
  setAllExpanded: (expanded: boolean) => void;
  isCollapsed: (id: string) => boolean;
  toggleCollapsed: (id: string) => void;
  collapsedSections: Set<string>;
}

const CollapsedSectionsContext = createContext<CollapsedSectionsContextType | undefined>(undefined);

export function CollapsedSectionsProvider({ children }: { children: ReactNode }) {
  const [allExpanded, setAllExpanded] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const toggleExpandCollapseAll = () => {
    const newExpanded = !allExpanded;
    setAllExpanded(newExpanded);
    
    if (newExpanded) {
      setCollapsedSections(new Set()); // Clear all collapsed sections
    } else {
      // Collapse all known sections
      setCollapsedSections(new Set(['hero', 'about', 'stats', 'embed', 'contact', 'projects', 'experiences', 'education', 'skills']));
    }
    
    // Dispatch custom event to notify all collapsible components
    window.dispatchEvent(new CustomEvent('portfolio:expandCollapse', { 
      detail: { expanded: newExpanded } 
    }));
  };

  const isCollapsed = (id: string) => collapsedSections.has(id);
  
  const toggleCollapsed = (id: string) => {
    setCollapsedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <CollapsedSectionsContext.Provider value={{ 
      toggleExpandCollapseAll, 
      allExpanded, 
      setAllExpanded,
      isCollapsed,
      toggleCollapsed,
      collapsedSections
    }}>
      {children}
    </CollapsedSectionsContext.Provider>
  );
}

export function useCollapsedSections() {
  const context = useContext(CollapsedSectionsContext);
  if (context === undefined) {
    // Fallback for when provider is not available
    const localCollapsed = new Set<string>();
    return {
      toggleExpandCollapseAll: () => {
        window.dispatchEvent(new CustomEvent('portfolio:expandCollapse', { 
          detail: { expanded: true } 
        }));
      },
      allExpanded: false,
      setAllExpanded: () => {},
      isCollapsed: (id: string) => localCollapsed.has(id),
      toggleCollapsed: (id: string) => {
        if (localCollapsed.has(id)) {
          localCollapsed.delete(id);
        } else {
          localCollapsed.add(id);
        }
      },
      collapsedSections: localCollapsed
    };
  }
  return context;
}