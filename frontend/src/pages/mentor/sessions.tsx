import React, { useState } from "react";
import Head from "next/head";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Users, Monitor, GraduationCap } from "lucide-react";
import { Layout } from "../../components/layout/Layout";
import StudentCard from "../../components/features/mentor-pages/StudentCard";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Button } from "../../design/system/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../design/system/dialog";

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

const MentorSessionsPage: React.FC = () => {
  const { colors, isDarkMode } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionRequests, setSessionRequests] = useState<SessionRequest[]>([
    {
      id: 1,
      studentName: "Emily Johnson",
      studentEmail: "emily.johnson@email.com",
      studentAvatar: "/avatars/emily.jpg",
      studentLocation: "New York, USA",
      studentTimezone: "America/New_York",
      topic: "Advanced React Patterns",
      description:
        "I need help understanding advanced React patterns like render props and compound components.",
      date: "2025-08-28",
      time: "14:00",
      duration: 60,
      studentLevel: "intermediate",
      studentGoals: [
        "Master render props",
        "Understand compound components",
        "Build reusable patterns",
      ],
      urgency: "high",
      meetingType: "online",
      preferences: ["Code examples", "Interactive coding", "Best practices"],
    },
    {
      id: 2,
      studentName: "David Chen",
      studentEmail: "david.chen@email.com",
      studentAvatar: "/avatars/david.jpg",
      studentLocation: "San Francisco, USA",
      studentTimezone: "America/Los_Angeles",
      topic: "TypeScript Best Practices",
      description:
        "Looking to improve my TypeScript skills and learn advanced type patterns.",
      date: "2025-08-29",
      time: "10:00",
      duration: 45,
      studentLevel: "advanced",
      studentGoals: ["Advanced types", "Generic patterns", "Type safety"],
      urgency: "medium",
      meetingType: "online",
      preferences: [
        "Advanced concepts",
        "Real-world examples",
        "Type challenges",
      ],
    },
    {
      id: 3,
      studentName: "Sarah Williams",
      studentEmail: "sarah.williams@email.com",
      studentAvatar: "/avatars/sarah.jpg",
      studentLocation: "London, UK",
      studentTimezone: "Europe/London",
      topic: "State Management with Redux",
      description:
        "I'm building a React app and need help with Redux state management.",
      date: "2025-08-30",
      time: "16:00",
      duration: 90,
      studentLevel: "beginner",
      studentGoals: [
        "Understand Redux",
        "Learn state patterns",
        "Build a todo app",
      ],
      urgency: "low",
      meetingType: "online",
      preferences: [
        "Step-by-step guidance",
        "Code examples",
        "Interactive coding",
      ],
    },
    {
      id: 4,
      studentName: "Alex Rodriguez",
      studentEmail: "alex.rodriguez@email.com",
      studentAvatar: "/avatars/alex.jpg",
      studentLocation: "Toronto, Canada",
      studentTimezone: "America/Toronto",
      topic: "Next.js App Router",
      description:
        "I want to learn the new Next.js App Router and understand its benefits.",
      date: "2025-08-31",
      time: "11:00",
      duration: 60,
      studentLevel: "intermediate",
      studentGoals: [
        "Learn App Router",
        "Understand routing",
        "Build a sample app",
      ],
      urgency: "high",
      meetingType: "online",
      preferences: ["Hands-on coding", "Real projects", "Performance tips"],
    },
  ]);

  // Simple state for the modal
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState<"online" | "in-class">(
    "online"
  );
  const [roomNumber, setRoomNumber] = useState("");

  // Motion values for drag animation
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // Get urgency color for badges
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  // Simple drag end handler
  const handleDragEnd = (event: any, info: any) => {
    const swipeThreshold = 100;

    if (info.offset.x > swipeThreshold) {
      // Swipe right → Decline
      handleDecline();
    } else if (info.offset.x < -swipeThreshold) {
      // Swipe left → Accept
      handleAccept();
    }

    // Reset card position
    x.set(0);
  };

  // Simple accept handler
  const handleAccept = () => {
    setShowModal(true);
  };

  // Simple decline handler
  const handleDecline = () => {
    setSessionRequests((prev) =>
      prev.filter((r) => r.id !== currentRequest.id)
    );
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  // Handle final accept
  const handleFinalAccept = () => {
    // Remove the current request
    setSessionRequests((prev) =>
      prev.filter((r) => r.id !== currentRequest.id)
    );

    // Reset modal state
    setShowModal(false);
    setSelectedType("online");
    setRoomNumber("");

    // Update current index
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  // Handle accept request (for web buttons)
  const handleAcceptRequest = (request: SessionRequest) => {
    // Find the index of the request and set it as current
    const requestIndex = sessionRequests.findIndex((r) => r.id === request.id);
    if (requestIndex !== -1) {
      setCurrentIndex(requestIndex);
    }
    setShowModal(true);
  };

  // Handle decline request (for web buttons)
  const handleDeclineRequest = (request: SessionRequest) => {
    setSessionRequests((prev) => prev.filter((r) => r.id !== request.id));
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  // Show empty state if no requests
  if (sessionRequests.length === 0) {
    return (
      <Layout>
        <Head>
          <title>Mentor Sessions | Pineder</title>
          <meta
            name="description"
            content="Review and manage student session requests"
          />
        </Head>
        <div
          className="flex items-center justify-center min-h-screen"
          style={{ backgroundColor: colors.background.primary }}
        >
          <div className="text-center">
            <Users
              className="w-16 h-16 mx-auto mb-4"
              style={{ color: colors.text.secondary }}
            />
            <h2
              className="mb-2 text-2xl font-bold"
              style={{ color: colors.text.primary }}
            >
              No Pending Requests
            </h2>
            <p style={{ color: colors.text.secondary }}>
              All student session requests have been processed!
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  const currentRequest = sessionRequests[currentIndex];

  return (
    <Layout>
      <Head>
        <title>Mentor Sessions | Pineder</title>
        <meta
          name="description"
          content="Review and manage student session requests"
        />
      </Head>

      <div
        className="w-full min-h-screen"
        style={{ backgroundColor: colors.background.primary }}
      >
        <div className="w-full max-w-sm px-4 py-4 mx-auto sm:max-w-lg sm:px-6 sm:py-8">
          {/* Header */}
          <div className="mb-6 text-center sm:mb-8">
            <h1
              className="mb-2 text-xl font-bold sm:text-2xl md:text-3xl"
              style={{ color: colors.text.primary }}
            >
              Session Requests
            </h1>
            <p
              className="text-sm sm:text-base"
              style={{ color: colors.text.secondary }}
            >
              Swipe left to accept, right to decline
            </p>
          </div>

          {/* Accept/Decline Buttons - Web Size */}
          <div className="hidden sm:flex gap-4 justify-center mb-6">
            <Button
              onClick={() => handleAcceptRequest(sessionRequests[currentIndex])}
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105"
            >
              Accept Request
            </Button>
            <Button
              onClick={() =>
                handleDeclineRequest(sessionRequests[currentIndex])
              }
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105"
            >
              Decline Request
            </Button>
          </div>

          {/* Session Request Card */}
          <div className="w-full">
            <StudentCard
              currentRequest={currentRequest}
              colors={{ ...colors, isDarkMode }}
              getUrgencyColor={getUrgencyColor}
              x={x}
              rotate={rotate}
              opacity={opacity}
              handleDragEnd={handleDragEnd}
            />
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3 mt-6 sm:flex-row sm:justify-center sm:space-x-4 sm:mt-8 sm:gap-0">
            <Button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="w-full px-8 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
            >
              Previous
            </Button>
            <Button
              onClick={() =>
                setCurrentIndex(
                  Math.min(sessionRequests.length - 1, currentIndex + 1)
                )
              }
              disabled={currentIndex === sessionRequests.length - 1}
              className="w-full px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
            >
              Next
            </Button>
          </div>
        </div>

        {/* Simple Session Type Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(0, 0, 0, 0.5)"
                  : "rgba(0, 0, 0, 0.3)",
                backdropFilter: "blur(4px)",
              }}
              onClick={() => setShowModal(false)}
            />

            {/* Modal Content */}
            <div
              className="relative w-full max-w-md p-6 mx-4 rounded-lg shadow-xl"
              style={{
                backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
                border: `2px solid ${isDarkMode ? "#ffffff" : "#000000"}`,
              }}
            >
              <h3
                className="mb-4 text-xl font-bold text-center"
                style={{
                  color: isDarkMode ? "#ffffff" : "#000000",
                }}
              >
                Choose Session Type
              </h3>

              {/* Session Type Options */}
              <div className="mb-6 space-y-3">
                {/* Online Option */}
                <button
                  onClick={() => setSelectedType("online")}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedType === "online"
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  <div className="flex items-center">
                    <Monitor className="w-5 h-5 mr-3" />
                    <div>
                      <div
                        className="font-medium"
                        style={{
                          color:
                            selectedType === "online"
                              ? "#ffffff"
                              : isDarkMode
                              ? "#ffffff"
                              : "#374151",
                        }}
                      >
                        Online Session
                      </div>
                      <div
                        className="text-sm"
                        style={{
                          color:
                            selectedType === "online"
                              ? "#ffffff"
                              : isDarkMode
                              ? "#9ca3af"
                              : "#6b7280",
                        }}
                      >
                        Video call meeting
                      </div>
                    </div>
                  </div>
                </button>

                {/* In-Class Option */}
                <button
                  onClick={() => setSelectedType("in-class")}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedType === "in-class"
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                >
                  <div className="flex items-center">
                    <GraduationCap className="w-5 h-5 mr-3" />
                    <div>
                      <div
                        className="font-medium"
                        style={{
                          color:
                            selectedType === "in-class"
                              ? "#ffffff"
                              : isDarkMode
                              ? "#ffffff"
                              : "#374151",
                        }}
                      >
                        In-Class Session
                      </div>
                      <div
                        className="text-sm"
                        style={{
                          color:
                            selectedType === "in-class"
                              ? "#ffffff"
                              : isDarkMode
                              ? "#9ca3af"
                              : "#6b7280",
                        }}
                      >
                        Physical classroom meeting
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              {/* Room Number Input (only for in-class) */}
              {selectedType === "in-class" && (
                <div className="mb-6">
                  <label
                    className="block mb-2 text-sm font-medium"
                    style={{
                      color: isDarkMode ? "#ffffff" : "#374151",
                    }}
                  >
                    Room Number
                  </label>
                  <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="Enter room number"
                    className="w-full p-3 placeholder-gray-500 border-2 rounded-lg dark:placeholder-gray-400"
                    style={{
                      borderColor: isDarkMode ? "#ffffff" : "#000000",
                      backgroundColor: isDarkMode ? "#2a2a2a" : "#ffffff",
                      color: isDarkMode ? "#ffffff" : "#000000",
                    }}
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                  style={{
                    borderColor: isDarkMode ? "#ffffff" : "#6b7280",
                    backgroundColor: isDarkMode
                      ? "rgba(0, 0, 0, 0.2)"
                      : "rgba(255, 255, 255, 0.2)",
                    color: isDarkMode ? "#ffffff" : "#374151",
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleFinalAccept}
                  className="flex-1"
                  style={{
                    backgroundColor: "#10b981",
                    borderColor: "#10b981",
                  }}
                >
                  Accept Session
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MentorSessionsPage;
