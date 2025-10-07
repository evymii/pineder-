"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "../../../design/system/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../design/system/dropdown-menu";
import {
  ChevronDown,
  Calendar,
  Users,
  BookOpen,
  Gift,
  IceCream,
  Coffee,
  User,
} from "lucide-react";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface NavigationItem {
  id: string;
  name: string;
  href: string;
  disabled?: boolean;
}

interface DesktopNavigationProps {
  navigationItems: NavigationItem[];
  isDarkMode: boolean;
  userRole?: string;
}

export function DesktopNavigation({
  navigationItems,
  isDarkMode,
  userRole,
}: DesktopNavigationProps) {
  const { colors, getAccentColor } = useTheme();

  const renderNavigationItem = (item: NavigationItem) => {
    if (item.disabled) {
      return (
        <div key={item.id} className="relative group">
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Button
              variant="ghost"
              disabled
              className="flex items-center space-x-1 text-lg font-medium transition-all duration-300 border-0 cursor-not-allowed opacity-60 font-outfit focus:outline-none focus:ring-0"
              style={{ color: colors.text.secondary }}
            >
              <span>{item.name}</span>
              {item.id === "community" && (
                <ChevronDown className="w-5 h-5 transition-transform duration-300" />
              )}
            </Button>
          </motion.div>

          {/* Tooltip */}
          <div
            className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 ${
              isDarkMode
                ? "text-white bg-gray-800"
                : "text-gray-800 bg-white border border-gray-200 shadow-lg"
            }`}
          >
            Please sign up to access
            <div
              className={`absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent ${
                isDarkMode ? "border-b-gray-800" : "border-b-white"
              }`}
            ></div>
          </div>
        </div>
      );
    }

    if (item.id === "community") {
      return (
        <DropdownMenu key={item.id}>
          <DropdownMenuTrigger asChild>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button
                variant="ghost"
                className="flex items-center space-x-1 text-lg font-medium transition-all duration-300 border-0 cursor-pointer font-outfit focus:outline-none focus:ring-0 hover:scale-105"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <span>{item.name}</span>
                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            className="border-0 shadow-2xl w-72 focus:outline-none focus:ring-0"
            style={{
              backgroundColor: isDarkMode ? "#000000" : "#ffffff",
              boxShadow: isDarkMode
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.8)"
                : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              border: "none",
              outline: "none",
            }}
          >
            <DropdownMenuItem
              asChild
              className="border-0 focus:outline-none focus:ring-0"
              style={{ border: "none", outline: "none" }}
            >
              <Link
                href="/community/events"
                className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                style={{
                  color: colors.text.primary,
                  border: "none",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <Calendar className="w-5 h-5" />
                <span className="text-base">Events</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem
              asChild
              className="border-0 focus:outline-none focus:ring-0 "
            >
              <Link
                href="/community/communities"
                className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <Users className="w-5 h-5" />
                <span className="text-base">Communities</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    if (item.id === "sessions") {
      // For mentor sessions, show as direct link button
      if (item.href.includes("/mentor")) {
        return (
          <motion.div
            key={item.id}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Link href={item.href}>
              <Button
                variant="ghost"
                className="flex items-center space-x-1 text-lg font-medium transition-all duration-300 border-0 cursor-pointer font-outfit focus:outline-none focus:ring-0 hover:scale-105"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <span>{item.name}</span>
              </Button>
            </Link>
          </motion.div>
        );
      }

      // For regular sessions, show as dropdown
      return (
        <DropdownMenu key={item.id}>
          <DropdownMenuTrigger asChild>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button
                variant="ghost"
                className="flex items-center space-x-1 text-lg font-medium transition-all duration-300 border-0 cursor-pointer font-outfit focus:outline-none focus:ring-0 hover:scale-105"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <span className="flex items-center space-x-1">
                  <span>{item.name}</span>
                  <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
                </span>
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            className="border-0 shadow-2xl w-72 focus:outline-none focus:ring-0"
            style={{
              backgroundColor: isDarkMode ? "#000000" : "#ffffff",
              boxShadow: isDarkMode
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.8)"
                : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              border: "none",
              outline: "none",
            }}
          >
            {userRole === "student" ? (
              // Student session options
              <>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0"
                >
                  <Link
                    href="/sessions"
                    className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <User className="w-5 h-5" />
                    <span className="text-base">My Sessions</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0 "
                >
                  <Link
                    href="/group-sessions"
                    className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <Users className="w-5 h-5" />
                    <span className="text-base">Group Sessions</span>
                  </Link>
                </DropdownMenuItem>
              </>
            ) : (
              // Mentor session options
              <>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0"
                >
                  <Link
                    href="/sessions"
                    className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <span>{item.name}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0 "
                >
                  <Link
                    href="/mentor/group-sessions"
                    className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <Users className="w-5 h-5" />
                    <span className="text-base">Group Sessions</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0 "
                >
                  <Link
                    href="/mentor/availability"
                    className="flex items-center px-4 py-1 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <Calendar className="w-5 h-5" />
                    <span className="text-base">Availability</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="border-0 focus:outline-none focus:ring-0 "
                >
                  <Link
                    href="/mentor/sessions"
                    className="flex items-center px-4 py-3 space-x-2 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                    style={{ color: colors.text.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = getAccentColor();
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.text.primary;
                    }}
                  >
                    <User className="w-5 h-5" />
                    <span className="text-base">Sessions</span>
                  </Link>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    if (item.id === "pricing") {
      return (
        <DropdownMenu key={item.id}>
          <DropdownMenuTrigger asChild>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button
                variant="ghost"
                className="flex items-center space-x-1 text-lg font-medium transition-all duration-300 border-0 cursor-pointer font-outfit focus:outline-none focus:ring-0 hover:scale-105"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <span>{item.name}</span>
                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            className="border-0 shadow-2xl w-72 focus:outline-none focus:ring-0"
            style={{
              backgroundColor: isDarkMode ? "#000000" : "#ffffff",
              boxShadow: isDarkMode
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.8)"
                : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              border: "none",
              outline: "none",
            }}
          >
            <DropdownMenuItem
              asChild
              className="border-0 focus:outline-none focus:ring-0 "
            >
              <Link
                href="/#pricing"
                className="flex items-center px-4 py-3 space-x-3 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-full"
                  style={{
                    backgroundColor: colors.background.primary,
                  }}
                >
                  <Gift className="w-5 h-5" style={{ color: "#70e000" }} />
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-base font-bold font-space-grotesk"
                    style={{ color: "#70e000" }}
                  >
                    Free
                  </span>
                  <span
                    className="text-sm font-inter"
                    style={{ color: colors.text.secondary }}
                  >
                    No cost, pure learning
                  </span>
                </div>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="border-0 focus:outline-none focus:ring-0 "
            >
              <Link
                href="/#pricing"
                className="flex items-center px-4 py-3 space-x-3 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-full"
                  style={{
                    backgroundColor: colors.background.primary,
                  }}
                >
                  <IceCream
                    className="w-6 h-6"
                    style={{ color: colors.text.primary }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-base font-bold font-space-grotesk"
                    style={{ color: colors.text.primary }}
                  >
                    Ice Cream
                  </span>
                  <span
                    className="text-sm font-inter"
                    style={{ color: colors.text.secondary }}
                  >
                    Sweet learning experience
                  </span>
                </div>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="border-0 focus:outline-none focus:ring-0 "
            >
              <Link
                href="/#pricing"
                className="flex items-center px-4 py-3 space-x-3 text-base transition-all duration-300 transform border-0 cursor-pointer font-inter hover:scale-105 focus:scale-105 focus:outline-none"
                style={{ color: colors.text.primary }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = getAccentColor();
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = colors.text.primary;
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-full"
                  style={{
                    backgroundColor: colors.background.primary,
                  }}
                >
                  <Coffee
                    className="w-6 h-6"
                    style={{ color: colors.text.primary }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-base font-bold font-space-grotesk"
                    style={{ color: colors.text.primary }}
                  >
                    Coffee
                  </span>
                  <span
                    className="text-sm font-inter"
                    style={{ color: colors.text.secondary }}
                  >
                    Energizing learning boost
                  </span>
                </div>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <motion.div
        key={item.id}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Link
          href={item.href}
          className="inline-block text-lg font-medium transition-all duration-300 transform border-0 cursor-pointer font-outfit hover:scale-105 focus:scale-105 focus:outline-none focus:ring-0"
          style={{ color: colors.text.primary }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = getAccentColor();
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = colors.text.primary;
          }}
        >
          {item.name}
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="flex items-center justify-center space-x-8">
      {navigationItems.map(renderNavigationItem)}
    </div>
  );
}
