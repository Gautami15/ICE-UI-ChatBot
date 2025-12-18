import clsx from 'clsx';

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string;
}

export function Radio({ label, className, checked, ...rest }: RadioProps) {
    return (
        <label className={clsx("flex items-center gap-3 cursor-pointer", className)}>
            <div className="relative">
                <input
                    {...rest}
                    type="radio"
                    checked={checked}
                    className="sr-only"
                />
                <div className={clsx(
                    "w-5 h-5 rounded-full border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
                    checked
                        ? "bg-[#2762EA] border-[#2762EA] focus:ring-[#2762EA]"
                        : "bg-white border-[#D1D5DB] hover:border-[#2762EA] focus:ring-[#2762EA]"
                )}>
                    {checked && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white" />
                        </div>
                    )}
                </div>
            </div>
            {label && (
                <span className="font-inter font-medium text-base tracking-normal select-none text-[#1F2937]">
                    {label}
                </span>
            )}
        </label>
    );
}