import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

/*
 * /software is the, engineering-first portfolio. It sits outside the
 * (site) group so it gets none of the DevRel site's nav or side rail, and it
 * loads its own mono face so the extra font stays off every other route.
 */
const mono = JetBrains_Mono({
  variable: "--font-eng-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Ransom Eze — Full-Stack Software Engineer · Robotics, AI, Open Source",
  description:
    "Full-stack software engineer across robotics, AI and open source: building intelligent systems end to end, contributing to the tools the field runs on, and teaching developers to build with robots.",
  openGraph: {
    title: "Ransom Eze — Software Engineer · Robotics, Open Source, AI",
    description:
      "Robotics, AI and open-source engineering, from robot SDKs to production AI products.",
    type: "website",
  },
};

export default function SoftwareLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${mono.variable} eng relative min-h-screen bg-bg-dark text-white`}
    >
      {children}
    </div>
  );
}
