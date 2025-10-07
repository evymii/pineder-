import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "../core/contexts/ThemeContext";
import { MentorRedirect } from "../components/features/mentor-pages/MentorRedirect";
import { TeamsChatProvider } from "../components/features/mentor-pages/TeamsChatProvider";
import "../styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ClerkProvider>
      <ThemeProvider>
        <TeamsChatProvider>
          <MentorRedirect />
          <Component {...pageProps} />
        </TeamsChatProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}
