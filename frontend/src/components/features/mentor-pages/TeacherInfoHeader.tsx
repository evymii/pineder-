import React from "react";
import { Star, MapPin, Users } from "lucide-react";
import { Badge } from "../../../design/system/badge";

interface Teacher {
  id?: string | number;
  _id?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  email?: string;
  expertise?: string[];
  specialties?: string[];
  rating: number;
  totalStudents?: number;
  totalSessions?: number;
  sessions?: number;
  hourlyRate?: number;
  location?: string;
  availability?: string;
  nextAvailable?: string;
  description?: string;
  about?: string;
  role?: string;
  company?: string;
  userId?: {
    firstName: string;
    lastName: string;
    avatar?: string;
    email?: string;
  };
}

interface TeacherInfoHeaderProps {
  teacher: Teacher;
  colors?: any;
}

export const TeacherInfoHeader: React.FC<TeacherInfoHeaderProps> = ({
  teacher,
  colors,
}) => {
  const themeColors = colors || {
    text: {
      primary: "#000000",
      secondary: "#6b7280",
    },
  };

  const teacherName = teacher.name || `${teacher.firstName || teacher.userId?.firstName || ''} ${teacher.lastName || teacher.userId?.lastName || ''}`.trim() || 'Mentor';
  const teacherEmail = teacher.userId?.email || teacher.email || 'mentor@example.com';

  return (
    <div className="space-y-4">
      {/* Teacher Basic Info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-16 h-16 font-bold text-white rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-xl">
          {teacherName.charAt(0)}
        </div>
        <div className="flex-1">
          <h3
            className="text-2xl font-bold mb-2"
            style={{ color: themeColors.text.primary }}
          >
            Book Session with {teacherName}
          </h3>
          <div className="flex items-center gap-4 text-sm mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span style={{ color: themeColors.text.secondary }}>
                {teacher.rating} ({teacher.totalSessions || teacher.sessions || 0} sessions)
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span style={{ color: themeColors.text.secondary }}>
                ${teacher.hourlyRate || 0}/hr
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span style={{ color: themeColors.text.secondary }}>
              📧 {teacherEmail}
            </span>
          </div>
        </div>
      </div>

      {/* Teacher Details */}
      <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin
              className="w-4 h-4"
              style={{ color: themeColors.text.secondary }}
            />
            <span
              className="text-sm"
              style={{ color: themeColors.text.secondary }}
            >
              {teacher.location}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Users
              className="w-4 h-4"
              style={{ color: themeColors.text.secondary }}
            />
            <span
              className="text-sm"
              style={{ color: themeColors.text.secondary }}
            >
              {teacher.totalStudents || 0} students
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {(teacher.expertise || teacher.specialties || [])
            .slice(0, 5)
            .map((skill: string, index: number) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
        </div>
      </div>
    </div>
  );
};
