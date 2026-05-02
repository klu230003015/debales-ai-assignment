import type { Metadata } from "next";

import { SessionBar } from "@/components/app-shell/SessionBar";
import { QueryProvider } from "@/components/providers/QueryProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Debales AI Assignment",
  description: "Multi-tenant AI assistant with MongoDB-driven admin dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <SessionBar />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
