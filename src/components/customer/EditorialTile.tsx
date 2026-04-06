'use client';

import React from 'react';
import Image from 'next/image';

interface EditorialTileProps {
  title: string;
  imagePath: string;
  description: string;
}

export default function EditorialTile({ title, imagePath, description }: EditorialTileProps) {
  return (
    <div className="glass-card" style={{ 
      position: 'relative', 
      overflow: 'hidden', 
      height: '400px',
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      cursor: 'pointer'
    }}>
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0 
      }}>
        <Image 
          src={imagePath} 
          alt={title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: 'cover', transition: 'var(--transition-smooth)' }} 
          className="tile-image"
        />
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)' 
        }} />
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
        <h3 className="brand-font" style={{ 
          fontSize: '1.2rem', 
          color: 'var(--primary-green)', 
          marginBottom: '0.5rem',
          letterSpacing: '2px'
        }}>
          {title}
        </h3>
        <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
          {description}
        </p>
      </div>

      <style jsx>{`
        .glass-card:hover .tile-image {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
