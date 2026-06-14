// src/components/atoms/Button.jsx
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-[#FF6B35] text-white hover:bg-[#E55A24] active:scale-95',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 active:scale-95',
    outline: 'border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-orange-50 active:scale-95',
    danger: 'bg-[#F44336] text-white hover:bg-[#D32F2F] active:scale-95',
    ghost: 'text-gray-700 hover:bg-gray-100 active:scale-95',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// src/components/atoms/Input.jsx
export function Input({
  label,
  type = 'text',
  placeholder,
  error,
  value,
  onChange,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg
          focus:outline-none focus:border-[#FF6B35] focus:ring-2 focus:ring-orange-100
          transition-all duration-200
          ${error ? 'border-[#F44336]' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-[#F44336]">{error}</p>
      )}
    </div>
  );
}

// src/components/atoms/Badge.jsx
export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-gray-200 text-gray-900',
    primary: 'bg-[#FF6B35] text-white',
    success: 'bg-[#4CAF50] text-white',
    danger: 'bg-[#F44336] text-white',
  };

  return (
    <span className={`
      inline-flex items-center gap-1 px-3 py-1 rounded-full
      text-sm font-medium
      ${variants[variant]}
      ${className}
    `}>
      {children}
    </span>
  );
}

// src/components/atoms/Price.jsx
export function Price({ value, className = '', size = 'md' }) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl',
  };

  const formatted = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

  return (
    <span className={`font-semibold text-[#FF6B35] ${sizes[size]} ${className}`}>
      {formatted}
    </span>
  );
}

// src/components/atoms/RadioButton.jsx
export function RadioButton({
  id,
  name,
  value,
  label,
  checked,
  onChange,
  description,
  className = '',
}) {
  return (
    <label className={`flex items-center gap-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FF6B35] transition-colors ${checked ? 'border-[#FF6B35] bg-orange-50' : ''} ${className}`}>
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 accent-[#FF6B35] cursor-pointer"
      />
      <div className="flex-1">
        <p className="font-medium text-gray-900">{label}</p>
        {description && (
          <p className="text-sm text-gray-600">{description}</p>
        )}
      </div>
    </label>
  );
}

// src/components/atoms/Checkbox.jsx
export function Checkbox({
  id,
  label,
  checked,
  onChange,
  className = '',
}) {
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 accent-[#FF6B35] rounded cursor-pointer"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );
}

// src/components/atoms/Counter.jsx
export function Counter({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="flex items-center gap-2 border-2 border-gray-200 rounded-lg p-1">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="p-1 hover:bg-gray-200 rounded text-gray-700 font-bold"
        disabled={value <= min}
      >
        −
      </button>
      <span className="w-8 text-center font-semibold text-gray-900">
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        className="p-1 hover:bg-gray-200 rounded text-gray-700 font-bold"
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}
