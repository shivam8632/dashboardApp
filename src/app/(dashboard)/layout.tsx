"use client";
import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex min-h-screen">
      <Sidebar isMobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col">
        <Header 
          onMenuClick={() => setMobileOpen(true)}
          onThemeToggle={() => setTheme(theme === "light" ? "dark" : "light")}
          currentTheme={theme}
        />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}
