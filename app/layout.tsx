import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rifki Agung Sholahuddin | Full-Stack Developer",
  description:
    "Informatics Engineering student at Universitas Nusa Putra. Building full-stack web apps with React, Next.js, and Supabase.",
  keywords: ["Rifki Agung", "Full-Stack Developer", "React", "Next.js", "Sukabumi"],
  authors: [{ name: "Rifki Agung Sholahuddin" }],
  openGraph: {
    title: "Rifki Agung Sholahuddin | Full-Stack Developer",
    description: "Informatics Engineering student. Building full-stack web projects.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
