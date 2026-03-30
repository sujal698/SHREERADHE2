import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  
  // Motion values for the cursor position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring config for smooth "lag" following
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16); // Center the 32px circle
      cursorY.set(e.clientY - 16);
    };
    
    // Detect hover on links, buttons, and custom triggers
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName?.toLowerCase() === 'a' ||
        target.tagName?.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor-hover]')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  // Disable default cursor by applying a global class or doing it via CSS
  // Here we just render the visual element. We assume `cursor-none` is applied to body.

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-exclusion flex items-center justify-center transition-transform duration-200"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          backgroundColor: isHovering ? 'white' : 'transparent',
          border: isHovering ? 'none' : '2px solid rgba(255, 255, 255, 0.4)',
          scale: isHovering ? 2.5 : 1,
          boxShadow: isHovering ? '0 0 20px rgba(255,255,255,0.8)' : '0 0 10px rgba(255,255,255,0.2)'
        }}
      />
      {/* Outer Glow behind the main dot */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[9998] bg-blue-500/10 blur-md transition-transform duration-500"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: isHovering ? 3 : 1,
          translateX: '-8px', // offset the 8px difference between 32px and 48px
          translateY: '-8px'
        }}
      />
    </>
  );
}
