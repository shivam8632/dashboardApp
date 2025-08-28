"use client";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LogoutIcon from "@mui/icons-material/Logout";
import { useRouter } from "next/navigation";

export default function Header({
  onMenuClick,
  onThemeToggle,
  currentTheme
}: {
  onMenuClick: () => void;
  onThemeToggle: () => void;
  currentTheme: string;
}) {
  const router = useRouter();

  const handleLogout = () => {
    // If you store auth tokens in localStorage/sessionStorage, clear them here
    // localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <header className="flex items-center justify-between border-b border-base bg-base p-4 shadow-sm min-h-[74px]">
      <button className="md:hidden p-2 rounded hover:bg-secondary" onClick={onMenuClick}>
        <MenuIcon />
      </button>
      <div className="text-lg font-semibold">Welcome, John!</div>
      <div className="flex items-center space-x-3">
        <button
          className="p-2 rounded hover:bg-secondary"
          onClick={onThemeToggle}
          title="Toggle theme"
        >
          {currentTheme === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </button>
        <button
          className="p-2 rounded hover:bg-secondary"
          onClick={handleLogout}
          title="Logout"
        >
          <LogoutIcon />
        </button>
      </div>
    </header>
  );
}
