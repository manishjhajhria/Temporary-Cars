"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Car,
  Moon,
  Sun,
  Menu,
  X,
  MapPin,
  ChevronDown,
  User,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CITIES = [
  "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai",
  "Pune", "Kolkata", "Ahmedabad", "Jaipur", "Chandigarh",
  "Noida", "Gurgaon",
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Select City");

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="glass border-b border-light-border dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary shadow-md group-hover:shadow-lg transition-shadow">
                <Car className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">TC</span>
            </Link>

            {/* Center: City Selector + Search */}
            <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
              {/* City Selector */}
              <div className="relative">
                <button
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium hover:bg-light-hover dark:hover:bg-dark-hover transition-colors cursor-pointer"
                >
                  <MapPin className="h-4 w-4 text-primary-500" />
                  <span>{selectedCity}</span>
                  <ChevronDown className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    cityDropdownOpen && "rotate-180"
                  )} />
                </button>

                {cityDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-48 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card card-shadow p-2 animate-slide-down z-50">
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setCityDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer",
                          selectedCity === city
                            ? "bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 font-medium"
                            : "hover:bg-light-hover dark:hover:bg-dark-hover"
                        )}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Bar */}
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search cars..."
                  className="w-full h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card px-4 pr-10 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-colors"
                />
              </div>
            </div>

            {/* Right: Theme Toggle + Auth */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-light-hover dark:hover:bg-dark-hover transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                <Sun className="h-4.5 w-4.5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4.5 w-4.5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </button>

              {/* Auth Buttons (shown when logged out) */}
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/register">Get Started</Link>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg hover:bg-light-hover dark:hover:bg-dark-hover transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-light-border dark:border-dark-border py-4 animate-slide-down">
              {/* Mobile City Selector */}
              <div className="flex items-center gap-2 px-2 mb-3">
                <MapPin className="h-4 w-4 text-primary-500" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="flex-1 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card px-3 py-2 text-sm"
                >
                  <option>Select City</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Mobile Search */}
              <div className="px-2 mb-4">
                <input
                  type="text"
                  placeholder="Search cars..."
                  className="w-full rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-colors"
                />
              </div>

              {/* Mobile Auth */}
              <div className="flex flex-col gap-2 px-2">
                <Button variant="outline" asChild>
                  <Link href="/login">
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Get Started</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
