"use client";

import { Listbox, ListboxItem } from "@heroui/react";

export function LeftNavigation() {
  return (
    <aside className="w-56 border-r border-gray-800 bg-zinc-950 h-full p-4">
      <Listbox aria-label="Left navigation">
        <ListboxItem key="overview">Overview</ListboxItem>
        <ListboxItem key="analytics">Analytics</ListboxItem>
        <ListboxItem key="reports">Reports</ListboxItem>
        <ListboxItem key="support">Support</ListboxItem>
      </Listbox>
    </aside>
  );
}
