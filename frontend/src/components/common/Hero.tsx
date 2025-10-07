import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useTheme } from "../../core/contexts/ThemeContext";
import { useUser } from "@clerk/nextjs";
import { useEmailRouting } from "../../core/hooks/useEmailRouting";
import { LogoLoader } from "../shared/LogoLoader";
import { HeroContent } from "./HeroContent";
import { Hero3DModel } from "./Hero3DModel";
import { HeroFloatingIcons } from "./HeroFloatingIcons";

export const Hero = () => {
  const { colors } = useTheme();
  const router = useRouter();
  const { user, isSignedIn } = useUser();
  const { userRole, isMentor } = useEmailRouting();
  const [isLoading, setIsLoading] = useState(true);
  const [currentCodeIndex, setCurrentCodeIndex] = useState(0);

  const codeSnippets = [
    "const future = await code();",
    "function learn() { return 'success'; }",
    "if (dedication) { achieve(); }",
    "while (learning) { grow(); }",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCodeIndex((prev) => (prev + 1) % codeSnippets.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [codeSnippets.length]);

  const handleStartLearning = () => {
    if (isMentor) {
      router.push("/mentors");
    } else {
      router.push("/mentors");
    }
  };

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen transition-colors duration-300"
        style={{
          background: `linear-gradient(to bottom right, ${colors.background.primary}, ${colors.background.secondary}, ${colors.background.tertiary})`,
        }}
      >
        <LogoLoader
          message="Initializing your learning journey... 🚀"
          size="lg"
        />
      </div>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Theme-aware background */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          backgroundColor: colors.background.primary,
        }}
      />

      {/* Main content container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Mobile: Single column centered, Desktop: Two columns */}
          <div className="relative">
            {/* Mobile Layout - Centered with minimal top gap */}
            <div className="block lg:hidden">
              <div className="relative pt-2 sm:pt-4 flex items-center justify-center min-h-screen">
                <HeroContent
                  currentCodeIndex={currentCodeIndex}
                  codeSnippets={codeSnippets}
                  onStartLearning={handleStartLearning}
                  isMentor={isMentor}
                />
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
              <HeroContent
                currentCodeIndex={currentCodeIndex}
                codeSnippets={codeSnippets}
                onStartLearning={handleStartLearning}
                isMentor={isMentor}
              />
              <Hero3DModel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
