import { motion } from "framer-motion";
import { Users, MessageSquare, Calendar, Zap, ArrowRight } from "lucide-react";
import { useTheme } from "../../core/contexts/ThemeContext";

interface HeroContentProps {
  currentCodeIndex: number;
  codeSnippets: string[];
  onStartLearning: () => void;
  isMentor: boolean;
}

export const HeroContent = ({
  currentCodeIndex,
  codeSnippets,
  onStartLearning,
  isMentor,
}: HeroContentProps) => {
  const { colors, getAccentColor } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-6 text-center lg:text-left"
    >
      {/* Main heading */}
      <div className="space-y-4">
        <motion.h1
          className="leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {isMentor ? (
            <>
              <span
                className="text-2xl font-semibold md:text-3xl lg:text-4xl"
                style={{ color: colors.text.primary }}
              >
                Become the
              </span>
              <br />
              <span
                className="text-5xl font-extrabold text-transparent md:text-6xl lg:text-8xl bg-gradient-to-r bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(to right, ${getAccentColor()}, ${getAccentColor()})`,
                }}
              >
                MENTOR
              </span>
              <br />
              <span
                className="text-2xl font-semibold md:text-3xl lg:text-4xl"
                style={{ color: colors.text.primary }}
              >
                You Once Needed
              </span>
            </>
          ) : (
            <>
              <span
                className="text-2xl font-semibold md:text-3xl lg:text-4xl"
                style={{ color: colors.text.primary }}
              >
                Connect with
              </span>
              <br />
              <span
                className="text-4xl font-extrabold text-transparent md:text-5xl lg:text-6xl bg-gradient-to-r bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(to right, ${getAccentColor()}, ${getAccentColor()})`,
                }}
              >
                EXPERT MENTORS
              </span>
            </>
          )}
        </motion.h1>
      </div>

      {/* Subtitle */}
      <motion.p
        className="max-w-lg text-lg font-semibold text-gray-600 md:text-xl dark:text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {isMentor
          ? "Every mentor has a story worth sharing. Contribute your experience and help students unlock their potential in tech."
          : "Join a community where students and mentors connect, learn, and grow together. Find your perfect mentor or share your expertise with aspiring developers."}
      </motion.p>

      {/* Animated code snippet */}
      <motion.div
        className="max-w-md mx-auto lg:mx-0"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <div
          className="p-4 transition-colors duration-300 border rounded-lg backdrop-blur-sm"
          style={{
            borderColor: colors.border.primary,
            backgroundColor: `${colors.background.card}80`,
          }}
        >
          <motion.div
            key={currentCodeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="text-left"
          >
            <div className="flex items-center mb-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
              <span className="ml-2 text-xs text-gray-400">community.js</span>
            </div>
            <pre
              className="font-mono text-sm"
              style={{ color: getAccentColor() }}
            >
              <code>{codeSnippets[currentCodeIndex]}</code>
            </pre>
          </motion.div>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        className="grid max-w-md gap-4 mx-auto lg:mx-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {/* Desktop: Show all 4 features in 2 columns */}
        <div className="hidden gap-4 lg:grid lg:grid-cols-2">
          {isMentor ? (
            <>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🌱</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Empower students
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">📅</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Control your schedule
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🎥</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Host live sessions
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🤝</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Build lasting connections
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-2">
                <span className="text-lg">👨‍🏫</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Expert Mentors
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🗓️</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Flexible Schedule
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">💬</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Live Sessions
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">⚡</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Community
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        className="flex flex-col gap-4 pt-4 sm:flex-row"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        <button
          onClick={onStartLearning}
          className="flex items-center justify-center px-8 py-4 space-x-2 text-lg font-semibold transition-all duration-300 rounded-lg cursor-pointer hover:scale-105"
          style={{
            backgroundColor: getAccentColor(),
            color: "white",
          }}
        >
          <span>{isMentor ? "Start Mentoring" : "Find a Mentor"}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  );
};
