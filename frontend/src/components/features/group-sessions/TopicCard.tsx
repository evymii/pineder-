import React, { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import {
  Target,
  ThumbsUp,
  ThumbsDown,
  User,
  Calendar,
  Clock,
  Edit3,
  Trash2,
} from "lucide-react";
import { Button } from "../../../design/system/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../design/system/alert-dialog";
import { AnswerModal } from "./AnswerModal";
import { ViewAllAnswersModal } from "./ViewAllAnswersModal";
import { TopicSubmission } from "../../../core/lib/data/groupSessions";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface TopicCardProps {
  topic: TopicSubmission;
  upvotes: number;
  downvotes: number;
  totalVotes: number;
  userVote: "upvote" | "downvote" | null;
  onVote: (topicId: string, voteType: "upvote" | "downvote") => void;
  onEdit?: (topic: TopicSubmission) => void;
  onDelete?: (topicId: string) => void;
  responseCount: number;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  upvotes,
  downvotes,
  totalVotes,
  userVote,
  onVote,
  onEdit,
  onDelete,
  responseCount,
}) => {
  const { user } = useUser();
  const { colors, isDarkMode } = useTheme();
  const [isAnswerModalOpen, setIsAnswerModalOpen] = useState(false);
  const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);
  const [answers, setAnswers] = useState<
    Array<{
      id: string;
      content: string;
      authorName: string;
      authorImage?: string;
      createdAt: string;
      upvotes: number;
      downvotes: number;
      userVote?: "upvote" | "downvote" | null;
      replies?: Array<{
        id: string;
        content: string;
        authorName: string;
        authorImage?: string;
        createdAt: string;
        upvotes: number;
        downvotes: number;
        userVote?: "upvote" | "downvote" | null;
      }>;
    }>
  >([]);

  const handleVote = (topicId: string, voteType: "upvote" | "downvote") => {
    console.log("Voting on topic:", topicId, "with vote:", voteType);
    onVote(topicId, voteType);
  };

  const handleAnswerSubmit = async (answer: string) => {
    // In real app, this would send the answer to an API
    console.log("Submitting answer:", answer);

    // Create new answer object
    const newAnswer = {
      id: Date.now().toString(),
      content: answer,
      authorName: user?.fullName || user?.firstName || "Anonymous User",
      authorImage: user?.imageUrl,
      createdAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
      replies: [],
    };

    // Add answer to local state
    setAnswers((prev) => [...prev, newAnswer]);

    // TODO: Send answer to backend API
    // await submitAnswerToBackend(topic.id, answer);

    console.log("Answer submitted for topic:", topic.id);
  };

  const handleReplySubmit = async (answerId: string, replyContent: string) => {
    console.log("Submitting reply to answer:", answerId, replyContent);

    // Create new reply object
    const newReply = {
      id: Date.now().toString(),
      content: replyContent,
      authorName: user?.fullName || user?.firstName || "Anonymous User",
      authorImage: user?.imageUrl,
      createdAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
    };

    // Add reply to the specific answer
    setAnswers((prev) =>
      prev.map((answer) =>
        answer.id === answerId
          ? { ...answer, replies: [...(answer.replies || []), newReply] }
          : answer
      )
    );

    console.log("Reply submitted for answer:", answerId);
  };

  const handleVoteAnswer = (
    answerId: string,
    voteType: "upvote" | "downvote"
  ) => {
    console.log("Voting on answer:", answerId, "vote:", voteType);

    setAnswers((prev) =>
      prev.map((answer) => {
        if (answer.id !== answerId) return answer;

        // Check if user already voted
        if (answer.userVote === voteType) {
          // User is clicking the same vote again - remove the vote
          return {
            ...answer,
            upvotes:
              voteType === "upvote" ? answer.upvotes - 1 : answer.upvotes,
            downvotes:
              voteType === "downvote" ? answer.downvotes - 1 : answer.downvotes,
            userVote: null,
          };
        } else if (answer.userVote) {
          // User is changing their vote
          const oldVote = answer.userVote;
          return {
            ...answer,
            upvotes:
              answer.upvotes +
              (voteType === "upvote" ? 1 : -1) +
              (oldVote === "upvote" ? -1 : 0),
            downvotes:
              answer.downvotes +
              (voteType === "downvote" ? 1 : -1) +
              (oldVote === "downvote" ? -1 : 0),
            userVote: voteType,
          };
        } else {
          // User is voting for the first time
          return {
            ...answer,
            upvotes:
              voteType === "upvote" ? answer.upvotes + 1 : answer.upvotes,
            downvotes:
              voteType === "downvote" ? answer.downvotes + 1 : answer.downvotes,
            userVote: voteType,
          };
        }
      })
    );

    // TODO: Send vote to backend API
    // await submitVoteToBackend(answerId, voteType);
  };

  const handleVoteReply = (
    answerId: string,
    replyId: string,
    voteType: "upvote" | "downvote"
  ) => {
    console.log("Voting on reply:", replyId, "vote:", voteType);

    setAnswers((prev) =>
      prev.map((answer) => {
        if (answer.id !== answerId) return answer;

        return {
          ...answer,
          replies:
            answer.replies?.map((reply) => {
              if (reply.id !== replyId) return reply;

              // Check if user already voted
              if (reply.userVote === voteType) {
                // User is clicking the same vote again - remove the vote
                return {
                  ...reply,
                  upvotes:
                    voteType === "upvote" ? reply.upvotes - 1 : reply.upvotes,
                  downvotes:
                    voteType === "downvote"
                      ? reply.downvotes - 1
                      : reply.downvotes,
                  userVote: null,
                };
              } else if (reply.userVote) {
                // User is changing their vote
                const oldVote = reply.userVote;
                return {
                  ...reply,
                  upvotes:
                    reply.upvotes +
                    (voteType === "upvote" ? 1 : -1) +
                    (oldVote === "upvote" ? -1 : 0),
                  downvotes:
                    reply.downvotes +
                    (voteType === "downvote" ? 1 : -1) +
                    (oldVote === "downvote" ? -1 : 0),
                  userVote: voteType,
                };
              } else {
                // User is voting for the first time
                return {
                  ...reply,
                  upvotes:
                    voteType === "upvote" ? reply.upvotes + 1 : reply.upvotes,
                  downvotes:
                    voteType === "downvote"
                      ? reply.downvotes + 1
                      : reply.downvotes,
                  userVote: voteType,
                };
              }
            }) || [],
        };
      })
    );

    // TODO: Send vote to backend API
    // await submitVoteReplyToBackend(answerId, replyId, voteType);
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <div
        className="overflow-hidden transition-all duration-300 border shadow-lg rounded-2xl hover:shadow-xl"
        style={{
          backgroundColor: colors.background.card,
          borderColor: colors.border.primary,
        }}
      >
        <div className="p-6">
          {/* Header Row */}
          <div className="flex items-start justify-between mb-4">
            {/* Category Badge */}
            <span
              className="px-4 py-2 text-sm font-semibold rounded-full shadow-sm"
              style={{
                background: "linear-gradient(135deg, #16a34a, #15803d)",
                color: "white",
              }}
            >
              {topic.category}
            </span>

            {/* Action Buttons - Only show for topic creator */}
            <div className="flex items-center space-x-2">
              {onEdit && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onEdit(topic)}
                  className="p-2 text-green-600 hover:text-green-700 hover:bg-green-600/10 rounded-lg transition-all duration-200"
                >
                  <Edit3 className="w-4 h-4" />
                </motion.button>
              )}

              {onDelete && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-red-500 transition-all duration-200 rounded-lg hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="max-w-md p-6 mx-4 bg-white border-0 shadow-2xl rounded-3xl sm:p-8">
                    <AlertDialogHeader className="text-center">
                      <AlertDialogTitle className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
                        Delete Topic
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-base leading-relaxed text-gray-600">
                        Are you sure you want to delete &quot;{topic.topic}
                        &quot;? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-col gap-3 mt-6 sm:flex-row">
                      <AlertDialogCancel className="flex-1 px-6 py-3 font-semibold text-gray-700 transition-all duration-300 bg-gray-100 border-0 rounded-2xl hover:bg-gray-200 hover:scale-105">
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => onDelete(topic.id)}
                        className="flex-1 px-6 py-3 rounded-2xl font-semibold bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-600/30 border-2 border-green-600 transition-all duration-300 hover:scale-105 transform"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          </div>

          {/* Topic Title */}
          <h3
            className="mb-6 text-3xl font-bold leading-tight"
            style={{ color: colors.text.primary }}
          >
            {topic.topic}
          </h3>

          {/* Topic Description */}
          <div className="mb-6">
            <p
              className="p-6 text-lg leading-relaxed rounded-xl"
              style={{
                backgroundColor: isDarkMode ? "#1f2937" : "#f9fafb",
                color: colors.text.secondary,
                border: `1px solid ${isDarkMode ? "#374151" : "#e5e7eb"}`,
              }}
            >
              {topic.description || "Tell us more about what you want to learn"}
            </p>
          </div>

          {/* Action Buttons Row */}
          <div className="flex items-center justify-between">
            {/* Vote Buttons */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleVote(topic.id, "upvote")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  userVote === "upvote"
                    ? "bg-green-600/10 text-green-600 border-2 border-green-600"
                    : "bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-600"
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span className="font-medium">{upvotes}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleVote(topic.id, "downvote")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  userVote === "downvote"
                    ? "bg-red-600/10 text-red-600 border-2 border-red-600"
                    : "bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600"
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
                <span className="font-medium">{downvotes}</span>
              </motion.button>
            </div>

            {/* Reply Button */}
            <Button
              onClick={() => setIsAnswerModalOpen(true)}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              Reply
            </Button>
          </div>
        </div>
      </div>

      {/* Answer Modal */}
      <AnswerModal
        isOpen={isAnswerModalOpen}
        onClose={() => setIsAnswerModalOpen(false)}
        topicTitle={topic.topic}
        studentName={topic.studentName}
        onAnswerSubmit={handleAnswerSubmit}
        onReplySubmit={handleReplySubmit}
        onVoteAnswer={handleVoteAnswer}
        onVoteReply={handleVoteReply}
        existingAnswers={answers}
      />

      {/* View All Answers Modal */}
      <ViewAllAnswersModal
        isOpen={isViewAllModalOpen}
        onClose={() => setIsViewAllModalOpen(false)}
        topicTitle={topic.topic}
        studentName={topic.studentName}
        answers={answers}
        onVoteAnswer={handleVoteAnswer}
      />
    </motion.div>
  );
};
