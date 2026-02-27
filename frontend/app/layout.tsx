import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider }        from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";
import LayoutShell               from "@/components/layout/LayoutShell";
import NotificationToast        from "@/components/ui/NotificationToast";

export const metadata: Metadata = {
  title:       "TodoApp — Task Manager",
  description: "Multi-user task management app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <NotificationProvider>
            <LayoutShell>
              {children}
            </LayoutShell>

            {/* Global Toast */}
            <NotificationToast />
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}