export default function Card({ 
  children, 
  hover = true, 
  padding = 'p-6',
  onClick,
  className = '',
}) {
  const baseClasses = 'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl relative overflow-hidden transition-all duration-300';
  const hoverClasses = hover ? 'hover:-translate-y-1 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700' : '';
  const cursorClass = onClick ? 'cursor-pointer' : '';

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${cursorClass} ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
