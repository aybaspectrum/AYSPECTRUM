"use client";


import { Listbox, ListboxItem } from "@heroui/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { FC } from "react";

interface RightNavigationProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const RightNavigation: FC<RightNavigationProps> = ({ collapsed, onToggle }) => {
  return (
    <aside
      className={
  `relative h-full transition-transform duration-300 ease-in-out bg-zinc-950 border-l border-cyan-400 ` +
        (collapsed ? "translate-x-full w-0 p-0" : "translate-x-0 w-fit px-2 py-4")
      }
      style={{ minWidth: 'max-content' }}
      aria-label="Right sidebar"
    >
      {/* Toggle button */}
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={
          "absolute -left-2 top-4 z-20 flex items-center justify-center w-6 h-6 rounded-full shadow bg-gradient-to-br from-violet-500 via-blue-400 to-green-400 text-white hover:scale-110 transition-all border border-zinc-900 focus:outline-none focus:ring-2 focus:ring-violet-400"
        }
        tabIndex={0}
      >
        {collapsed ? <FiChevronLeft size={14} /> : <FiChevronRight size={14} />}
      </button>
      {/* Sidebar content */}
      <div className={collapsed ? "hidden" : "block"}>
  <Listbox aria-label="Right navigation" className="font-semibold text-base" style={{ fontFamily: 'Prosto One, Orbitron, sans-serif', fontWeight: 600 }}>
          <ListboxItem key="profile">Profile</ListboxItem>
          <ListboxItem key="notifications">Notifications</ListboxItem>
          <ListboxItem key="settings">Settings</ListboxItem>
          <ListboxItem key="logout">Logout</ListboxItem>
        </Listbox>
      </div>
    </aside>
  );
};
