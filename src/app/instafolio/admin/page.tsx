"use client";
import dynamic from "next/dynamic";

const AdminEditor = dynamic(() => import("@/app/admin/portfolio/page"), {
  loading: () => <div className="p-4 text-sm text-gray-300">Loading editor…</div>,
});

export default function InstaFolioAdminPage() {
  return <AdminEditor />;
}
// no route segment config in client component
