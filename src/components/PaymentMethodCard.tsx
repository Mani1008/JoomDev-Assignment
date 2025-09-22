'use client';

interface PaymentMethodCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  timing?: string;
  isInstant?: boolean;
  onSelect?: () => void;
}

export default function PaymentMethodCard({
  icon,
  title,
  description,
  timing,
  isInstant,
  onSelect
}: PaymentMethodCardProps) {
  return (
    <button
      onClick={onSelect}
      className="w-full p-4 border rounded-lg hover:border-blue-500 transition-all duration-200 flex items-start gap-4"
    >
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-grow text-left">
        <div className="flex items-center gap-2">
          <h3 className="font-medium">{title}</h3>
          {isInstant && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
              INSTANT
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        {timing && (
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            {timing}
          </p>
        )}
      </div>
      <div className="flex-shrink-0">
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </button>
  );
}