import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface CardProps extends React.ComponentPropsWithoutRef<typeof motion.div> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  variant?: 'default' | 'blue' | 'yellow' | 'red' | 'dark';
}

export const GlassCard = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, glow = true, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-bg-secondary/40 border-border-default/50 text-text-primary",
      blue: "bg-rdc-blue/10 border-rdc-blue/30 text-rdc-blue",
      yellow: "bg-rdc-blue/10 border-rdc-blue/30 text-rdc-blue",
      red: "bg-rdc-blue/10 border-rdc-blue/30 text-rdc-blue",
      dark: "bg-slate-900/90 border-white/10 text-white"
    };

    return (
      <motion.div
        ref={ref}
        whileHover={glow ? { y: -4, transition: { duration: 0.2 } } : {}}
        className={cn(
          "backdrop-blur-xl rounded-xl p-8 border transition-all duration-300",
          variants[variant],
          glow && "hover:shadow-2xl hover:shadow-black/5",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'neon-yellow' | 'neon-red' | 'ghost' | 'outline';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', className, ...props }, ref) => {
    const variants = {
      primary: "bg-rdc-blue text-white hover:bg-rdc-blue-deep shadow-[0_0_15px_rgba(0,127,255,0.3)]",
      secondary: "border border-rdc-blue text-rdc-blue hover:bg-rdc-blue/10",
      "neon-yellow": "bg-rdc-blue text-white shadow-[0_0_15px_rgba(0,127,255,0.3)] font-bold",
      "neon-red": "bg-rdc-blue-deep text-white shadow-[0_0_15px_rgba(0,91,187,0.28)] font-bold",
      ghost: "text-text-secondary hover:text-rdc-blue hover:bg-white/5",
      outline: "border border-border-default text-text-primary hover:bg-bg-secondary"
    };

    return (
      <button
        ref={ref}
        className={cn(
          "px-6 py-2.5 rounded-xl font-medium transition-all duration-300 disabled:opacity-50",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
