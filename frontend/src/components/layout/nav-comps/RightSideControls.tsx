"use client";

import { Button } from "../../../design/system/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "../../../design/system/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../design/system/avatar";
import { SignInButton, useUser } from "@clerk/nextjs";
import { Sun, Moon, X, Menu, ChevronDown } from "lucide-react";
import { useTheme, ColorTheme } from "../../../core/contexts/ThemeContext";

interface RightSideControlsProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  setIsUserSidebarOpen: (open: boolean) => void;
}

export function RightSideControls({
  isDarkMode,
  toggleTheme,
  colorTheme,
  setColorTheme,
  menuOpen,
  setMenuOpen,
  setIsUserSidebarOpen,
}: RightSideControlsProps) {
  const { user, isSignedIn, isLoaded } = useUser();
  const { colors, getAccentColor } = useTheme();

  return (
    <div className="flex items-center space-x-4">
      {/* Theme Toggle Button - Visible on tablet and desktop */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="items-center justify-center hidden w-8 h-8 p-0 transition-all duration-500 ease-in-out border rounded-full md:flex hover:scale-110"
        style={{
          borderColor: "#6b7280",
          backgroundColor: "transparent",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = getAccentColor();
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#6b7280";
        }}
      >
        <div className="relative flex items-center justify-center w-4 h-4">
          <Sun
            className={`w-4 h-4 absolute inset-0 m-auto transition-all duration-500 ${
              isDarkMode ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
            }`}
            style={{ color: colors.text.primary }}
          />
          <Moon
            className={`w-4 h-4 absolute inset-0 m-auto transition-all duration-500 ${
              isDarkMode ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
            }`}
            style={{ color: colors.text.primary }}
          />
        </div>
      </Button>

      {/* Color Theme Switcher - Visible on tablet and desktop */}
      <div className="hidden md:block">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setColorTheme(colorTheme === "default" ? "original" : "default")
              }
              className="font-medium cursor-pointer transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              style={{
                color: isDarkMode ? "#ffffff" : "#111827",
                backgroundColor: "transparent",
              }}
            >
              {colorTheme === "default" ? "Default" : "Original"}
            </Button>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </div>

      {/* User Menu - Visible on tablet and desktop */}
      {isLoaded && (
        <>
          {isSignedIn ? (
            <Button
              variant="ghost"
              size="icon"
              className="hidden w-8 h-8 p-0 transition-all duration-300 ease-in-out border rounded-full md:flex hover:bg-gray-100 overflow-hidden"
              style={{
                borderColor: "#6b7280",
                color: colors.text.primary,
              }}
              onClick={() => setIsUserSidebarOpen(true)}
            >
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={user?.imageUrl}
                  alt={user?.fullName || "User"}
                />
                <AvatarFallback>
                  {user?.firstName?.charAt(0) ||
                    user?.emailAddresses[0]?.emailAddress.charAt(0) ||
                    "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          ) : (
            <div className="items-center hidden space-x-2 md:flex">
              <SignInButton mode="modal">
                <Button
                  className="font-medium transition-all duration-200 transform shadow-lg cursor-pointer hover:shadow-xl hover:scale-105"
                  style={{
                    background: `linear-gradient(to right, ${getAccentColor()}, ${getAccentColor()})`,
                    color: colors.text.inverse,
                  }}
                >
                  Get Started
                </Button>
              </SignInButton>
            </div>
          )}
        </>
      )}

      {/* Mobile Menu Toggle Button - Visible on mobile only */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setMenuOpen(!menuOpen)}
        className="w-8 h-8 p-0 transition-all duration-300 ease-in-out border rounded-lg md:hidden"
        style={{
          color: colors.text.primary,
          borderColor: colors.border.primary,
          backgroundColor: "transparent",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = getAccentColor();
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = colors.border.primary;
        }}
      >
        {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>
    </div>
  );
}
