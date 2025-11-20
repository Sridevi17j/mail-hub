"use client";

import { useState, useEffect } from "react";
import AccountCard from "@/components/AccountCard";
import { AccountWithServices } from "@/lib/types";

export default function DashboardPage() {
  const [accounts, setAccounts] = useState<AccountWithServices[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    // TODO: Fetch accounts from API
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const response = await fetch('/api/accounts');
      if (!response.ok) {
        throw new Error('Failed to fetch accounts');
      }

      const data = await response.json();

      // Transform API response to match AccountWithServices type
      const accountsWithServices: AccountWithServices[] = data.map((account: any) => ({
        ...account,
        accessToken: '',
        refreshToken: '',
        expiresAt: 0,
        connectedAt: new Date(account.connectedAt),
        unreadCount: 0, // TODO: Fetch unread count from Gmail API
      }));

      setAccounts(accountsWithServices);
      if (accountsWithServices.length > 0) {
        setUserName(accountsWithServices[0].name.split(" ")[0]);
      }
    } catch (error) {
      console.error("Failed to load accounts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAccount = () => {
    window.location.href = "/api/auth/google";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your accounts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Hey {userName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage all your Google accounts in one place
          </p>
        </div>

        {/* Accounts Grid */}
        {accounts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center mb-8">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              No accounts connected yet
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Connect your first Google account to get started
            </p>
          </div>
        )}

        {/* Add Account Button */}
        <div className="flex justify-center">
          <button
            onClick={handleAddAccount}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Another Account
          </button>
        </div>
      </div>
    </div>
  );
}
