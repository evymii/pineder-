import React, { useState } from "react";
import { Button } from "../../../design/system/button";
import { Input } from "../../../design/system/input";
import { Label } from "../../../design/system/label";
import { Textarea } from "../../../design/system/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../design/system/select";

interface Teacher {
  id: string | number;
  name: string;
  hourlyRate?: number;
}

interface BookingData {
  teacherId: string;
  date: string;
  time: string;
  duration: number;
  subject: string;
  description: string;
  meetingType: "online" | "in-person";
  location?: string;
  compensation?: "ice-cream" | "coffee" | "free";
}

interface BookingFormProps {
  teacher: Teacher;
  onSubmit: (bookingData: BookingData) => void;
  onCancel: () => void;
  colors?: any;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  teacher,
  onSubmit,
  onCancel,
  colors,
}) => {
  const themeColors = colors || {
    text: {
      primary: "#000000",
      secondary: "#6b7280",
    },
    background: {
      primary: "#ffffff",
      secondary: "#f8fafc",
    },
    border: {
      primary: "#e2e8f0",
    },
    accent: {
      primary: "#3b82f6",
      success: "#10b981",
      warning: "#f59e0b",
    },
  };

  // Override background colors for white/black theme
  const isDarkMode = colors?.background?.primary === "#222222" || false;
  const actualBackgroundColors = {
    primary: isDarkMode ? "#000000" : "#ffffff",
    secondary: isDarkMode ? "#111111" : "#f8fafc",
  };

  const [bookingData, setBookingData] = useState<BookingData>({
    teacherId: teacher.id?.toString() || "",
    date: "",
    time: "",
    duration: 1,
    subject: "",
    description: "",
    meetingType: "online",
    location: "",
  });

  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  }).filter((date) => {
    const dayOfWeek = new Date(date).getDay();
    return dayOfWeek !== 0 && dayOfWeek !== 6; // Exclude weekends
  });

  const availableTimes = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  // Mock availability - some times are available (green), some are not (red)
  const getTimeAvailability = (time: string) => {
    // Randomly determine availability for demo purposes
    // In real app, this would come from the mentor's actual availability
    const hour = parseInt(time.split(":")[0]);
    return hour >= 9 && hour <= 16 && hour !== 12; // Available 9-11, 13-16, not 12
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && selectedTime) {
      const finalBookingData: BookingData = {
        ...bookingData,
        date: selectedDate,
        time: selectedTime,
      };
      onSubmit(finalBookingData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Weekly Calendar View */}
      <div className="space-y-3">
        <Label
          className="text-base font-semibold"
          style={{ color: themeColors.text.primary }}
        >
          Weekly Availability
        </Label>
        <div
          className="p-4 rounded-lg border"
          style={{
            backgroundColor: actualBackgroundColors.secondary,
            borderColor: themeColors.border.primary,
          }}
        >
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium p-2"
                style={{ color: themeColors.text.secondary }}
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }, (_, i) => {
              const date = new Date();
              date.setDate(date.getDate() + i);
              const isAvailable = date.getDay() !== 0 && date.getDay() !== 6; // Exclude weekends
              const isToday = i === 0;
              const isSelected =
                selectedDate === date.toISOString().split("T")[0];

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (isAvailable) {
                      setSelectedDate(date.toISOString().split("T")[0]);
                    }
                  }}
                  disabled={!isAvailable}
                  className={`p-2 rounded text-center text-sm transition-all ${
                    isSelected
                      ? "bg-blue-500 text-white shadow-md"
                      : isToday
                      ? "bg-gray-200 dark:bg-gray-700"
                      : isAvailable
                      ? "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                  }`}
                  style={{
                    backgroundColor: isSelected
                      ? themeColors.accent.primary
                      : isToday
                      ? actualBackgroundColors.secondary
                      : isAvailable
                      ? themeColors.accent.success + "20"
                      : actualBackgroundColors.secondary,
                    color: isSelected
                      ? "white"
                      : isAvailable
                      ? themeColors.accent.success
                      : themeColors.text.secondary,
                  }}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Date Selection */}
      <div className="space-y-3">
        <Label
          className="text-base font-semibold"
          style={{ color: themeColors.text.primary }}
        >
          Select Date
        </Label>
        <div className="grid grid-cols-5 gap-2">
          {availableDates.slice(0, 10).map((date) => (
            <button
              key={date}
              type="button"
              onClick={() => setSelectedDate(date)}
              className={`p-3 rounded-lg border-2 text-center transition-all ${
                selectedDate === date
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md"
                  : "border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500"
              }`}
              style={{
                backgroundColor:
                  selectedDate === date
                    ? themeColors.accent.primary + "20"
                    : actualBackgroundColors.secondary,
                borderColor:
                  selectedDate === date
                    ? themeColors.accent.primary
                    : themeColors.border.primary,
              }}
            >
              <div
                className="text-sm font-medium"
                style={{ color: themeColors.text.primary }}
              >
                {formatDate(date)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Selection */}
      <div className="space-y-3">
        <Label
          className="text-base font-semibold"
          style={{ color: themeColors.text.primary }}
        >
          Select Time
        </Label>
        <div className="grid grid-cols-3 gap-2">
          {availableTimes.map((time) => {
            const isAvailable = getTimeAvailability(time);
            const isSelected = selectedTime === time;

            return (
              <button
                key={time}
                type="button"
                onClick={() => isAvailable && setSelectedTime(time)}
                disabled={!isAvailable}
                className={`p-3 rounded-lg border-2 text-center transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md"
                    : isAvailable
                    ? "border-green-200 hover:border-green-300 dark:border-green-600 dark:hover:border-green-500"
                    : "border-red-200 dark:border-red-600 cursor-not-allowed opacity-60"
                }`}
                style={{
                  backgroundColor: isSelected
                    ? themeColors.accent.primary + "20"
                    : isAvailable
                    ? themeColors.accent.success + "20"
                    : "#fee2e2", // Light red for unavailable
                  borderColor: isSelected
                    ? themeColors.accent.primary
                    : isAvailable
                    ? themeColors.accent.success
                    : "#ef4444", // Red for unavailable
                  color: isSelected
                    ? themeColors.text.primary
                    : isAvailable
                    ? themeColors.accent.success
                    : "#dc2626", // Dark red text for unavailable
                }}
              >
                <div className="text-sm font-medium">{formatTime(time)}</div>
                {!isAvailable && (
                  <div className="text-xs mt-1">Unavailable</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Session Details */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration">Duration (hours)</Label>
          <Select
            value={bookingData.duration.toString()}
            onValueChange={(value) =>
              setBookingData((prev) => ({
                ...prev,
                duration: parseInt(value),
              }))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 hour</SelectItem>
              <SelectItem value="1.5">1.5 hours</SelectItem>
              <SelectItem value="2">2 hours</SelectItem>
              <SelectItem value="2.5">2.5 hours</SelectItem>
              <SelectItem value="3">3 hours</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="meetingType">Meeting Type</Label>
          <Select
            value={bookingData.meetingType}
            onValueChange={(value: "online" | "in-person") =>
              setBookingData((prev) => ({ ...prev, meetingType: value }))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="online">Online (Zoom)</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Session Title */}
      <div className="space-y-2">
        <Label htmlFor="subject" style={{ color: themeColors.text.primary }}>
          Session Title
        </Label>
        <Input
          id="subject"
          value={bookingData.subject}
          onChange={(e) =>
            setBookingData((prev) => ({ ...prev, subject: e.target.value }))
          }
          placeholder="e.g., Introduction to React Hooks, Advanced Calculus, Machine Learning Basics"
          required
          style={{
            backgroundColor: actualBackgroundColors.primary,
            borderColor: themeColors.border.primary,
            color: themeColors.text.primary,
          }}
        />
      </div>

      {/* Session Description */}
      <div className="space-y-2">
        <Label
          htmlFor="description"
          style={{ color: themeColors.text.primary }}
        >
          Session Details
        </Label>
        <Textarea
          id="description"
          value={bookingData.description}
          onChange={(e) =>
            setBookingData((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
          placeholder="Describe what you'd like to learn or work on during this session..."
          rows={3}
          required
          style={{
            backgroundColor: actualBackgroundColors.primary,
            borderColor: themeColors.border.primary,
            color: themeColors.text.primary,
          }}
        />
      </div>

      {/* Location (for in-person meetings) */}
      {bookingData.meetingType === "in-person" && (
        <div className="space-y-2">
          <Label htmlFor="location">Meeting Location</Label>
          <Input
            id="location"
            value={bookingData.location || ""}
            onChange={(e) =>
              setBookingData((prev) => ({
                ...prev,
                location: e.target.value,
              }))
            }
            placeholder="e.g., Library, Coffee Shop, Campus Building"
            required
          />
        </div>
      )}

      {/* Compensation Options */}
      <div className="space-y-3">
        <Label style={{ color: themeColors.text.primary }}>
          What would you like to offer the mentor?
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div
            onClick={() =>
              setBookingData((prev) => ({ ...prev, compensation: "ice-cream" }))
            }
            className={`p-4 border-2 rounded-lg transition-all duration-200 cursor-pointer ${
              bookingData.compensation === "ice-cream"
                ? "border-blue-500 shadow-md"
                : "border-gray-200 hover:border-blue-300 dark:border-gray-600 dark:hover:border-blue-500"
            }`}
            style={{
              backgroundColor:
                bookingData.compensation === "ice-cream"
                  ? themeColors.accent.primary + "20"
                  : actualBackgroundColors.secondary,
              borderColor:
                bookingData.compensation === "ice-cream"
                  ? themeColors.accent.primary
                  : themeColors.border.primary,
            }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍦</span>
              </div>
              <div>
                <h5
                  className="font-semibold"
                  style={{ color: themeColors.text.primary }}
                >
                  Free Ice Cream
                </h5>
                <p
                  className="text-sm"
                  style={{ color: themeColors.text.secondary }}
                >
                  Treat your mentor to a sweet session
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() =>
              setBookingData((prev) => ({ ...prev, compensation: "coffee" }))
            }
            className={`p-4 border-2 rounded-lg transition-all duration-200 cursor-pointer ${
              bookingData.compensation === "coffee"
                ? "border-green-500 shadow-md"
                : "border-gray-200 hover:border-green-300 dark:border-gray-600 dark:hover:border-green-500"
            }`}
            style={{
              backgroundColor:
                bookingData.compensation === "coffee"
                  ? themeColors.accent.success + "20"
                  : actualBackgroundColors.secondary,
              borderColor:
                bookingData.compensation === "coffee"
                  ? themeColors.accent.success
                  : themeColors.border.primary,
            }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">☕</span>
              </div>
              <div>
                <h5
                  className="font-semibold"
                  style={{ color: themeColors.text.primary }}
                >
                  Free Coffee
                </h5>
                <p
                  className="text-sm"
                  style={{ color: themeColors.text.secondary }}
                >
                  Fuel your mentor&apos;s energy
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() =>
              setBookingData((prev) => ({ ...prev, compensation: "free" }))
            }
            className={`p-4 border-2 rounded-lg transition-all duration-200 cursor-pointer ${
              bookingData.compensation === "free"
                ? "border-purple-500 shadow-md"
                : "border-gray-200 hover:border-purple-300 dark:border-gray-600 dark:hover:border-purple-500"
            }`}
            style={{
              backgroundColor:
                bookingData.compensation === "free"
                  ? themeColors.accent.warning + "20"
                  : actualBackgroundColors.secondary,
              borderColor:
                bookingData.compensation === "free"
                  ? themeColors.accent.warning
                  : themeColors.border.primary,
            }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎁</span>
              </div>
              <div>
                <h5
                  className="font-semibold"
                  style={{ color: themeColors.text.primary }}
                >
                  Free Gift
                </h5>
                <p
                  className="text-sm"
                  style={{ color: themeColors.text.secondary }}
                >
                  A small token of appreciation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          style={{
            borderColor: themeColors.border.primary,
            color: themeColors.text.primary,
          }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={
            !selectedDate ||
            !selectedTime ||
            !bookingData.subject ||
            !bookingData.description ||
            !bookingData.compensation
          }
          style={{
            backgroundColor: themeColors.accent.primary,
            color: "white",
          }}
          className="px-8 hover:opacity-90 transition-opacity"
        >
          Book Session
        </Button>
      </div>
    </form>
  );
};
