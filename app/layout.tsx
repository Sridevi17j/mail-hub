import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mail Hub - Manage All Your Gmail Accounts",
  description: "Access all your Gmail accounts, Drive, and Sheets in one place",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        {children}
      </body>
    </html>
  );
}
