import React from 'react';

const BlurBackground = ({ 
  top = 'auto', 
  left = 'auto', 
  right = 'auto', 
  bottom = 'auto', 
  color = 'rgba(255, 255, 255, 0.4)' // Standart 40% oq
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: top,
        left: left,
        right: right,
        bottom: bottom,
        
        // Responsive o'lcham: Kompyuterda 300x200px, Mobilda kichrayadi
        width: 'min(300px, 70vw)',
        height: 'min(200px, 50vw)',
        
        // Siz aytgandek 50% gacha yorqinlik va cheti blur
        background: `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 100%)`,
        filter: 'blur(60px)', // Yumshoq tarqalish uchun
        
        borderRadius: '50%',
        zIndex: 0, 
        pointerEvents: 'none', // Saytdagi tugmalarga xalaqit bermaydi
      }}
    />
  );
};

export default BlurBackground;