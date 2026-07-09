export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  prefix,
  suffix,
  min,
  max,
  step,
  options,
  error,
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="text-sm font-semibold text-gray-600 dark:text-gray-400 font-heading">
          {label}
        </label>
      )}
      
      <div className={`flex items-center bg-[var(--bg-input)] border-2 rounded-lg overflow-hidden transition-all duration-200 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 ${error ? 'border-red-500' : 'border-[var(--border-color)]'}`}>
        {prefix && <span className="pl-3 pr-2 text-sm font-medium text-gray-400 whitespace-nowrap">{prefix}</span>}
        
        {type === 'select' ? (
          <select
            id={name}
            name={name}
            value={value}
            onChange={e => onChange(name, e.target.value)}
            className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-base text-[var(--text-primary)] font-sans w-full cursor-pointer appearance-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 1rem center',
            }}
          >
            {options?.map(opt => (
              <option key={opt.value} value={opt.value} className="bg-[var(--bg-primary)]">
                {opt.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={e => onChange(name, e.target.value)}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-base text-[var(--text-primary)] font-sans w-full placeholder:text-gray-400"
          />
        )}
        
        {suffix && <span className="pr-3 pl-2 text-sm font-medium text-gray-400 whitespace-nowrap">{suffix}</span>}
      </div>
      
      {error && <span className="text-xs text-red-500 mt-0.5">{error}</span>}
    </div>
  );
}
