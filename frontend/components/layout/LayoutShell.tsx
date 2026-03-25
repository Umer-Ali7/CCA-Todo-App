"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./sidebar";
import Navbar from "./Navbar";
import { useAuth } from "@/context/AuthContext";

// Routes that do NOT need the sidebar / navbar layout
const PUBLIC_ROUTES = ["/", "/signin", "/signup"];

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router   = useRouter();
  const { user, loading } = useAuth();

  const isPublic = PUBLIC_ROUTES.includes(pathname);

  // Redirect unauthenticated users away from protected routes
  useEffect(() => {
    if (!loading && !user && !isPublic) {
      router.replace("/signin");
    }
  }, [loading, user, isPublic, router]);

  // Redirect logged-in users away from landing / auth pages
  useEffect(() => {
    if (!loading && user && (pathname === "/signin" || pathname === "/signup")) {
      router.replace("/dashboard");
    }
  }, [loading, user, pathname, router]);

  // Public pages — render without chrome
  if (isPublic) {
    return <>{children}</>;
  }

  // Still verifying auth — show blank
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-dark-bg">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in and on a protected page — nothing (redirect in progress)
  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMobileToggle={() => setSidebarOpen((s) => !s)} />
        <main className="flex-1 overflow-y-auto p-6 md:p-6 sm:p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
