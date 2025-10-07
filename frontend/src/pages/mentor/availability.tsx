import React, { useState, useCallback, useEffect } from "react";
import Head from "next/head";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Layout } from "../../components/layout/Layout";
import { Card, CardContent } from "../../design/system/card";
import { Calendar } from "lucide-react";
import {
  WeeklyCalendar,
  AvailabilityModal,
} from "../../components/features/mentor-pages";
import { Button } from "../../design/system/button";
import { Plus } from "lucide-react";

interface TimeSlot {
  id: string;
  day: string;
  time: string;
  status: "available" | "unavailable" | "unknown";
}

interface WeeklyData {
  [key: string]: TimeSlot[];
}

const MentorAvailabilityPage: React.FC = () => {
  const { isDarkMode, colors } = useTheme();

  const generateWeeklyData = useCallback(() => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const timeSlots = [
      "9:00 AM",
      "10:00 AM",
      "11:00 AM",
      "12:00 PM",
      "1:00 PM",
      "2:00 PM",
      "3:00 PM",
      "4:00 PM",
      "5:00 PM",
    ];

    const newWeekData: WeeklyData = {};
    days.forEach((day) => {
      newWeekData[day] = timeSlots.map((time) => ({
        id: `${day}-${time}`,
        day,
        time,
        status: "unknown" as const,
      }));
    });
    return newWeekData;
  }, []);

  const [weekData, setWeekData] = useState<WeeklyData>(generateWeeklyData());
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<
    "available" | "unavailable" | "unknown"
  >("available");

  const cardBg = isDarkMode
    ? "bg-[#0F0E0E] border-gray-800"
    : "bg-white border-gray-200";

  const getSlotStyles = (status: string) => {
    switch (status) {
      case "available":
        return "border-green-500 bg-green-50 dark:bg-green-900/20";
      case "unavailable":
        return "border-red-500 bg-red-50 dark:bg-red-900/20";
      case "unknown":
        return "border-gray-300 bg-white dark:bg-[#0F0E0E]";
      default:
        return "border-gray-300 bg-white dark:bg-[#0F0E0E]";
    }
  };

  const handleAddAvailability = () => {
    setShowAddModal(true);
    setCurrentStatus("available");
  };

  const handleSaveAvailability = (newWeekData: WeeklyData) => {
    console.log("Saving availability with new data:", newWeekData);
    console.log("Previous weekData:", weekData);

    // Force a new object reference to ensure React detects the change
    const updatedWeekData = JSON.parse(JSON.stringify(newWeekData));
    setWeekData(updatedWeekData);

    console.log("Updated weekData state:", updatedWeekData);
    setShowAddModal(false);

    // Verify the state was updated
    setTimeout(() => {
      console.log("Final weekData state after save:", weekData);
    }, 100);
  };

  return (
    <Layout>
      <Head>
        <title>Mentor Availability | Pineder</title>
        <meta
          name="description"
          content="Manage your availability and schedule for student sessions"
        />
      </Head>

      <div
        className="w-full min-h-screen"
        style={{ backgroundColor: colors.background.primary }}
      >
        <div className="w-full max-w-sm px-4 py-4 mx-auto sm:max-w-2xl sm:px-6 sm:py-8 lg:max-w-4xl">
          {/* Header */}
          <div className="mb-6 text-center sm:mb-8">
            <Card className={`${cardBg} shadow-lg border-0`}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-center mb-4 space-x-3">
                  <Calendar
                    className="w-6 h-6 sm:w-8 sm:h-8"
                    style={{ color: colors.accent.primary }}
                  />
                  <h1
                    className="text-xl font-bold sm:text-2xl sm:text-3xl"
                    style={{ color: colors.text.primary }}
                  >
                    Manage Your Availability
                  </h1>
                </div>
                <p
                  className="text-sm sm:text-base sm:text-lg"
                  style={{ color: colors.text.secondary }}
                >
                  Set your weekly schedule to let students know when you&apos;re
                  available for sessions
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Current Weekly Schedule */}
          <WeeklyCalendar
            key={JSON.stringify(weekData)}
            weekData={weekData}
            cardBg={cardBg}
            colors={colors}
            getSlotStyles={getSlotStyles}
          />

          {/* Add Availability Button */}
          <div className="mb-6 text-center sm:mb-8">
            <Button
              onClick={handleAddAvailability}
              className="w-full px-6 py-3 text-lg text-white bg-green-600 border-0 hover:bg-green-700 sm:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Available Time
            </Button>
          </div>

          {/* Availability Modal */}
          <AvailabilityModal
            showAddModal={showAddModal}
            setShowAddModal={setShowAddModal}
            currentStatus={currentStatus}
            setCurrentStatus={setCurrentStatus}
            weekData={weekData}
            onSave={handleSaveAvailability}
            colors={colors}
          />
        </div>
      </div>
    </Layout>
  );
};

export default MentorAvailabilityPage;
