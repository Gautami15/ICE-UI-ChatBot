import React, { forwardRef, memo } from 'react';

interface BaseInputProps {
  label?: string;
  error?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
}

interface TextInputProps extends BaseInputProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface SelectInputProps extends BaseInputProps, Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  children?: React.ReactNode;
  placeholder?: string;
}

interface CurrencyInputProps extends BaseInputProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  currency?: string;
}

interface TextAreaInputProps extends BaseInputProps, Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

interface MultiSelectInputProps extends BaseInputProps {
  options: string[];
  value: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
}

interface FileUploadInputProps extends BaseInputProps {
  onChange?: (file: File | null) => void;
  accept?: string;
  maxSize?: number; // in MB
  allowedTypes?: string[];
  placeholder?: string;
}

// Shared Styles 
const baseInputClasses = 'w-full px-3 py-4 bg-white border border-[#DFEAF2] rounded-xl placeholder-[#92929DB2] focus:ring-2 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed';

const getInputClasses = (error?: string) =>
  `${baseInputClasses} ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`;

const getTextAreaClasses = (error?: string, resize?: string) =>
  `${baseInputClasses} ${resize ? `resize-${resize}` : 'resize-none'} ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`;

// Shared Components 
const InputLabel = memo<{ label: string; required?: boolean }>(({ label, required }) => (
  <label className="block text-base font-normal text-[#232323]">
    {label}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
));
InputLabel.displayName = 'InputLabel';

const InputError = memo<{ error: string }>(({ error }) => (
  <p className="text-sm text-red-600">{error}</p>
));
InputError.displayName = 'InputError';

const InputWrapper: React.FC<{
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ label, error, required, className = '', children }) => (
  <div className={`space-y-1 ${className}`}>
    {label && <InputLabel label={label} required={required} />}
    {children}
    {error && <InputError error={error} />}
  </div>
);

// Text Input 
export const TextInput = memo(forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, error, className, required, ...props }, ref) => (
    <InputWrapper label={label} error={error} required={required} className={className}>
      <input ref={ref} className={getInputClasses(error)} {...props} />
    </InputWrapper>
  )
));
TextInput.displayName = 'TextInput';

//  Select Input 
export const SelectInput = memo(forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ label, error, className, required, placeholder, children, value, ...props }, ref) => (
    <InputWrapper label={label} error={error} required={required} className={className}>
      <div className="relative">
        <select
          ref={ref}
          value={value}
          className={`${getInputClasses(error)} bg-white appearance-none cursor-pointer`}
          {...props}
        >
          {placeholder && <option value="" disabled hidden>{placeholder}</option>}
          {children}
        </select>
      </div>
    </InputWrapper>
  )
));
SelectInput.displayName = 'SelectInput';

//  Currency Input 
export const CurrencyInput = memo(forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ label, error, className, required, currency = '₹', placeholder = '0.00', ...props }, ref) => (
    <InputWrapper label={label} error={error} required={required} className={className}>
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-0 flex items-center justify-center bg-[#D9D9D9] text-3xl px-4 font-medium text-[#28055980] rounded-l-lg">
          {currency}
        </div>
        <input
          ref={ref}
          type="number"
          placeholder={placeholder}
          className={`${getInputClasses(error)} pl-16`}
          {...props}
        />
      </div>
    </InputWrapper>
  )
));
CurrencyInput.displayName = 'CurrencyInput';

//  TextArea Input 
export const TextAreaInput = memo(forwardRef<HTMLTextAreaElement, TextAreaInputProps>(
  ({ label, error, className, required, rows = 4, resize = 'none', ...props }, ref) => (
    <InputWrapper label={label} error={error} required={required} className={className}>
      <textarea
        ref={ref}
        rows={rows}
        className={getTextAreaClasses(error, resize)}
        {...props}
      />
    </InputWrapper>
  )
));
TextAreaInput.displayName = 'TextAreaInput';

//  MultiSelect Input 
export const MultiSelectInput = memo<MultiSelectInputProps>(
  ({ label, error, required, className, options, value, onChange, placeholder = 'Select options' }) => {
    const [dropdownOpen, setDropdownOpen] = React.useState(false);
    const ref = React.useRef<HTMLDivElement>(null);

    const toggleOption = (option: string) => {
      if (value.includes(option)) {
        onChange(value.filter(o => o !== option));
      } else {
        onChange([...value, option]);
      }
    };

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
          setDropdownOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
      <InputWrapper label={label} error={error} required={required} className={className}>
        <div className="relative" ref={ref}>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen(prev => !prev)}
            className={`${getInputClasses(error)} text-left truncate`}
          >
            {value.length > 0 ? value.join(', ') : placeholder}
          </button>

          {dropdownOpen && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {options.map(option => (
                <label
                  key={option}
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={value.includes(option)}
                    onChange={() => toggleOption(option)}
                    className="mr-2 accent-blue-600"
                  />
                  {option}
                </label>
              ))}
            </div>
          )}
        </div>
      </InputWrapper>
    );
  }
);
MultiSelectInput.displayName = 'MultiSelectInput';

// File Upload Input 
export const FileUploadInput = memo<FileUploadInputProps>(({
  label,
  error,
  className,
  required,
  onChange,
  accept,
  maxSize,
  allowedTypes,
  placeholder = 'No file chosen',
  disabled = false,
}) => {
  const [selectedFileName, setSelectedFileName] = React.useState<string>('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`;
    }
    if (allowedTypes && !allowedTypes.includes(file.type)) {
      return `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`;
    }
    return null;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) {
      setSelectedFileName('');
      onChange?.(null);
      return;
    }

    const file = files[0];
    const validationError = validateFile(file);

    if (!validationError) {
      setSelectedFileName(file.name);
      onChange?.(file);
    } else {
      e.target.value = '';
      setSelectedFileName('');
      onChange?.(null);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  return (
    <InputWrapper label={label} error={error} required={required} className={className}>
      <div className="relative">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          disabled={disabled}
          className="hidden"
        />
        <div className={`flex items-center gap-x-2 ${getInputClasses(error)}`}>
          <button
            type="button"
            onClick={handleButtonClick}
            disabled={disabled}
            className="ml-2 px-2 py-0 bg-[#EFEFEF] text-[#280559] text-sm font-normal rounded-lg border border-[#718EBF] hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors flex-shrink-0 h-6"
          >
            Choose File
          </button>
          <span className={`flex-1 text-base ${selectedFileName ? 'text-gray-900' : 'text-[#92929DB2]'}`}>
            {selectedFileName || placeholder}
          </span>
        </div>
      </div>
    </InputWrapper>
  );
});
FileUploadInput.displayName = 'FileUploadInput';

//  Default 
export const Input = TextInput;
export default Input;
