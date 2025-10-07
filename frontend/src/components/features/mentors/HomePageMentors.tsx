import { Button } from "../../../design/system/button";
import {
  MentorCategory,
  Mentor,
  mentorCategories,
} from "../../../core/lib/data/mentors";
import { useTheme } from "../../../core/contexts/ThemeContext";
import { useEffect, useRef } from "react";

interface HomePageMentorsProps {
  category: MentorCategory;
  isDarkMode: boolean;
  onTeacherClick: (mentor: Mentor) => void;
  onBookSession: (mentor: Mentor) => void;
  isMentor?: boolean;
}

// Enhanced TeacherCard component specifically for home page
function HomePageTeacherCard({
  mentor,
  isDarkMode,
  onClick,
  onBookSession,
}: {
  mentor: Mentor;
  isDarkMode: boolean;
  onClick: (mentor: Mentor) => void;
  onBookSession: (mentor: Mentor) => void;
}) {
  const { colors } = useTheme();

  const bookSession = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBookSession(mentor);
  };

  return (
    <div
      className="relative w-full cursor-pointer group"
      onClick={() => onClick(mentor)}
    >
      <div className="relative flex flex-col overflow-hidden h-80 rounded-xl">
        {/* Background Image - Person's portrait as background */}
        <div className="absolute inset-0 z-0">
          <img
            src={mentor.image}
            alt=""
            className="object-cover w-full h-full"
          />
          {/* Lighter overlay for better image visibility */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Content overlaid on the image */}
        <div className="relative z-10 flex flex-col justify-end h-full p-4">
          {/* Name and Role at the bottom */}
          <div className="space-y-1 text-center">
            <h4 className="text-base font-bold leading-tight text-white drop-shadow-lg">
              {mentor.name}
            </h4>
            <p className="text-sm font-medium text-white/90 drop-shadow-md">
              {mentor.expertise && mentor.expertise.length > 0
                ? mentor.expertise[0]
                : "Mentor"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomePageMentors({
  category,
  isDarkMode,
  onTeacherClick,
  onBookSession,
  isMentor = false,
}: HomePageMentorsProps) {
  const { colors, getAccentColor } = useTheme();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Get specific mentors: Software Engineers (first 5) + UX/UI (first 5)
  const softwareEngineers = mentorCategories[0]?.mentors.slice(0, 5) || []; // Software Engineers
  const uxUiDesigners = mentorCategories[1]?.mentors.slice(0, 5) || []; // UX/UI Designers
  const selectedMentors = [...softwareEngineers, ...uxUiDesigners];
  // Create seamless loop by repeating mentors multiple times
  const mentorsToShow = [
    ...selectedMentors,
    ...selectedMentors,
    ...selectedMentors,
    ...selectedMentors,
  ];

  // Auto-scroll animation
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.05; // Very slow speed for comfortable viewing
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    console.log("Starting auto-scroll animation");
    console.log("Container width:", scrollContainer.clientWidth);
    console.log("Scroll width:", scrollContainer.scrollWidth);
    console.log("Max scroll:", maxScroll);

    const animateScroll = () => {
      scrollPosition += scrollSpeed;

      // When we reach the end, seamlessly continue from the beginning
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
      }

      scrollContainer.scrollTo({
        left: scrollPosition,
        behavior: "auto", // Use 'auto' for seamless transition
      });

      animationId = requestAnimationFrame(animateScroll);
    };

    // Start animation immediately
    animationId = requestAnimationFrame(animateScroll);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [mentorsToShow.length]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3
          className={`text-3xl font-extrabold capitalize mb-3 transition-colors duration-300 ${
            isDarkMode ? "drop-shadow-lg" : "bg-clip-text text-transparent"
          }`}
          style={{
            color: isDarkMode ? getAccentColor() : undefined,
            backgroundImage: isDarkMode
              ? undefined
              : `linear-gradient(to right, ${getAccentColor()}, ${getAccentColor()})`,
          }}
        >
          {isMentor ? "Meet Fellow Mentors" : "Meet Our Tech Mentors"}
        </h3>
      </div>

      <div
        ref={scrollContainerRef}
        className={`overflow-x-auto pb-4 scrollbar-thin scroll-smooth transition-colors duration-300 ${
          isDarkMode
            ? "scrollbar-thumb-gray-500 scrollbar-track-gray-800"
            : "scrollbar-thumb-gray-300 scrollbar-track-gray-100"
        }`}
      >
        <div
          className="flex min-w-full space-x-6 w-max"
          style={{
            animation: "scroll 400s linear infinite",
          }}
        >
          {mentorsToShow.map((mentor, index) => (
            <div key={`${mentor.id}-${index}`} className="flex-shrink-0 w-80">
              <HomePageTeacherCard
                mentor={mentor}
                isDarkMode={isDarkMode}
                onClick={onTeacherClick}
                onBookSession={onBookSession}
              />
            </div>
          ))}
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-75%);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
