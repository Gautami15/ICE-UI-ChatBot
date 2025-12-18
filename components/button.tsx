import clsx from 'clsx';

type ButtonVariant = 'filled' | 'outline' | 'grey' | 'text';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
}

const getButtonStyles = (variant: ButtonVariant) => {
  switch (variant) {
    case 'filled':
      return "bg-[#2762EA] text-white hover:bg-[#1D4ED8] focus:bg-[#1D4ED8] active:bg-[#1E40AF]";
    case 'outline':
      return "bg-transparent text-[#2762EA] border border-[#2762EA] hover:bg-[#E3EDFF] focus:bg-[#E3EDFF] active:bg-[#DBEAFE]";
    case 'grey':
      return "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] focus:bg-[#E5E7EB] active:bg-[#D1D5DB] border border-[#D1D5DB]";
    case 'text':
      return "text-[#2762EA] hover:underline";
    default:
      return "bg-[#2762EA]s text-white hover:bg-[#1D4ED8] focus:bg-[#1D4ED8] active:bg-[#1E40AF]";
  }
};

export function Button({ children, className, variant = 'filled', ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={clsx(
        "flex items-center px-4 py-2 rounded-2xl gap-2 font-inter font-medium text-base tracking-normal transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
        getButtonStyles(variant),
        className,
      )}
    >
      {children}
    </button>
  );
}
