import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { fadeUp } from '@/utils/motion';

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * Scroll-triggered reveal wrapper. Animates once when it enters the viewport
 * and respects users who prefer reduced motion.
 */
export default function Reveal({ children, variants = fadeUp, className, id, delay = 0 }: RevealProps) {
  const resolved = useMemo<Variants>(() => {
    if (!delay) return variants;
    const show = (variants.show ?? {}) as Record<string, unknown>;
    return {
      ...variants,
      show: { ...show, transition: { ...(show.transition as object | undefined), delay } },
    };
  }, [variants, delay]);

  return (
    <motion.div
      id={id}
      className={className}
      variants={resolved}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
