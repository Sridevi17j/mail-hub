"use client";

import { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectGoogle = async () => {
    setIsConnecting(true);
    try {
      // TODO: Implement Google OAuth flow
      window.location.href = "/api/auth/google";
    } catch (error) {
      console.error("Failed to connect Google account:", error);
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Mail Hub
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Manage all your Gmail accounts in one place
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
            Access Gmail, Drive, and Sheets from multiple accounts
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <svg
                className="w-10 h-10 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">
              Connect Your Google Accounts
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Get started by connecting your first Gmail account
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4">
              <div className="text-4xl mb-2">📧</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Gmail
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Read and manage emails from all accounts
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-4xl mb-2">📁</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Drive
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Access files across all your drives
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Sheets
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View and edit spreadsheets
              </p>
            </div>
          </div>

          {/* Connect Button */}
          <div className="flex flex-col items-center">
            <button
              onClick={handleConnectGoogle}
              disabled={isConnecting}
              className="flex items-center gap-3 bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-lg px-8 py-4 font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {isConnecting ? "Connecting..." : "Connect with Google"}
            </button>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Already connected?{" "}
              <Link
                href="/dashboard"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Go to Dashboard
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          Your data is stored securely and encrypted. We never access your emails without permission.
        </p>
      </div>
    </div>
  );
}
