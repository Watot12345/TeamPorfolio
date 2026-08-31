import { useRef, useEffect } from 'react';
import rough from 'roughjs';

type SketchVariant = 'line' | 'fill' | 'circle' | 'logo';

export function useSketch(variant: SketchVariant = 'line', seed = 1) {
  const containerRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const draw = () => {
      if (svgRef.current) {
        svgRef.current.remove();
        svgRef.current = null;
      }
      const { width, height } = el.getBoundingClientRect();
      if (width < 2 || height < 2) return;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));
      svg.style.position = 'absolute';
      svg.style.inset = '0';
      svg.style.pointerEvents = 'none';
      svg.style.overflow = 'visible';
      el.style.position = 'relative';
      el.prepend(svg);
      svgRef.current = svg as unknown as SVGSVGElement;

      const rc = rough.svg(svg as unknown as SVGSVGElement);
      const opts = {
        stroke: '#161616',
        strokeWidth: 1.6,
        roughness: 1.6,
        bowing: 1.2,
        seed,
      };

      if (variant === 'fill') {
        svg.appendChild(
          rc.rectangle(2, 2, width - 4, height - 4, {
            ...opts,
            fill: '#161616',
            fillStyle: 'solid',
          })
        );
      } else if (variant === 'circle') {
        svg.appendChild(
          rc.circle(width / 2, height / 2, Math.min(width, height) - 6, opts)
        );
      } else if (variant === 'logo') {
        svg.appendChild(
          rc.rectangle(2, 2, width - 4, height - 4, {
            ...opts,
            strokeWidth: 2.4,
            roughness: 2,
          })
        );
      } else {
        svg.appendChild(rc.rectangle(2, 2, width - 4, height - 4, opts));
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (svgRef.current) {
        svgRef.current.remove();
        svgRef.current = null;
      }
    };
  }, [variant, seed]);

  return containerRef;
}
