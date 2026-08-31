import { useState } from 'react';

export function useCardDeck(itemCount: number) {
  const [order, setOrder] = useState(() =>
    Array.from({ length: itemCount }, (_, i) => i)
  );
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const next = () => {
    setDirection('next');
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  const prev = () => {
    setDirection('prev');
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  return { order, direction, next, prev };
}
