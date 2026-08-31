import React from 'react';
import { SketchBox } from '../ui/SketchBox';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline';
  seed?: number;
}

export function Button({
  variant = 'outline',
  seed = 1,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <SketchBox
      variant={variant === 'solid' ? 'fill' : 'line'}
      seed={seed}
      className={`sketch-btn ${variant === 'solid' ? 'sketch-btn--solid' : 'sketch-btn--outline'} ${className}`}
    >
      <button className="sketch-btn__inner" {...rest}>
        {children}
      </button>
    </SketchBox>
  );
}
