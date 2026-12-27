"use client";

import { useEffect, useState, useRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: true,
    margin: '-10px',
  });
  const [displayValue, setDisplayValue] = useState('0');
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 40,
    stiffness: 100,
  });

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(decimals > 0 ? latest.toFixed(decimals) : Math.floor(latest).toString());
    });
    return unsubscribe;
  }, [springValue, decimals]);

  useEffect(() => {
    if (prefersReducedMotion) {
      motionValue.jump(value);
      springValue.jump(value);
      return;
    }
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, springValue, value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
