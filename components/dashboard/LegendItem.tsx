
interface LegendItemProps {
  label: string;
  value: string;
  color: string; 
}

export default function LegendItem({ label, value, color }: LegendItemProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center space-x-2">
        <span className={`w-3 h-3 rounded-full ${color}`} />
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      <div className="text-2xl font-bold text-gray-800 mt-1">{value}</div>
    </div>
  );
}
