import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "group flex items-center transition-transform active:scale-95",
        className
      )}
      {...props}
    >
      <div className="flex h-12 w-12 items-center justify-center bg-bright-indigo-500 text-white transition-colors group-hover:bg-bright-indigo-400">
        <ChevronRight className="h-6 w-6" />
      </div>
      <div className="flex h-12 items-center bg-midnight-blue-950 px-6 text-sm font-bold uppercase tracking-wider text-white transition-colors group-hover:bg-midnight-blue-900">
        {children}
      </div>
    </button>
  );
}
