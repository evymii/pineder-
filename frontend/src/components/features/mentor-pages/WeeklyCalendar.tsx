import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../design/system/card";
import { Clock } from "lucide-react";

interface TimeSlot {
  id: string;
  day: string;
  time: string;
  status: "available" | "unavailable" | "unknown";
}

interface WeeklyData {
  [key: string]: TimeSlot[];
}

interface WeeklyCalendarProps {
  weekData: WeeklyData;
  cardBg: string;
  colors: any;
  getSlotStyles: (status: string) => string;
}

const WeeklyCalendar: React.FC<WeeklyCalendarProps> = ({
  weekData,
  cardBg,
  colors,
  getSlotStyles,
}) => {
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
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <Card className={`${cardBg} shadow-lg border-0 mb-6 sm:mb-8`}>
      <CardHeader className="p-4 sm:p-6">
        <CardTitle
          className="flex items-center gap-2 text-base sm:text-lg"
          style={{ color: colors.text.primary }}
        >
          <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
          Current Weekly Schedule
        </CardTitle>
        <p
          className="text-xs sm:text-sm"
          style={{ color: colors.text.secondary }}
        >
          Your saved availability schedule (read-only)
        </p>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="grid grid-cols-5 gap-1 sm:gap-2 overflow-x-auto">
          {/* Days */}
          {days.map((day) => (
            <div key={day} className="space-y-1 sm:space-y-2 min-w-0">
              <div
                className="h-8 text-xs font-medium text-center sm:h-10 sm:text-sm"
                style={{ color: colors.text.primary }}
              >
                {day}
              </div>
              {weekData[day]
                ? weekData[day].map((slot) => (
                    <div
                      key={slot.id}
                      className={`h-6 border-2 rounded cursor-default flex items-center justify-center text-xs font-medium sm:h-8 ${getSlotStyles(
                        slot.status
                      )}`}
                    >
                      {slot.time}
                    </div>
                  ))
                : // Fallback: create empty slots if data is missing
                  timeSlots.map((time) => (
                    <div
                      key={`${day}-${time}`}
                      className="flex items-center justify-center h-6 text-xs font-medium border-2 rounded cursor-default sm:h-8"
                      style={{
                        backgroundColor: colors.background.primary,
                        borderColor: colors.border.primary,
                        color: colors.text.primary,
                      }}
                    >
                      {time}
                    </div>
                  ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WeeklyCalendar;
