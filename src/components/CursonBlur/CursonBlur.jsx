import React, { useState, useEffect } from 'react';

const CursorBlur = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none', // Saytdagi tugmalarni bosishga xalaqit bermasligi uchun
        zIndex: 9999, // Hamma narsadan ustun turishi uchun (yoki orqada bo'lishi uchun -1)
        background: `radial-gradient(150px at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.1), transparent 80%)`,
      }}
    />
  );
};

export default CursorBlur;