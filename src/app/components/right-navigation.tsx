"use client";

import { Listbox, ListboxItem } from "@heroui/react";

export function RightNavigation() {
  return (
    <aside className="w-56 border-l border-gray-800 bg-zinc-950 h-full p-4">
      <Listbox aria-label="Right navigation">
        <ListboxItem key="profile">Profile</ListboxItem>
        <ListboxItem key="notifications">Notifications</ListboxItem>
        <ListboxItem key="settings">Settings</ListboxItem>
        <ListboxItem key="logout">Logout</ListboxItem>
      </Listbox>
    </aside>
  );
}
