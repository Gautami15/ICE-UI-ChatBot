import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/solid';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}

export default function StatCard({ label, value, change, positive }: StatCardProps) {
  return (
    <div className="bg-white shadow rounded-xl p-3 sm:p-4 flex justify-between items-center w-full min-w-0">
      {/*Text Column */}
      <div className="min-w-0">
        <div className="text-gray-600 text-xs sm:text-sm mb-1 truncate">{label}</div>
        <div className="text-xl sm:text-2xl font-bold text-gray-800 truncate">{value}</div>
        <div className={`text-xs sm:text-sm font-medium ${positive ? 'text-green-500' : 'text-red-500'} flex items-center gap-1`}>
          {positive ? (
            <ArrowTrendingUpIcon className="w-3 h-3 sm:w-4 sm:h-4" />
          ) : (
            <ArrowTrendingDownIcon className="w-3 h-3 sm:w-4 sm:h-4" />
          )}
          {change}
        </div>
      </div>
 
      {/* Icon */}
      <div className="hidden sm:block">
        {positive ? (
          <ArrowTrendingUpIcon className="w-8 h-8 sm:w-10 sm:h-10 text-green-400" />
        ) : (
          <ArrowTrendingDownIcon className="w-8 h-8 sm:w-10 sm:h-10 text-red-400" />
        )}
      </div>
    </div>
  );
}