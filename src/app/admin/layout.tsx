"use client";
import React from "react";
import { CollapsedSectionsProvider } from "@/components/providers/CollapsedSectionsProvider";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <CollapsedSectionsProvider>
      {children}
    </CollapsedSectionsProvider>
  );
}