import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Flashcard Learning",
  description: "Learn faster with AI-powered flashcards",
};

import { AuthProvider } from "@/components/AuthProvider";
import PetCompanion from "@/components/PetCompanion";
import GlobalLayout from "@/components/GlobalLayout";
import { AudioProvider } from "@/lib/hooks/useAudio";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${nunito.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AuthProvider>
          <AudioProvider>
            <GlobalLayout>{children}</GlobalLayout>
            <PetCompanion />
          </AudioProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
