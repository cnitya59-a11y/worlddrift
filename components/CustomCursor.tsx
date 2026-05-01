"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const rotation = useMotionValue(0);
  const lastPos = useRef({ x: 0, y: 0 });

  const springConfig = { damping: 25, stiffness: 300 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);
  const rotate = useSpring(rotation, { damping: 10, stiffness: 60 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);

      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        rotation.set(angle);
      }
      lastPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY, rotation]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[99999] pointer-events-none select-none"
      style={{ x, y, rotate }}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        {/* Compass rose */}
        <circle cx="16" cy="16" r="14" stroke="#ff6b47" strokeWidth="1.5" strokeOpacity="0.8" />
        <circle cx="16" cy="16" r="2.5" fill="#ff6b47" />
        {/* N/S points */}
        <polygon points="16,2 14,14 18,14" fill="#ff6b47" />
        <polygon points="16,30 14,18 18,18" fill="#e8d5b0" fillOpacity="0.6" />
        {/* E/W points */}
        <polygon points="30,16 18,14 18,18" fill="#e8d5b0" fillOpacity="0.6" />
        <polygon points="2,16 14,14 14,18" fill="#e8d5b0" fillOpacity="0.6" />
        {/* Diagonal minor points */}
        <line x1="8" y1="8" x2="11" y2="11" stroke="#e8d5b0" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="24" y1="8" x2="21" y2="11" stroke="#e8d5b0" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="8" y1="24" x2="11" y2="21" stroke="#e8d5b0" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="24" y1="24" x2="21" y2="21" stroke="#e8d5b0" strokeWidth="1" strokeOpacity="0.4" />
      </svg>
    </motion.div>
  );
}
