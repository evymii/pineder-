import { useState, useEffect, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import {
  Session,
  SessionFilters,
  SessionBooking,
  PaginatedResponse,
} from "../../../types";
import { useApiCall, useDebounce } from "../common";
import { sessionApi } from "../../lib/api";

export function useSessions() {
  const { user, isSignedIn } = useUser();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [filters, setFilters] = useState<SessionFilters>({});
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const debouncedFilters = useDebounce(filters, 300);

  const {
    execute: fetchSessions,
    isLoading: isLoadingSessions,
    error: sessionsError,
  } = useApiCall<PaginatedResponse<Session>>();
  const {
    execute: createSession,
    isLoading: isCreatingSession,
    error: createSessionError,
  } = useApiCall<Session>();
  const {
    execute: updateSession,
    isLoading: isUpdatingSession,
    error: updateSessionError,
  } = useApiCall<Session>();
  const {
    execute: deleteSession,
    isLoading: isDeletingSession,
    error: deleteSessionError,
  } = useApiCall<void>();

  // Fetch sessions with filters and pagination
  const loadSessions = useCallback(
    async (params?: Partial<SessionFilters>) => {
      if (!isSignedIn || !user) return;

      try {
        const searchParams = {
          page: pagination.page,
          limit: pagination.limit,
          ...filters,
          ...params,
        };

        const result = await fetchSessions(async () => {
          // Determine user role based on email domain
          const email = user.emailAddresses[0]?.emailAddress || "";
          let role = "student"; // default
          if (email.endsWith("@gmail.com")) {
            role = "mentor";
          } else if (email.endsWith("@nest.edu.mn")) {
            role = "student";
          }

          const headers = {
            "Content-Type": "application/json",
            "x-user-role": role,
            "x-user-email": email,
            "x-user-id": user.id || "",
            "x-user-firstname": user.firstName || "",
            "x-user-lastname": user.lastName || "",
          };

          const endpoint =
            role === "student"
              ? "/api/sessions/bookings/student"
              : "/api/sessions/mentor/all";

          const response = await fetch(
            `${
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555"
            }${endpoint}`,
            { headers }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (data.success) {
            // Transform backend data to match frontend format
            const transformedSessions = data.data.map((session: any) => ({
              id: session._id,
              title: session.title,
              description: session.description || "",
              mentorId: session.mentorId?._id || session.mentorId,
              studentId: session.studentId?._id || session.studentId,
              startTime: new Date(session.startTime),
              endTime: new Date(session.endTime),
              status: session.status,
              subject: session.subject || "General",
              notes: session.notes || "",
              rating: session.rating || 0,
              feedback: session.feedback || "",
            }));

            return {
              data: transformedSessions,
              total: data.pagination?.total || transformedSessions.length,
              page: data.pagination?.page || 1,
              limit: data.pagination?.limit || transformedSessions.length,
              totalPages: data.pagination?.totalPages || 1,
            };
          } else {
            throw new Error(data.error || "Failed to fetch sessions");
          }
        });

        if (result) {
          setSessions(result.data);
          setPagination({
            page: result.page,
            limit: result.limit,
            total: result.total,
            totalPages: result.totalPages,
          });
        }
      } catch (error) {
        console.error("Failed to load sessions:", error);
      }
    },
    [
      isSignedIn,
      user,
      user?.emailAddresses,
      user?.firstName,
      user?.id,
      user?.lastName,
      pagination.page,
      pagination.limit,
      filters,
      fetchSessions,
    ]
  );

  // Create new session
  const bookSession = useCallback(
    async (sessionData: SessionBooking) => {
      if (!isSignedIn) return;

      try {
        const result = await createSession(async () => {
          const email = user.emailAddresses[0]?.emailAddress || "";
          let role = "student"; // default
          if (email.endsWith("@gmail.com")) {
            role = "mentor";
          } else if (email.endsWith("@nest.edu.mn")) {
            role = "student";
          }

          const headers = {
            "Content-Type": "application/json",
            "x-user-role": role,
            "x-user-email": email,
            "x-user-id": user.id || "",
            "x-user-firstname": user.firstName || "",
            "x-user-lastname": user.lastName || "",
          };

          const response = await fetch(
            `${
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555"
            }/api/sessions`,
            {
              method: "POST",
              headers,
              body: JSON.stringify(sessionData),
            }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (data.success) {
            return {
              id: data.data._id,
              title: data.data.title,
              description: data.data.description || "",
              mentorId: data.data.mentorId?._id || data.data.mentorId,
              studentId: data.data.studentId?._id || data.data.studentId,
              startTime: new Date(data.data.startTime),
              endTime: new Date(data.data.endTime),
              status: data.data.status,
              subject: data.data.subject || "General",
              notes: data.data.notes || "",
              rating: data.data.rating || 0,
              feedback: data.data.feedback || "",
            };
          } else {
            throw new Error(data.error || "Failed to create session");
          }
        });

        if (result) {
          setSessions((prev) => [result, ...prev]);
          return result;
        }
      } catch (error) {
        console.error("Failed to book session:", error);
        throw error;
      }
    },
    [
      isSignedIn,
      user,
      user?.emailAddresses,
      user?.firstName,
      user?.id,
      user?.lastName,
      createSession,
    ]
  );

  // Update existing session
  const editSession = useCallback(
    async (sessionId: string, updates: Partial<Session>) => {
      if (!isSignedIn) return;

      try {
        const result = await updateSession(async () => {
          const email = user.emailAddresses[0]?.emailAddress || "";
          let role = "student"; // default
          if (email.endsWith("@gmail.com")) {
            role = "mentor";
          } else if (email.endsWith("@nest.edu.mn")) {
            role = "student";
          }

          const headers = {
            "Content-Type": "application/json",
            "x-user-role": role,
            "x-user-email": email,
            "x-user-id": user.id || "",
            "x-user-firstname": user.firstName || "",
            "x-user-lastname": user.lastName || "",
          };

          const response = await fetch(
            `${
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555"
            }/api/sessions/${sessionId}`,
            {
              method: "PUT",
              headers,
              body: JSON.stringify(updates),
            }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (data.success) {
            return {
              id: data.data._id,
              title: data.data.title,
              description: data.data.description || "",
              mentorId: data.data.mentorId?._id || data.data.mentorId,
              studentId: data.data.studentId?._id || data.data.studentId,
              startTime: new Date(data.data.startTime),
              endTime: new Date(data.data.endTime),
              status: data.data.status,
              subject: data.data.subject || "General",
              notes: data.data.notes || "",
              rating: data.data.rating || 0,
              feedback: data.data.feedback || "",
            };
          } else {
            throw new Error(data.error || "Failed to update session");
          }
        });

        if (result) {
          setSessions((prev) =>
            prev.map((s) => (s.id === sessionId ? { ...s, ...result } : s))
          );
          return result;
        }
      } catch (error) {
        console.error("Failed to update session:", error);
        throw error;
      }
    },
    [
      isSignedIn,
      user,
      user?.emailAddresses,
      user?.firstName,
      user?.id,
      user?.lastName,
      updateSession,
    ]
  );

  // Delete session
  const cancelSession = useCallback(
    async (sessionId: string, reason?: string) => {
      if (!isSignedIn) return;

      try {
        await deleteSession(async () => {
          const email = user.emailAddresses[0]?.emailAddress || "";
          let role = "student"; // default
          if (email.endsWith("@gmail.com")) {
            role = "mentor";
          } else if (email.endsWith("@nest.edu.mn")) {
            role = "student";
          }

          const headers = {
            "Content-Type": "application/json",
            "x-user-role": role,
            "x-user-email": email,
            "x-user-id": user.id || "",
            "x-user-firstname": user.firstName || "",
            "x-user-lastname": user.lastName || "",
          };

          const response = await fetch(
            `${
              process.env.NEXT_PUBLIC_API_URL || "http://localhost:5555"
            }/api/sessions/${sessionId}`,
            {
              method: "DELETE",
              headers,
            }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (!data.success) {
            throw new Error(data.error || "Failed to delete session");
          }
        });

        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      } catch (error) {
        console.error("Failed to cancel session:", error);
        throw error;
      }
    },
    [
      isSignedIn,
      user,
      user?.emailAddresses,
      user?.firstName,
      user?.id,
      user?.lastName,
      deleteSession,
    ]
  );

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<SessionFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPagination((prev) => ({ ...prev, page: 1 })); // Reset to first page
  }, []);

  // Clear filters
  const clearFilters = useCallback(() => {
    setFilters({});
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  // Change page
  const changePage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  // Change limit
  const changeLimit = useCallback((limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  }, []);

  // Refresh sessions
  const refreshSessions = useCallback(() => {
    loadSessions();
  }, [loadSessions]);

  // Load sessions when dependencies change
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  // Computed values
  const hasSessions = sessions.length > 0;
  const hasFilters = Object.keys(filters).length > 0;
  const canLoadMore = pagination.page < pagination.totalPages;
  const isLoadingMore = isLoadingSessions && pagination.page > 1;
  const upcomingSessions = sessions.filter((s) => s.status === "scheduled");
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const cancelledSessions = sessions.filter((s) => s.status === "cancelled");

  return {
    // State
    sessions,
    filters,
    pagination,
    selectedSession,

    // Loading states
    isLoading: isLoadingSessions,
    isCreatingSession,
    isUpdatingSession,
    isDeletingSession,
    isLoadingMore,

    // Errors
    sessionsError,
    createSessionError,
    updateSessionError,
    deleteSessionError,

    // Actions
    loadSessions,
    bookSession,
    editSession,
    cancelSession,
    updateFilters,
    clearFilters,
    changePage,
    changeLimit,
    refreshSessions,

    // Computed values
    hasSessions,
    hasFilters,
    canLoadMore,
    totalSessions: pagination.total,
    currentPage: pagination.page,
    totalPages: pagination.totalPages,
    upcomingSessions,
    completedSessions,
    cancelledSessions,
    upcomingSessionsCount: upcomingSessions.length,
    completedSessionsCount: completedSessions.length,
    cancelledSessionsCount: cancelledSessions.length,
  };
}
