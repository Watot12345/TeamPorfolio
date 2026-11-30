import React from 'react';

type BoxVariant = 'line' | 'fill' | 'circle' | 'logo';

interface SketchBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BoxVariant;
  seed?: number;
}

export function SketchBox({
  variant = 'line',
  className = '',
  children,
  ...rest
}: SketchBoxProps) {
  return (
    <div
      className={`sketch-box sketch-box--${variant} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
