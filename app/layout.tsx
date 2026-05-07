import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TLC Exam Prep — Pass the NYC TLC Exam First Try",
  description:
    "Practice questions, full explanations, and a map module no other guide has. Pass the NYC TLC driver license exam — or get your money back.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.className}>
      <body className="bg-bg text-dark antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
