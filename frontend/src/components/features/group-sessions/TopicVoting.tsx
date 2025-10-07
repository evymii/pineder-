import React, { useState } from "react";
import { Lightbulb } from "lucide-react";
import { TopicCard } from "./TopicCard";
import { TopicDetailsModal } from "./TopicDetailsModal";
import { TopicSubmission } from "../../../core/lib/data/groupSessions";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface TopicVotingProps {
  topics: TopicSubmission[];
  onVote: (topicId: string, voteType: "upvote" | "downvote") => void;
  onEdit?: (topic: TopicSubmission) => void;
  onDelete?: (topicId: string) => void;
  getVoteCount: (topicId: string, voteType: "upvote" | "downvote") => number;
  getUserVote: (topicId: string) => "upvote" | "downvote" | null;
}

const TopicVoting: React.FC<TopicVotingProps> = ({
  topics,
  onVote,
  onEdit,
  onDelete,
  getVoteCount,
  getUserVote,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<TopicSubmission | null>(
    null
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const { isDarkMode } = useTheme();

  const sortedTopics = topics.sort((a, b) => {
    const aVotes =
      getVoteCount(a.id, "upvote") - getVoteCount(a.id, "downvote");
    const bVotes =
      getVoteCount(b.id, "upvote") - getVoteCount(b.id, "downvote");
    return bVotes - aVotes;
  });

  const openDetails = (topic: TopicSubmission) => {
    setSelectedTopic(topic);
    setIsDetailsOpen(true);
  };

  const closeDetails = () => {
    setIsDetailsOpen(false);
    setSelectedTopic(null);
  };

  if (!topics || topics.length === 0) {
    return (
      <div className="py-12 text-center">
        <Lightbulb
          className="w-16 h-16 mx-auto mb-4"
          style={{ color: isDarkMode ? "#6b7280" : "#9ca3af" }}
        />
        <h3
          className="mb-2 text-xl font-semibold"
          style={{ color: isDarkMode ? "#ffffff" : "#4b5563" }}
        >
          No topics available
        </h3>
        <p style={{ color: isDarkMode ? "#d1d5db" : "#6b7280" }}>
          Be the first to submit a learning topic!
        </p>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-full space-y-6">
      {/* Topics Grid - Vertical Layout */}
      <div className="grid grid-cols-1 gap-6 pb-6">
        {sortedTopics.map((topic) => {
          const upvotes = getVoteCount(topic.id, "upvote");
          const downvotes = getVoteCount(topic.id, "downvote");
          const totalVotes = upvotes - downvotes;
          const userVote = getUserVote(topic.id);

          return (
            <TopicCard
              key={topic.id}
              topic={topic}
              upvotes={upvotes}
              downvotes={downvotes}
              totalVotes={totalVotes}
              userVote={userVote}
              onVote={onVote}
              onEdit={onEdit}
              onDelete={onDelete}
              responseCount={0}
            />
          );
        })}
      </div>

      {/* Details Modal */}
      <TopicDetailsModal
        topic={selectedTopic}
        isOpen={isDetailsOpen}
        onClose={closeDetails}
        onVote={onVote}
        getVoteCount={getVoteCount}
      />
    </div>
  );
};

export default TopicVoting;
