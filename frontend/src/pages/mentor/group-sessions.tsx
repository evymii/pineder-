import { useState, useEffect } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import { useTheme } from "../../core/contexts/ThemeContext";
import { Layout } from "../../components/layout/Layout";
import {
  GroupSessionsTabs,
  ThemeSwitcher,
} from "../../components/features/group-sessions";
import TopicsSection from "../../components/features/group-sessions/TopicsSection";
import SessionsSection from "../../components/features/group-sessions/SessionsSection";
import { TopicEditModal } from "../../components/features/group-sessions/TopicEditModal";
import {
  TopicSubmission,
  GroupSession,
  TopicVote,
  mockTopicSubmissions,
  mockGroupSessions,
  mockTopicVotes,
} from "../../core/lib/data/groupSessions";

export default function MentorGroupSessionsPage() {
  const { colors, setColorTheme } = useTheme();
  const [topics, setTopics] = useState<TopicSubmission[]>([]);
  const [groupSessions, setGroupSessions] = useState<GroupSession[]>([]);
  const [votes, setVotes] = useState<TopicVote[]>([]);
  const [activeTab, setActiveTab] = useState<"topics" | "sessions">("topics");
  const [editingTopic, setEditingTopic] = useState<TopicSubmission | null>(
    null
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Set blue theme as default for this page
  useEffect(() => {
    setColorTheme("blue");
  }, [setColorTheme]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTopics = localStorage.getItem("group-topics");
      const savedVotes = localStorage.getItem("group-votes");
      const savedGroupSessions = localStorage.getItem("group-sessions");

      if (savedTopics) {
        setTopics(JSON.parse(savedTopics));
      } else {
        setTopics(mockTopicSubmissions);
      }
      if (savedVotes) {
        setVotes(JSON.parse(savedVotes));
      } else {
        setVotes(mockTopicVotes);
      }
      if (savedGroupSessions) {
        setGroupSessions(JSON.parse(savedGroupSessions));
      } else {
        setGroupSessions(mockGroupSessions);
      }
    }
  }, []);

  const handleTopicSubmit = (
    topic: Omit<TopicSubmission, "id" | "submittedAt" | "status">
  ) => {
    console.log("Main page: Handling topic submission:", topic);

    try {
      // Validate the topic data
      if (!topic.topic || !topic.description || !topic.category) {
        console.error("Invalid topic data:", topic);
        alert("Please fill in all required fields");
        return;
      }

      const newTopic: TopicSubmission = {
        ...topic,
        id: Date.now().toString(),
        submittedAt: new Date().toISOString(),
        status: "pending",
      };

      console.log("Created new topic:", newTopic);

      const updatedTopics = [...topics, newTopic];
      setTopics(updatedTopics);

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("group-topics", JSON.stringify(updatedTopics));
        console.log("Topics saved to localStorage");
      }

      console.log("Topic submission completed successfully");
    } catch (error) {
      console.error("Error in handleTopicSubmit:", error);
      alert("Failed to submit topic. Please try again.");
    }
  };

  const handleVote = (topicId: string, vote: "upvote" | "downvote") => {
    console.log("handleVote called:", { topicId, vote });

    const updatedVotes = [...votes];
    const existingVoteIndex = updatedVotes.findIndex(
      (v) => v.topicId === topicId && v.studentId === "student1"
    );

    if (existingVoteIndex >= 0) {
      console.log("Updating existing vote at index:", existingVoteIndex);
      updatedVotes[existingVoteIndex].vote = vote;
    } else {
      console.log("Adding new vote");
      updatedVotes.push({
        id: Date.now().toString(),
        topicId,
        studentId: "student1",
        studentName: "Alex Chen",
        vote,
        createdAt: new Date().toISOString(),
      });
    }

    console.log("Updated votes:", updatedVotes);
    setVotes(updatedVotes);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-votes", JSON.stringify(updatedVotes));
    }
  };

  const handleEdit = (topic: TopicSubmission) => {
    setEditingTopic(topic);
    setIsEditModalOpen(true);
  };

  const handleDelete = (topicId: string) => {
    const updatedTopics = topics.filter((topic) => topic.id !== topicId);
    setTopics(updatedTopics);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-topics", JSON.stringify(updatedTopics));
    }
  };

  const handleTopicUpdate = (updatedTopic: TopicSubmission) => {
    const updatedTopics = topics.map((topic) =>
      topic.id === updatedTopic.id ? updatedTopic : topic
    );
    setTopics(updatedTopics);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-topics", JSON.stringify(updatedTopics));
    }

    setIsEditModalOpen(false);
    setEditingTopic(null);
  };

  const handleSessionCreate = (
    session: Omit<
      GroupSession,
      "id" | "createdAt" | "updatedAt" | "participants" | "currentParticipants"
    >
  ) => {
    const newSession: GroupSession = {
      ...session,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      participants: [],
      currentParticipants: 0,
    };
    const updatedSessions = [...groupSessions, newSession];
    setGroupSessions(updatedSessions);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-sessions", JSON.stringify(updatedSessions));
    }
  };

  const handleSessionDelete = (sessionId: string) => {
    const updatedSessions = groupSessions.filter(
      (session) => session.id !== sessionId
    );
    setGroupSessions(updatedSessions);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-sessions", JSON.stringify(updatedSessions));
    }
  };

  const handleSessionEdit = (
    sessionId: string,
    updates: Partial<GroupSession>
  ) => {
    const updatedSessions = groupSessions.map((session) =>
      session.id === sessionId ? { ...session, ...updates } : session
    );
    setGroupSessions(updatedSessions);

    if (typeof window !== "undefined") {
      localStorage.setItem("group-sessions", JSON.stringify(updatedSessions));
    }
  };

  return (
    <Layout>
      <Head>
        <title>Group Sessions | Mentor Dashboard | Pineder</title>
        <meta
          name="description"
          content="Manage group sessions and topics as a mentor"
        />
      </Head>

      <div
        className="min-h-screen w-full"
        style={{ backgroundColor: colors.background.primary }}
      >
        <div className="w-full max-w-sm mx-auto px-4 py-4 sm:max-w-2xl sm:px-6 sm:py-8 lg:max-w-4xl">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div className="flex-1">
                <h1
                  className="mb-2 text-xl font-bold text-center sm:text-left sm:text-2xl md:text-3xl lg:text-4xl"
                  style={{ color: colors.text.primary }}
                >
                  Group Sessions Management
                </h1>
                <p
                  className="text-sm text-center sm:text-left sm:text-base"
                  style={{ color: colors.text.secondary }}
                >
                  Create and manage group learning sessions with your students
                </p>
              </div>
              <div className="flex justify-center sm:justify-end">
                <ThemeSwitcher />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <GroupSessionsTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {/* Content */}
          {activeTab === "topics" ? (
            <TopicsSection
              topics={topics}
              votes={votes}
              onVote={handleVote}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onTopicSubmit={handleTopicSubmit}
            />
          ) : (
            <SessionsSection
              groupSessions={groupSessions}
              onSwitchToTopics={() => setActiveTab("topics")}
              availableTopics={topics}
              onSessionCreate={handleSessionCreate}
              onSessionDelete={handleSessionDelete}
              onSessionEdit={handleSessionEdit}
            />
          )}
        </div>
      </div>

      {/* Edit Topic Modal */}
      {editingTopic && (
        <TopicEditModal
          topic={editingTopic}
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingTopic(null);
          }}
          onSave={handleTopicUpdate}
        />
      )}
    </Layout>
  );
}
