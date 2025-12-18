import { useEffect } from 'react';
import { MdCheckCircle, MdClose, MdError } from 'react-icons/md';

type ToastProps = {
  message: string;
  onClose: () => void;
  type?: 'success' | 'error'; 
};

export default function Toast({ message, onClose, type = 'success' }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icon = type === 'success' ? <MdCheckCircle className="text-green-500 text-2xl mt-0.5" /> : <MdError className="text-red-500 text-2xl mt-0.5" />;
  const barColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  const title = type === 'success' ? 'Success' : 'Error';

  return (
    <div className="fixed top-6 right-6 z-50 w-full max-w-sm flex bg-white text-gray-800 shadow-lg rounded-lg border border-gray-200 overflow-hidden">
      <div className={`w-2 ${barColor}`}></div>
      <div className="flex items-start p-4 space-x-3 w-full">
        {icon}
        <div className="flex-1">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-sm">{message}</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
          <MdClose className="text-xl" />
        </button>
      </div>
    </div>
  );
}
