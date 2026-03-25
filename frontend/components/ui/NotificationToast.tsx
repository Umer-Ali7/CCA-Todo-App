"use client";

import { Toaster } from "react-hot-toast";
import { useTheme } from "@/context/ThemeContext";

export default function NotificationToast() {
  const { theme } = useTheme();

  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      gutter={8}
      containerStyle={{ top: 16, left: 16, right: 16 }}
      toastOptions={{
        duration: 5000,
        style: {
          background: theme === "dark" ? "#1e293b" : "#ffffff",
          color:      theme === "dark" ? "#f1f5f9" : "#1e293b",
          border:     theme === "dark" ? "1px solid #334155" : "1px solid #e2e8f0",
          borderRadius: "12px",
          fontSize: "14px",
          padding: "12px 16px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
          maxWidth: "min(400px, calc(100vw - 32px))",
        },
        success: {
          iconTheme: {
            primary: "#6366f1",
            secondary: "#fff",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#fff",
          },
        },
      }}
    />
  );
}
