import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

// Warp-zoom page transition: content scales up slightly and fades in on enter,
// fades/scales out on exit. Reduced-motion users get a plain cross-fade.
export function PageTransition({ children, warp = false }: { children: ReactNode; warp?: boolean }) {
  const reduce = useReducedMotion();

  const initial = reduce
    ? { opacity: 0 }
    : { opacity: 0, scale: warp ? 1.08 : 0.985, filter: 'blur(4px)' };
  const animate = reduce
    ? { opacity: 1 }
    : { opacity: 1, scale: 1, filter: 'blur(0px)' };
  const exit = reduce ? { opacity: 0 } : { opacity: 0, scale: warp ? 0.96 : 1.01 };

  return (
    <motion.div
      initial={initial}
      animate={animate}
      exit={exit}
      transition={{ duration: reduce ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
