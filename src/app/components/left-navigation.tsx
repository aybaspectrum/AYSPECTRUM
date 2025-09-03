"use client";


import { Listbox, ListboxItem } from "@heroui/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { FC } from "react";

interface LeftNavigationProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const LeftNavigation: FC<LeftNavigationProps> = ({ collapsed, onToggle }) => {
  return (
    <aside
      className={
  `relative h-full transition-transform duration-300 ease-in-out bg-zinc-950 border-r border-cyan-400 ` +
        (collapsed ? "-translate-x-full w-0 p-0" : "translate-x-0 w-fit px-2 py-4")
      }
      style={{ minWidth: 'max-content' }}
      aria-label="Left sidebar"
    >
      {/* Toggle button */}
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={
          "absolute -right-2 top-4 z-20 flex items-center justify-center w-6 h-6 rounded-full shadow bg-gradient-to-br from-blue-500 via-green-400 to-violet-500 text-white hover:scale-110 transition-all border border-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
        }
        tabIndex={0}
      >
        {collapsed ? <FiChevronRight size={14} /> : <FiChevronLeft size={14} />}
      </button>
      {/* Sidebar content */}
      <div className={collapsed ? "hidden" : "block"}>
  <Listbox aria-label="Left navigation" className="font-semibold text-base" style={{ fontFamily: 'Prosto One, Orbitron, sans-serif', fontWeight: 600 }}>
          <ListboxItem key="overview">Overview</ListboxItem>
          <ListboxItem key="analytics">Analytics</ListboxItem>
          <ListboxItem key="reports">Reports</ListboxItem>
          <ListboxItem key="support">Support</ListboxItem>
        </Listbox>
      </div>
    </aside>
  );
};
