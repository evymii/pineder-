import React from "react";
import { useTheme } from "../core/contexts/ThemeContext";
import { Layout } from "../components/layout/Layout";
import { Navigation } from "../components/layout/Navigation";
import { Footer } from "../components/layout/Footer";

export default function GroupSessions() {
  const { colors } = useTheme();

  return (
    <Layout>
      <Navigation />
      <main style={{ backgroundColor: colors.background.primary }}>
        <div className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h1
              className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl"
              style={{ color: colors.text.primary }}
            >
              Group Sessions
            </h1>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: colors.text.secondary }}
            >
              Join group learning sessions with other students and mentors.
            </p>
          </div>

          <div className="text-center">
            <p style={{ color: colors.text.secondary }}>
              Group sessions feature coming soon. You&apos;ll be able to join
              collaborative learning sessions with other students.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
