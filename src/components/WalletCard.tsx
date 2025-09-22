'use client';

import { useState } from 'react';

interface WalletCardProps {
  claimNumber: string;
  balance: number;
}

export default function WalletCard({ claimNumber, balance }: WalletCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    // Add refresh logic here
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg p-6 text-white shadow-lg">
      <div className="flex justify-between items-start mb-8">
        <div className="flex items-center space-x-2">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
            />
          </svg>
          <div>
            <div className="text-sm opacity-80">Your Claims Wallet</div>
            <div className="text-xs">Claim #{claimNumber}</div>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          className={`p-2 hover:bg-white/10 rounded-full transition-all ${
            isLoading ? 'animate-spin' : ''
          }`}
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
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>
      <div>
        <div className="text-sm opacity-80 mb-1">Available Balance</div>
        <div className="text-4xl font-bold">
          ${balance.toLocaleString()}
        </div>
        <div className="text-sm mt-2 opacity-80">
          Funds ready for immediate use
        </div>
      </div>
    </div>
  );
}