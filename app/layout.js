import "./globals.css";
import Navbar from "@/components/Navbar";
import { ApplicationsProvider } from "@/context/ApplicationsContext";
import { ProfileProvider } from "@/context/ProfileContext";

export const metadata = {
  title: "HireTrack — AI Job & Internship Tracker",
  description: "Track job and internship applications with AI autofill, skill match and interview prep.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ProfileProvider>
          <ApplicationsProvider>
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
            <footer className="py-6 text-center text-xs text-slate-400">
              HireTrack · Built with Next.js, Tailwind CSS & Google Gemini
            </footer>
          </ApplicationsProvider>
        </ProfileProvider>
      </body>
    </html>
  );
}
