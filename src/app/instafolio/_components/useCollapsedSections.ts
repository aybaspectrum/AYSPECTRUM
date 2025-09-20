"use client";
import { useState, useEffect, useCallback } from "react";

const SECTION_IDS = [
  "contact",
  "hero", 
  "stats",
  "embed",
  "about",
  "experience", 
  "projects",
  "skills",
  "education",
] as const;

export function useCollapsedSections() {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    // Default all sections to collapsed
    return Object.fromEntries(SECTION_IDS.map((id) => [id, true]));
  });

  // Load collapsed state from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio.collapsed.sections");
      if (saved) {
        const parsed = JSON.parse(saved);
        setCollapsed(prev => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.warn("Failed to load collapsed sections from localStorage:", e);
    }
  }, []);

  // Persist collapsed state whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("portfolio.collapsed.sections", JSON.stringify(collapsed));
    } catch (e) {
      console.warn("Failed to save collapsed sections to localStorage:", e);
    }
  }, [collapsed]);

  const isCollapsed = useCallback((id: string) => !!collapsed[id], [collapsed]);
  
  const toggleCollapsed = useCallback((id: string) => {
    setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const expandAll = useCallback(() => {
    const newState = Object.fromEntries(SECTION_IDS.map(id => [id, false]));
    setCollapsed(newState);
  }, []);

  const collapseAll = useCallback(() => {
    const newState = Object.fromEntries(SECTION_IDS.map(id => [id, true]));
    setCollapsed(newState);
  }, []);

  const toggleExpandCollapseAll = useCallback(() => {
    // Check if any sections are collapsed
    const hasCollapsed = SECTION_IDS.some(id => collapsed[id]);
    
    if (hasCollapsed) {
      expandAll();
    } else {
      collapseAll();
    }
  }, [collapsed, expandAll, collapseAll]);

  const allExpanded = SECTION_IDS.every(id => !collapsed[id]);
  const allCollapsed = SECTION_IDS.every(id => collapsed[id]);

  return {
    collapsed,
    isCollapsed,
    toggleCollapsed,
    expandAll,
    collapseAll,
    toggleExpandCollapseAll,
    allExpanded,
    allCollapsed
  };
}