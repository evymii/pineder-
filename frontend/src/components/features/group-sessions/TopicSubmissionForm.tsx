import { useState, useEffect } from "react";
import { Plus, BookOpen, Lightbulb, Target } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../../../design/system/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../design/system/card";
import { TopicSubmission } from "../../../core/lib/data/groupSessions";
import { useTheme } from "../../../core/contexts/ThemeContext";

interface TopicSubmissionFormProps {
  onSubmit: (
    topic: Omit<TopicSubmission, "id" | "submittedAt" | "status">
  ) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function TopicSubmissionForm({
  onSubmit,
  isOpen,
  onClose,
}: TopicSubmissionFormProps) {
  const { colors } = useTheme();
  const { user, isLoaded } = useUser();
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    "Backend Development",
    "Frontend Development",
    "Full-Stack Development",
    "Data Science",
    "Mobile Development",
    "DevOps",
    "UI Design",
    "UX Design",
    "Cybersecurity",
  ];

  // Handle keyboard escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  // Handle click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Enhanced validation with user feedback
      if (!topic.trim()) {
        alert("Please enter a topic title");
        setIsSubmitting(false);
        return;
      }

      if (!description.trim()) {
        alert("Please enter a description");
        setIsSubmitting(false);
        return;
      }

      if (!category) {
        alert("Please select a category");
        setIsSubmitting(false);
        return;
      }

      // Wait for user to be loaded
      if (!isLoaded) {
        alert("Please wait while we load your profile...");
        setIsSubmitting(false);
        return;
      }

      // Check if user is authenticated
      if (!user) {
        alert("Please log in to submit a topic");
        setIsSubmitting(false);
        return;
      }

      // Get user information with fallbacks
      const userInfo = {
        studentId: user.id || "unknown",
        studentName: user.fullName || user.firstName || "Current Student",
        studentImage:
          user.imageUrl ||
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        email: user.primaryEmailAddress?.emailAddress || "student@example.com",
      };

      console.log("User info:", userInfo);
      console.log("Form data:", { topic, description, category });

      const newTopic = {
        ...userInfo,
        topic: topic.trim(),
        description: description.trim(),
        category,
      };

      console.log("Submitting new topic:", newTopic);

      // Call the onSubmit function
      onSubmit(newTopic);

      // Reset form
      setTopic("");
      setDescription("");
      setCategory("");

      // Close modal
      onClose();

      // Show success message
      alert("Topic submitted successfully! 🎉");
    } catch (error) {
      console.error("Error submitting topic:", error);
      alert("Failed to submit topic. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-md"
        onClick={handleBackdropClick}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-md mx-2 transform border rounded-lg shadow-2xl z-[10000]"
          style={{
            backgroundColor: colors.background.card,
            borderColor: colors.border.primary,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="p-4 border-b-2"
            style={{
              borderColor: colors.border.primary,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Lightbulb
                  className="w-5 h-5"
                  style={{ color: colors.accent.primary }}
                />
                <h2
                  className="text-lg font-bold"
                  style={{ color: colors.text.primary }}
                >
                  Suggest a Learning Topic
                </h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onClose();
                }}
                className="w-6 h-6 p-0 hover:bg-opacity-10"
                style={{
                  color: colors.text.primary,
                  backgroundColor: "transparent",
                }}
              >
                ×
              </Button>
            </div>
          </div>

          <div className="p-4">
            <form onSubmit={submitForm} className="space-y-4">
              {/* Topic Title */}
              <div>
                <label
                  htmlFor="topic"
                  className="block mb-2 text-sm font-semibold"
                  style={{ color: colors.text.primary }}
                >
                  What do you want to learn? *
                </label>
                <input
                  id="topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., React Performance Optimization"
                  className="w-full px-3 py-2 transition-all duration-200 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    borderColor: colors.border.primary,
                    backgroundColor:
                      colors.background.input || colors.background.primary,
                    color: colors.text.primary,
                  }}
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block mb-2 text-sm font-semibold"
                  style={{ color: colors.text.primary }}
                >
                  Tell us more *
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your learning goals, what you hope to achieve, and any specific areas you'd like to focus on..."
                  rows={4}
                  className="w-full px-3 py-2 transition-all duration-200 border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    borderColor: colors.border.primary,
                    backgroundColor:
                      colors.background.input || colors.background.primary,
                    color: colors.text.primary,
                  }}
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="block mb-2 text-sm font-semibold"
                  style={{ color: colors.text.primary }}
                >
                  Category *
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 transition-all duration-200 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  style={{
                    borderColor: colors.border.primary,
                    backgroundColor:
                      colors.background.input || colors.background.primary,
                    color: colors.text.primary,
                  }}
                  required
                  disabled={isSubmitting}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onClose();
                  }}
                  className="flex-1 h-10 transition-all duration-200 border-2 rounded-lg"
                  style={{
                    borderColor: colors.border.primary,
                    color: colors.text.primary,
                    backgroundColor: colors.background.primary,
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 h-10 transition-all duration-200 rounded-lg shadow-lg hover:shadow-xl bg-green-600 hover:bg-green-700 text-white"
                  disabled={isSubmitting || !user}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 mr-2 border-b-2 border-white rounded-full animate-spin"></div>
                      Submitting...
                    </div>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Submit Topic
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
