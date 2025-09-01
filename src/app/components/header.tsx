"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";

export function Header() {
  return (
    <Navbar
      position="static"
      className="border-b border-gray-800 bg-black/95 backdrop-blur shadow-md px-6 py-3 flex items-center"
    >
      <NavbarBrand>
        <span
          className="font-bold text-2xl bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-violet-500 bg-clip-text text-transparent drop-shadow-lg tracking-wide pr-4"
        >
          AYAI
        </span>
      </NavbarBrand>
      <NavbarContent justify="end">
        <NavbarItem>
          <Button
            variant="shadow"
            className="bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-violet-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform px-6 py-2 rounded-xl"
          >
            Login
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
