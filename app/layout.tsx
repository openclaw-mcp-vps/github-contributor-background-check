import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitVet – GitHub Contributor Background Check",
  description: "Vet open source contributors before hiring. Analyze GitHub profiles for code quality, contribution patterns, and collaboration skills."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0ad6ee26-4899-476c-8cda-04f2f6854e8a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
