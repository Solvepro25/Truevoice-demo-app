import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Truevoice - Demo",
  description: "Simulates how Truevoice's AI voice biometrics APIs can protect sensitive transactions (e.g., fund transfers) on a banking or fintech platform by verifying users identities through their unique voiceprints.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="font-lexend antialiased"
      >
        {children}
      </body>
    </html>
  );
}
