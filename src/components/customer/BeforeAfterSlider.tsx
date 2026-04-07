'use client';

import React, { useState, useRef, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ beforeImage, afterImage }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <div 
      ref={containerRef}
      className="before-after-container"
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
      style={{ 
        position: 'relative', 
        width: '100%', 
        paddingBottom: '66.67%', // 3:2 Aspect Ratio
        overflow: 'hidden',
        borderRadius: '8px',
        cursor: 'ew-resize',
        background: '#111'
      }}
    >
      {/* After Image (Background) */}
      <img 
        src={afterImage} 
        alt="After" 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover' 
        }} 
      />

      {/* Before Image (Foreground Clip) */}
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: `${sliderPos}%`, 
          height: '100%', 
          overflow: 'hidden',
          borderRight: '2px solid var(--primary-green)',
          boxShadow: '0 0 15px rgba(57, 255, 20, 0.3)'
        }}
      >
        <img 
          src={beforeImage} 
          alt="Before" 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: `${100 * (100 / sliderPos)}%`, // Compensation for parent width
            height: '100%', 
            objectFit: 'cover',
            maxWidth: 'none'
          }} 
        />
        {/* Label Before */}
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '0.2rem 0.6rem', fontSize: '0.6rem', fontWeight: '900', borderRadius: '4px' }}>BEFORE</div>
      </div>

      {/* Label After */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--primary-green)', color: 'black', padding: '0.2rem 0.6rem', fontSize: '0.6rem', fontWeight: '900', borderRadius: '4px' }}>AFTER</div>

      {/* Slider Handle */}
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          bottom: 0, 
          left: `${sliderPos}%`, 
          width: '4px', 
          background: 'var(--primary-green)',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div style={{ 
          width: '30px', 
          height: '30px', 
          background: 'var(--primary-green)', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          border: '4px solid #000',
          boxShadow: '0 0 20px rgba(57, 255, 20, 0.5)'
        }}>
          <div style={{ color: 'black', fontSize: '0.8rem', fontWeight: '900' }}>↔</div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
