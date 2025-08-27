import { cn } from '@/lib/utils';
import React from 'react';


const Button = ({
  children,
  className,
}) => {
  return (
    <button
      className={cn(
        "px-4 py-2 text-white bg-primary rounded-lg w-max",
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;