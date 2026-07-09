import { Star } from 'lucide-react';

export function Badge({ children, colorClass = 'text-primary-600 bg-primary-600/10', className = '' }) {
  // If the previous code passed a hex color, we try to support it by falling back to inline styles 
  // if `colorClass` looks like a hex code instead of a Tailwind class.
  const isHex = colorClass.startsWith('#') || colorClass.startsWith('var');
  const style = isHex ? { color: colorClass, backgroundColor: `${colorClass}18` } : {};
  const tailwindClasses = isHex ? '' : colorClass;

  return (
    <span 
      style={style}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${tailwindClasses} ${className}`}
    >
      {children}
    </span>
  );
}

export function Rating({ value = 0, count, size = 14, className = '' }) {
  const stars = [];
  const fullStars = Math.floor(value);
  const hasHalf = value % 1 >= 0.5;

  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        size={size}
        fill={i < fullStars ? '#f59e0b' : i === fullStars && hasHalf ? 'url(#halfGrad)' : 'none'}
        stroke={i < fullStars || (i === fullStars && hasHalf) ? '#f59e0b' : 'currentColor'}
        className={i >= fullStars && !(i === fullStars && hasHalf) ? 'text-gray-300 dark:text-gray-600' : ''}
        strokeWidth={1.5}
      />
    );
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <svg width="0" height="0">
        <defs>
          <linearGradient id="halfGrad">
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
      {stars}
      {value > 0 && (
        <span className="text-[13px] font-semibold text-gray-600 dark:text-gray-300 ml-1">
          {value.toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span className="text-xs text-gray-400 dark:text-gray-500">
          ({count})
        </span>
      )}
    </div>
  );
}

export function SectionTitle({ title, subtitle, center = true, className = '' }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : 'text-left'} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight text-gray-900 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
