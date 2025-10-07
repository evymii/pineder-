import React from "react";
import { useTheme } from "../../../core/contexts/ThemeContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
} from "../../../design/system/dialog";
import { TeacherInfoHeader } from "./TeacherInfoHeader";
import { BookingForm } from "./BookingForm";

interface Teacher {
  id: string | number;
  name: string;
  avatar?: string;
  expertise: string[];
  rating: number;
  totalStudents?: number;
  totalSessions?: number;
  sessions?: number;
  hourlyRate?: number;
  location: string;
  availability?: string;
  nextAvailable?: string;
  description?: string;
  about?: string;
  role?: string;
  company?: string;
}

interface SessionBookingDialogProps {
  teacher?: Teacher | null;
  mentor?: any | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (bookingData: BookingData) => void;
  colors?: any;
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
}

const SessionBookingDialog: React.FC<SessionBookingDialogProps> = ({
  teacher,
  mentor,
  isOpen,
  onClose,
  onConfirm,
  colors,
}) => {
  const { colors: themeColors, isDarkMode } = useTheme();
  // Use either teacher or mentor
  const currentTeacher = teacher || mentor;

  if (!currentTeacher) return null;

  const handleSubmit = (bookingData: BookingData) => {
    onConfirm(bookingData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
        style={{
          backgroundColor: isDarkMode ? "#000000" : "#ffffff",
          borderColor: themeColors.border.primary,
          borderWidth: "1px",
        }}
      >
        <DialogHeader>
          <TeacherInfoHeader teacher={currentTeacher} colors={themeColors} />
        </DialogHeader>

        <BookingForm
          teacher={currentTeacher}
          onSubmit={handleSubmit}
          onCancel={onClose}
          colors={themeColors}
        />
      </DialogContent>
    </Dialog>
  );
};

export default SessionBookingDialog;
