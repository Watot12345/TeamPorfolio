import React from 'react';
import { useSketch } from '../../hooks/useSketch';

type SketchVariant = 'line' | 'fill' | 'circle' | 'logo';

interface SketchBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SketchVariant;
  seed?: number;
}

export function SketchBox({
  variant = 'line',
  seed = 1,
  className = '',
  children,
  ...rest
}: SketchBoxProps) {
  const ref = useSketch(variant, seed);

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      className={`sketch-box ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
