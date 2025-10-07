import React from "react";
import { motion } from "framer-motion";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../design/system/avatar";
import { Badge } from "../../../design/system/badge";
import {
  Calendar,
  Clock,
  Timer,
  MapPin,
  Star,
  Coffee,
  Users,
} from "lucide-react";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface SessionRequest {
  id: number;
  studentName: string;
  studentEmail: string;
  studentAvatar: string;
  studentLocation: string;
  studentTimezone: string;
  topic: string;
  description: string;
  date: string;
  time: string;
  duration: number;
  studentLevel: "beginner" | "intermediate" | "advanced";
  studentGoals: string[];
  urgency: "low" | "medium" | "high";
  meetingType: "class" | "online" | "flexible";
  preferences: string[];
}

interface StudentCardProps {
  currentRequest: SessionRequest;
  colors: any;
  getUrgencyColor: (urgency: string) => string;
  x: any;
  rotate: any;
  opacity: any;
  handleDragEnd: (event: any, info: any) => void;
}

const StudentCard: React.FC<StudentCardProps> = ({
  currentRequest,
  colors,
  getUrgencyColor,
  x,
  rotate,
  opacity,
  handleDragEnd,
}) => {
  const { isDarkMode, colors: themeColors } = useTheme();

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: -200, right: 200 }}
      dragElastic={0.1}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      onDragEnd={handleDragEnd}
      style={{ x, opacity }}
      className="mb-8 w-full"
    >
      {/* Main Card Container */}
      <div
        className="relative w-full max-w-sm mx-auto rounded-2xl shadow-2xl overflow-hidden sm:max-w-md backdrop-blur-md"
        style={{
          backgroundColor: isDarkMode
            ? `${themeColors.background.modal}CC` // Semi-transparent with blur in dark mode
            : "#ffffff", // Light background in light mode
          border: `2px solid ${
            isDarkMode ? themeColors.border.primary : "#e5e7eb"
          }`,
        }}
      >
        {/* Top Section with Student Image and Info */}
        <div
          className="relative h-36 sm:h-40"
          style={{
            background: isDarkMode
              ? "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)"
              : "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
            position: "relative",
          }}
        >
          {/* Subtle overlay for depth */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)",
              pointerEvents: "none",
            }}
          />
          {/* Student Image */}
          <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
            <Avatar
              className="w-14 h-14 border-3 shadow-xl sm:w-16 sm:h-16"
              style={{
                borderColor: isDarkMode
                  ? themeColors.background.card
                  : themeColors.accent.primary,
                borderWidth: "3px",
              }}
            >
              <AvatarImage src={currentRequest.studentAvatar} />
              <AvatarFallback
                className="text-lg font-bold text-white sm:text-xl"
                style={{
                  background: isDarkMode
                    ? "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)"
                    : `linear-gradient(135deg, ${themeColors.accent.primary} 0%, ${themeColors.accent.secondary} 100%)`,
                  boxShadow: isDarkMode
                    ? "0 8px 25px rgba(59, 130, 246, 0.4)"
                    : `0 8px 25px ${themeColors.accent.primary}40`,
                }}
              >
                {currentRequest.studentName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Student Info - Left Column */}
          <div className="absolute left-3 top-20 sm:left-4 sm:top-22">
            <div className="space-y-0.5">
              <h3
                className="text-sm font-bold sm:text-base"
                style={{
                  color: isDarkMode ? colors.text.primary : "#1f2937",
                  fontWeight: "700",
                }}
              >
                {currentRequest.studentName}
              </h3>
              <p
                className="text-xs sm:text-sm"
                style={{
                  color: isDarkMode ? colors.text.secondary : "#6b7280",
                  fontWeight: "500",
                }}
              >
                {currentRequest.studentEmail}
              </p>
            </div>
          </div>

          {/* Session Details - Right Column */}
          <div className="absolute right-3 top-3 space-y-2 sm:right-4 sm:top-4 sm:space-y-2">
            <div
              className="flex items-center space-x-2 backdrop-blur-sm rounded-lg px-2.5 py-1.5 shadow-lg sm:px-3 sm:py-2"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(0,0,0,0.7)"
                  : "rgba(255,255,255,0.9)",
                border: `2px solid ${
                  isDarkMode ? `${colors.border.primary}60` : "#d1d5db"
                }`,
                boxShadow: isDarkMode
                  ? "0 4px 15px rgba(0,0,0,0.4)"
                  : "0 4px 15px rgba(0,0,0,0.1)",
              }}
            >
              <div
                className="p-1 rounded-md"
                style={{
                  backgroundColor: isDarkMode ? "#10b981" : "#6b7280",
                }}
              >
                <Calendar className="w-3 h-3 text-white sm:w-3.5 sm:h-3.5" />
              </div>
              <span
                className="text-xs font-semibold sm:text-sm"
                style={{
                  color: isDarkMode ? colors.text.primary : "#1f2937",
                  fontWeight: "600",
                }}
              >
                {currentRequest.date}
              </span>
            </div>
            <div
              className="flex items-center space-x-2 backdrop-blur-sm rounded-lg px-2.5 py-1.5 shadow-lg sm:px-3 sm:py-2"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(0,0,0,0.7)"
                  : "rgba(255,255,255,0.9)",
                border: `2px solid ${
                  isDarkMode ? `${colors.border.primary}60` : "#d1d5db"
                }`,
                boxShadow: isDarkMode
                  ? "0 4px 15px rgba(0,0,0,0.4)"
                  : "0 4px 15px rgba(0,0,0,0.1)",
              }}
            >
              <div
                className="p-1 rounded-md"
                style={{
                  backgroundColor: isDarkMode ? "#10b981" : "#6b7280",
                }}
              >
                <Clock className="w-3 h-3 text-white sm:w-3.5 sm:h-3.5" />
              </div>
              <span
                className="text-xs font-semibold sm:text-sm"
                style={{
                  color: isDarkMode ? colors.text.primary : "#1f2937",
                  fontWeight: "600",
                }}
              >
                {currentRequest.time} • {currentRequest.duration}h
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div
          className="p-4 space-y-4 sm:p-5 sm:space-y-4"
          style={{
            backgroundColor: isDarkMode
              ? "#000000"
              : "#f8fafc",
          }}
        >
          {/* Session Title */}
          <div
            className="text-center p-3 rounded-xl"
            style={{
              backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
              border: `2px solid ${
                isDarkMode ? `${colors.border.primary}40` : "#e5e7eb"
              }`,
            }}
          >
            <h2
              className="text-base font-bold mb-2 sm:text-lg sm:mb-2"
              style={{
                color: isDarkMode ? colors.text.primary : "#1f2937",
                fontWeight: "700",
              }}
            >
              {currentRequest.topic}
            </h2>
            <p
              className="text-xs leading-relaxed sm:text-sm"
              style={{
                color: isDarkMode ? colors.text.secondary : "#6b7280",
                fontWeight: "500",
              }}
            >
              {currentRequest.description}
            </p>
          </div>

          {/* Bottom Section */}
          <div
            className="pt-4 border-t rounded-xl p-3 sm:pt-4 sm:p-3"
            style={{
              borderColor: isDarkMode
                ? `${colors.border.primary}40`
                : "#e5e7eb",
              backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
              border: `2px solid ${
                isDarkMode ? `${colors.border.primary}40` : "#e5e7eb"
              }`,
            }}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Requested Time */}
              <div
                className="text-center p-2 rounded-lg"
                style={{
                  backgroundColor: isDarkMode ? "#000000" : "#f1f5f9",
                  border: `2px solid ${
                    isDarkMode ? `${colors.border.primary}30` : "#d1d5db"
                  }`,
                }}
              >
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Timer
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    style={{ color: colors.text.secondary }}
                  />
                  <span
                    className="text-xs sm:text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Requested
                  </span>
                </div>
                <p
                  className="text-xs font-medium sm:text-sm"
                  style={{ color: colors.text.primary }}
                >
                  {currentRequest.date} at {currentRequest.time}
                </p>
              </div>

              {/* Meeting Preferences */}
              <div
                className="text-center p-2 rounded-lg"
                style={{
                  backgroundColor: isDarkMode ? "#000000" : "#f1f5f9",
                  border: `2px solid ${
                    isDarkMode ? `${colors.border.primary}30` : "#d1d5db"
                  }`,
                }}
              >
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Users
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    style={{ color: colors.text.secondary }}
                  />
                  <span
                    className="text-xs sm:text-sm"
                    style={{ color: colors.text.secondary }}
                  >
                    Meeting
                  </span>
                </div>
                <p
                  className="text-xs font-medium sm:text-sm"
                  style={{ color: colors.text.primary }}
                >
                  {currentRequest.meetingType === "class"
                    ? "In-Class"
                    : currentRequest.meetingType === "online"
                    ? "Online"
                    : "Flexible"}
                </p>
              </div>
            </div>

            {/* Additional Preferences */}
            <div
              className="mt-3 text-center p-2 rounded-lg"
              style={{
                backgroundColor: isDarkMode ? "#000000" : "#f1f5f9",
                border: `2px solid ${
                  isDarkMode ? `${colors.border.primary}30` : "#d1d5db"
                }`,
              }}
            >
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Coffee
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                  style={{ color: colors.text.secondary }}
                />
                <span
                  className="text-xs sm:text-sm"
                  style={{ color: colors.text.secondary }}
                >
                  Preferences
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {currentRequest.preferences.slice(0, 2).map((pref, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 rounded-lg"
                    style={{
                      color: isDarkMode ? colors.text.secondary : "#1f2937",
                      backgroundColor: isDarkMode ? "#1a1a1a" : "#e5e7eb",
                      border: `2px solid ${
                        isDarkMode ? `${colors.border.primary}30` : "#d1d5db"
                      }`,
                    }}
                  >
                    {pref}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Swipe Instructions */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-green-500 opacity-20 sm:left-4">
            <div className="text-xl sm:text-2xl">←</div>
            <div className="text-xs">Accept</div>
          </div>
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-red-500 opacity-20 sm:right-4">
            <div className="text-xl sm:text-2xl">→</div>
            <div className="text-xs">Decline</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentCard;
