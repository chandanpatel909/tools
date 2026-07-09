import { forwardRef } from 'react';

const variantClasses = {
  primary: 'bg-gradient-to-br from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white shadow-lg shadow-primary-500/30 border border-transparent',
  secondary: 'bg-[var(--bg-tertiary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-color)] shadow-sm',
  accent: 'bg-gradient-to-br from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-500 text-gray-900 shadow-lg shadow-accent-500/30 border border-transparent',
  ghost: 'bg-transparent hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-transparent',
  outline: 'bg-transparent hover:bg-primary-600 text-primary-600 hover:text-white border-2 border-primary-600',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-xs rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-8 py-3.5 text-base rounded-lg',
  xl: 'px-10 py-4 text-lg rounded-xl',
};

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon, 
  iconRight: IconRight,
  fullWidth = false, 
  disabled = false,
  loading = false,
  onClick, 
  className = '',
  ...props 
}, ref) => {
  const vClass = variantClasses[variant] || variantClasses.primary;
  const sClass = sizeClasses[size] || sizeClasses.md;
  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = (disabled || loading) ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'hover:-translate-y-[1px] active:scale-[0.98]';

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold font-heading transition-all duration-200 tracking-wide whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)] ${vClass} ${sClass} ${widthClass} ${disabledClass} ${className}`}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-transparent border-t-current rounded-full animate-spin" />
      )}
      {Icon && !loading && <Icon size={size === 'sm' ? 14 : size === 'lg' || size === 'xl' ? 20 : 16} />}
      {children}
      {IconRight && <IconRight size={size === 'sm' ? 14 : size === 'lg' || size === 'xl' ? 20 : 16} />}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
