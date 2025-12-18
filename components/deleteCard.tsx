import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function DeleteConfirmation({
  isOpen,
  onClose,
  onConfirm,
  title,
  subtitle,
  amount,
  detail,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  subtitle?: string;
  amount?: string;
  detail?: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white rounded-2xl p-6 w-[360px] shadow-lg">
        <div className="flex flex-col items-center text-center">
          <ExclamationTriangleIcon className="w-10 h-10 text-yellow-500 mb-2" />
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <p className="text-sm text-gray-600 mt-1 mb-4">{subtitle}</p>

          <div className="bg-gray-50 w-full rounded-xl p-3 border text-left mb-4">
            <p className="text-sm font-medium text-gray-800 truncate">{detail}</p>
            {amount && (
              <p className="text-right font-semibold text-indigo-600 text-lg">{amount}</p>
            )}
          </div>

          <div className="flex justify-center gap-4 w-full">
            <button
              onClick={onClose}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
