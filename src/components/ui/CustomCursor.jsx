import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // default | project | play | interactive
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 35, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 35, mass: 0.4 });

  useEffect(() => {
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (isTouch || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const onMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        setCursorMode(cursorEl.getAttribute('data-cursor') || 'interactive');
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"]');
      setCursorMode(interactiveEl ? 'interactive' : 'default');
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const isLabeled = cursorMode === 'project' || cursorMode === 'play';

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: isLabeled ? 64 : cursorMode === 'interactive' ? 28 : 10,
          height: isLabeled ? 28 : cursorMode === 'interactive' ? 28 : 10,
          backgroundColor: isLabeled
            ? 'rgba(143, 179, 217, 0.95)'
            : cursorMode === 'interactive'
            ? 'rgba(143, 179, 217, 0.18)'
            : 'rgba(226, 228, 233, 0.9)',
          borderColor:
            cursorMode === 'interactive'
              ? 'rgba(143, 179, 217, 0.7)'
              : 'transparent',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex items-center justify-center rounded-full border"
      >
        {isLabeled && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-void-950">
            {cursorMode === 'play' ? 'Play' : 'View'}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
