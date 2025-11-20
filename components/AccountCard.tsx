"use client";

import { AccountWithServices } from "@/lib/types";
import Link from "next/link";

interface AccountCardProps {
  account: AccountWithServices;
}

export default function AccountCard({ account }: AccountCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-200 dark:border-gray-700">
      {/* Account Header */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={account.picture || "/default-avatar.png"}
          alt={account.name}
          className="w-16 h-16 rounded-full border-2 border-blue-500"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {account.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {account.email}
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <Link
          href={`/gmail/${account.id}`}
          className="flex flex-col items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
        >
          <span className="text-2xl mb-1">📧</span>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            Gmail
          </span>
          {account.unreadCount !== undefined && account.unreadCount > 0 && (
            <span className="mt-1 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
              {account.unreadCount}
            </span>
          )}
        </Link>

        <Link
          href={`/drive/${account.id}`}
          className="flex flex-col items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
        >
          <span className="text-2xl mb-1">📁</span>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            Drive
          </span>
        </Link>

        <Link
          href={`/sheets/${account.id}`}
          className="flex flex-col items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
        >
          <span className="text-2xl mb-1">📊</span>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            Sheets
          </span>
        </Link>
      </div>

      {/* Connected Status */}
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>
          Connected {new Date(account.connectedAt).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Active</span>
        </div>
      </div>
    </div>
  );
}
