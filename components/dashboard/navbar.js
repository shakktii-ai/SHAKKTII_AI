
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Bell, Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StreakBadge } from "@/components/dashboard/StreakBadge";

export default function Navbar({ Logout, user}) {
  // Dropdown and mobile menu states
  const [dropdown, setDropdown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
const [pointsData, setPointsData] = useState({
  totalPoints: 0,
  level: 1,
  levelName: "Starter",
  currentStreak: 0,
  percentile: 0,
  pointsToNextLevel: 0,
  nextLevelName: null,
  recentLog: [],
  loading: true,
});
  // Navigation items
  const navItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Progress", href: "/progress" },
    { label: "Reports", href: "/report" },
    { label: "Skills Test", href: "/practices" },
    { label: "Job History", href: "/jobHistory" },
  ];

  // Check active navigation item
  const isActive = (path) => {
    if (typeof window === "undefined") return false;
    return window.location.pathname === path;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
useEffect(() => {
  const fetchPointsData = async () => {
    try {
      const userFromStorage = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      if (!userFromStorage?.email) return;

      const res = await fetch(
        `/api/points/summary?email=${encodeURIComponent(
          userFromStorage.email
        )}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch points data");
      }

      const data = await res.json();

      if (data.success !== false) {
        setPointsData({
          ...data,
          loading: false,
        });
      }
    } catch (error) {
      console.error("Error fetching points data:", error);
    } finally {
      setPointsData((prev) => ({
        ...prev,
        loading: false,
      }));
    }
  };

  fetchPointsData();
}, []);
  // Close mobile menu after navigation
  const handleNavigation = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border-light">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-primary-foreground">
                  <img
                    src="/MM_LOGO1.png"
                    alt="MockMingle Logo"
                    className="w-8 h-8"
                  />
                </span>
              </div>

              <span className="text-xl font-bold bg-gradient-to-r from-[#215AB9] to-[#33B29C] bg-clip-text text-transparent hidden sm:inline">
                MockMingle
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={handleNavigation}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">

            {/* Streak Badge */}
            <div className="hidden sm:block">
              <StreakBadge days={pointsData?.currentStreak || 0} />
            </div>

            {/* Interview Credits */}
            <button className="hidden sm:block w-md border border-[#6F24E8] bg-[#ECECFA] text-[#6F24E8] rounded-full px-2 py-2 text-semibold">
              Earn Interview Credits
            </button>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-muted-foreground" />

              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                2
              </span>
            </Button>

            {/* User Dropdown */}
            {user?.value && (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdown((prev) => !prev)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D3D0D0] bg-[#ECECFA] text-[#6F24E8] transition hover:bg-[#E3E0FF]"
                  aria-label="User menu"
                  aria-expanded={dropdown}
                >
                  <User className="h-5 w-5" />
                </button>

                {dropdown && (
                  <div className="absolute right-0 mt-3 w-[170px] sm:w-[192px] bg-white rounded-[16px] shadow-xl border border-gray-100 overflow-hidden py-1 z-50">

                    {/* Profile */}
                    <Link
                      href="/profile"
                      className="block px-4 py-3 text-[14px] font-bold hover:bg-gray-50 text-[#0A1C40]"
                      onClick={() => setDropdown(false)}
                    >
                      Profile
                    </Link>

                    {/* Logout */}
                    <button
                      type="button"
                      onClick={() => {
                        setDropdown(false);
                        Logout?.();
                      }}
                      className="w-full text-left px-4 py-3 text-[14px] font-bold text-red-500 hover:bg-red-50"
                    >
                      Logout
                    </button>

                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border-light animate-fade-in">

            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={handleNavigation}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "text-primary bg-lavender"
                        : "text-muted-foreground hover:text-purple hover:bg-lavender/50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Streak Badge */}
            <div className="mt-4 px-4">
              <StreakBadge days={pointsData?.currentStreak || 0} />
            </div>

            {/* Mobile Interview Credits */}
            <button className="mt-4 w-md border border-[#6F24E8] bg-[#ECECFA] text-[#6F24E8] rounded-full px-2 py-2 text-semibold">
              Earn Interview Credits
            </button>

          </nav>
        )}
      </div>
    </header>
  );
}
