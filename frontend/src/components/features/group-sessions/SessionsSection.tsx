import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  Clock,
  Target,
  User,
  BookOpen,
  Plus,
} from "lucide-react";
import { Button } from "../../../design/system/button";
import { Badge } from "../../../design/system/badge";
import {
  GroupSession,
  TopicSubmission,
} from "../../../core/lib/data/groupSessions";
import { SessionDetailsDialog } from "./SessionDetailsDialog";
import { SessionCreationForm } from "./SessionCreationForm";
import { useEmailRouting } from "../../../core/hooks/useEmailRouting";
import { DeleteSessionButton } from "./DeleteSessionButton";
import { EditSessionButton } from "./EditSessionButton";
import { useSessionDeletion } from "../../../core/hooks/useSessionDeletion";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface SessionsSectionProps {
  groupSessions: GroupSession[];
  onSwitchToTopics: () => void;
  availableTopics: TopicSubmission[];
  onSessionCreate: (
    session: Omit<
      GroupSession,
      "id" | "createdAt" | "updatedAt" | "participants" | "currentParticipants"
    >
  ) => void;
  onSessionDelete?: (sessionId: string) => void;
  onSessionEdit?: (
    sessionId: string,
    updatedSession: Partial<GroupSession>
  ) => void;
}

export default function SessionsSection({
  groupSessions,
  onSwitchToTopics,
  availableTopics,
  onSessionCreate,
  onSessionDelete,
  onSessionEdit,
}: SessionsSectionProps) {
  const [selectedSession, setSelectedSession] = useState<GroupSession | null>(
    null
  );
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const { isMentor } = useEmailRouting();
  const { deleteSession } = useSessionDeletion();
  const { colors, isDarkMode } = useTheme();

  const handleDetailsClick = (session: GroupSession) => {
    setSelectedSession(session);
    setIsDetailsDialogOpen(true);
  };

  const handleCreateNewSession = () => {
    setIsCreateFormOpen(true);
  };

  const handleSessionCreate = (
    newSession: Omit<
      GroupSession,
      "id" | "createdAt" | "updatedAt" | "participants" | "currentParticipants"
    >
  ) => {
    onSessionCreate(newSession);
  };

  const handleSessionDelete = async (sessionId: string) => {
    try {
      await deleteSession(sessionId);
      // Call the parent handler to update the sessions list
      if (onSessionDelete) {
        onSessionDelete(sessionId);
      }
    } catch (error) {
      console.error("Failed to delete session:", error);
      // You could add error handling here (e.g., show a toast notification)
    }
  };

  const handleSessionEdit = async (
    sessionId: string,
    updatedSession: Partial<GroupSession>
  ) => {
    try {
      // Call the parent handler to update the sessions list
      if (onSessionEdit) {
        onSessionEdit(sessionId, updatedSession);
      }
    } catch (error) {
      console.error("Failed to edit session:", error);
      // You could add error handling here (e.g., show a toast notification)
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col space-y-4 mb-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h2
              className="text-xl font-bold mb-2 sm:text-2xl"
              style={{ color: isDarkMode ? "#ffffff" : "#111827" }}
            >
              Upcoming Group Sessions
            </h2>
            <p
              className="text-sm sm:text-base"
              style={{ color: isDarkMode ? "#d1d5db" : "#4b5563" }}
            >
              Create and manage interactive learning sessions using your
              expertise
            </p>
          </div>
          {isMentor && (
            <Button
              onClick={handleCreateNewSession}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center space-x-2 sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Session</span>
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6">
        {groupSessions.map((session, index) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="w-full"
          >
            <div
              className="border rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              style={{
                backgroundColor: colors.background.card,
                borderColor: colors.border.primary,
              }}
            >
              <div className="p-6">
                {/* Header Row */}
                <div className="flex items-start justify-between mb-4">
                  {/* Session Title */}
                  <h3
                    className="text-2xl font-bold leading-tight"
                    style={{ color: colors.text.primary }}
                  >
                    {session.topic.topic}
                  </h3>

                  {/* Action Buttons - Only shows for session creators */}
                  <div className="flex items-center space-x-2">
                    <EditSessionButton
                      session={session}
                      onEdit={handleSessionEdit}
                      className="p-2 text-green-600 hover:text-green-700 hover:bg-green-600/10 rounded-lg transition-all duration-200"
                      showAsIcon={true}
                    />
                    <DeleteSessionButton
                      session={session}
                      onDelete={handleSessionDelete}
                      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                      showAsIcon={true}
                    />
                  </div>
                </div>

                {/* Mentor and Date Row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={session.teacherImage || "/default-avatar.png"}
                      alt={`${session.teacherName || "Mentor"}'s profile`}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div>
                      <p
                        className="font-medium"
                        style={{ color: colors.text.primary }}
                      >
                        {session.teacherName || "Mentor"}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {session.scheduledDate} at {session.scheduledTime}
                      </p>
                    </div>
                  </div>

                  {/* Participants Count */}
                  <div className="text-center">
                    <div
                      className="text-2xl font-bold"
                      style={{ color: colors.text.primary }}
                    >
                      {session.currentParticipants}/{session.maxParticipants}
                    </div>
                    <div
                      className="text-sm"
                      style={{ color: colors.text.secondary }}
                    >
                      participants
                    </div>
                  </div>
                </div>

                {/* Session Description */}
                <div className="mb-6">
                  <p
                    className="text-base leading-relaxed p-4 rounded-xl"
                    style={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                      color: colors.text.secondary,
                      border: `1px solid ${isDarkMode ? "#374151" : "#e5e7eb"}`,
                    }}
                  >
                    {session.description ||
                      "Join this interactive learning session to enhance your skills."}
                  </p>
                </div>

                {/* Session Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg border"
                    style={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                      borderColor: isDarkMode ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <Target
                      className="w-4 h-4"
                      style={{ color: colors.text.secondary }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: colors.text.secondary }}
                    >
                      {session.category}
                    </span>
                  </div>

                  <div
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg border"
                    style={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                      borderColor: isDarkMode ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <User
                      className="w-4 h-4"
                      style={{ color: colors.text.secondary }}
                    />
                    <span
                      className="text-sm font-medium capitalize"
                      style={{ color: colors.text.secondary }}
                    >
                      {session.difficulty}
                    </span>
                  </div>

                  <div
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg border"
                    style={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                      borderColor: isDarkMode ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <Clock
                      className="w-4 h-4"
                      style={{ color: colors.text.secondary }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: colors.text.secondary }}
                    >
                      {session.duration} min
                    </span>
                  </div>

                  <div
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg border"
                    style={{
                      backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                      borderColor: isDarkMode ? "#374151" : "#e5e7eb",
                    }}
                  >
                    <Users
                      className="w-4 h-4"
                      style={{ color: colors.text.secondary }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: colors.text.secondary }}
                    >
                      {session.currentParticipants} joined
                    </span>
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDetailsClick(session)}
                    className="px-4 py-2"
                    style={{
                      borderColor: colors.border.primary,
                      color: colors.text.primary,
                      backgroundColor: colors.background.primary,
                    }}
                  >
                    View Details
                  </Button>

                  <Button
                    onClick={() => handleDetailsClick(session)}
                    className="px-6 py-2"
                    style={{
                      backgroundColor: "#58CC02",
                      color: "white",
                    }}
                  >
                    Join Group Session
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {groupSessions.length === 0 && (
        <div className="text-center py-12">
          <Users
            className="w-10 h-10 mx-auto mb-4"
            style={{ color: isDarkMode ? "#6b7280" : "#9ca3af" }}
          />
          <h3
            className="mb-3 text-xl font-semibold"
            style={{ color: isDarkMode ? "#ffffff" : "#111827" }}
          >
            No Sessions Yet
          </h3>
          <p
            className="mb-6"
            style={{ color: isDarkMode ? "#d1d5db" : "#4b5563" }}
          >
            Start sharing your expertise by creating a group learning session!
          </p>
          <Button
            onClick={onSwitchToTopics}
            className="bg-[#58CC02] hover:bg-[#46A302] text-white font-semibold px-6 py-3 rounded-xl"
          >
            Submit a Topic
          </Button>
        </div>
      )}

      {/* Session Details Dialog */}
      <SessionDetailsDialog
        session={selectedSession}
        isOpen={isDetailsDialogOpen}
        onClose={() => {
          setIsDetailsDialogOpen(false);
          setSelectedSession(null);
        }}
        onEdit={handleSessionEdit}
      />

      {/* Session Creation Form */}
      <SessionCreationForm
        isOpen={isCreateFormOpen}
        onClose={() => setIsCreateFormOpen(false)}
        availableTopics={availableTopics}
        onSubmit={handleSessionCreate}
      />
    </motion.div>
  );
}
