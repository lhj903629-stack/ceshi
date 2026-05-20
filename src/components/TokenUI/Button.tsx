// Token UI - Button Component
// Following imToken Design System from DESIGN.md

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ButtonHTMLAttributes, forwardRef } from 'react';

function cn(...inputs: (string | undefined | false | null)[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'spirit';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-token-primary text-white hover:bg-token-primary-hover focus:ring-token-primary shadow-sm',
      secondary: 'bg-token-input text-token-foreground hover:bg-token-card focus:ring-token-muted',
      danger: 'bg-risk-danger text-white hover:bg-red-700 focus:ring-risk-danger shadow-sm',
      ghost: 'bg-transparent text-token-foreground hover:bg-token-card focus:ring-token-muted',
      spirit: 'bg-gradient-to-r from-spirit-glow to-spirit-cyan text-white hover:shadow-lg hover:shadow-spirit-glow/30 focus:ring-spirit-glow',
    };

    const sizes = {
      sm: 'h-8 px-4 text-sm',
      md: 'h-10 px-6 text-sm',
      lg: 'h-12 px-8 text-base',
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
