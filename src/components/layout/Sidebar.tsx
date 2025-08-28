"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // <-- to detect active route
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ChatIcon from "@mui/icons-material/Chat";
import SettingsIcon from "@mui/icons-material/Settings";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { href: "/reports", label: "Reports", icon: <AssessmentIcon /> },
  { href: "/chat", label: "Chat", icon: <ChatIcon /> },
  { href: "/settings", label: "Settings", icon: <SettingsIcon /> },
];

export default function Sidebar({
  isMobileOpen,
  setMobileOpen,
}: {
  isMobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}) {
  const [isExpanded, setExpanded] = useState(true);
  const pathname = usePathname(); // <-- get current route

  return (
    <aside
      className={`fixed md:static top-0 left-0 h-full bg-base border-r border-base shadow-md z-40 
                  transform transition-transform duration-300 ease-in-out min-h-screen
                  ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} 
                  ${isExpanded ? "w-64" : "w-20"} md:translate-x-0`}
    >
      {/* Sidebar header */}
      <div className="flex items-center justify-between p-4 border-b border-base">
        {isExpanded && <span className="font-bold">My Dashboard</span>}
        <button
          className="p-2 rounded hover:bg-secondary hidden md:block cursor-pointer"
          onClick={() => setExpanded(!isExpanded)}
        >
          <MenuIcon />
        </button>
        {/* Close button for mobile */}
        <button
          className="p-2 rounded hover:bg-secondary md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <MenuIcon />
        </button>
      </div>

      <nav className="flex flex-col flex-1 space-y-1 mt-2">
        {nav.map((n) => {
          const isActive = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} onClick={() => setMobileOpen(false)}>
              <div
                className={`flex items-center space-x-3 p-3 cursor-pointer transition-all
                            ${isExpanded ? "justify-start" : "justify-center"}
                            ${isActive ? "bg-primary-alt text-white font-semibold" : "hover:bg-secondary text-gray-500"}`}
              >
                <div>{n.icon}</div>
                {isExpanded && <span>{n.label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
