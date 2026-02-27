"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Navbar from "./Navbar";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      {/* Sidebar */}
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMobileToggle={() => setSidebarOpen((s) => !s)} />
        <main className="flex-1 overflow-y-auto p-6 md:p-6 sm:p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
