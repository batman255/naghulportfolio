import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

interface CustomCursorProps {
  cursorText?: string;
  cursorVariant?: 'default' | 'button' | 'project' | 'text' | 'hidden';
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  cursorText = '',
  cursorVariant = 'default'
}) => {
  const [isTouch, setIsTouch] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for cursor interpolation
  const mouseX = useSpring(0, { stiffness: 600, damping: 35 });
  const mouseY = useSpring(0, { stiffness: 600, damping: 35 });
  const ringX = useSpring(0, { stiffness: 220, damping: 25 });
  const ringY = useSpring(0, { stiffness: 220, damping: 25 });

  useEffect(() => {
    // Detect touch / mobile
    const checkTouch = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 1024;
      setIsTouch(isTouchDevice);
      if (!isTouchDevice) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    checkTouch();
    window.addEventListener('resize', checkTouch);

    const handleMouseMove = (e: MouseEvent) => {
      if (isTouch) return;
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [isTouch, isVisible, mouseX, mouseY, ringX, ringY]);

  if (isTouch || !isVisible) return null;

  const isProject = cursorVariant === 'project';
  const isButton = cursorVariant === 'button';

  return (
    <>
      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 0 : isButton ? 6 : 6,
          height: isProject ? 0 : isButton ? 6 : 6,
          backgroundColor: '#ffffff',
          opacity: isProject ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer expanding ring or project tag */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 130 : isButton ? 56 : 34,
          height: isProject ? 42 : isButton ? 56 : 34,
          borderRadius: isProject ? '20px' : '9999px',
          backgroundColor: isProject
            ? 'rgba(79, 70, 229, 0.95)'
            : isButton
            ? 'rgba(255, 255, 255, 0.12)'
            : 'transparent',
          borderColor: isProject
            ? 'rgba(255, 255, 255, 0.4)'
            : isButton
            ? 'rgba(99, 102, 241, 0.6)'
            : 'rgba(255, 255, 255, 0.35)',
          borderWidth: isProject ? '1px' : '1px',
          backdropFilter: isProject || isButton ? 'blur(8px)' : 'none',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      >
        {isProject && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[11px] font-semibold tracking-wider text-white uppercase whitespace-nowrap px-3 flex items-center gap-1"
          >
            {cursorText || 'VIEW PROJECT →'}
          </motion.span>
        )}
      </motion.div>
    </>
  );
};
