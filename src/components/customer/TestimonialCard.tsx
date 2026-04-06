'use client';

import React from 'react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  location: string;
}

export default function TestimonialCard({ quote, author, location }: TestimonialCardProps) {
  return (
    <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '4px solid var(--primary-green)' }}>
      <p style={{ fontSize: '1.1rem', fontStyle: 'italic', color: 'white', lineHeight: '1.6' }}>
        "{quote}"
      </p>
      <div>
        <div className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--primary-green)' }}>
          {author}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
          {location}
        </div>
      </div>
    </div>
  );
}
