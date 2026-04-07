'use client';

import React, { useState } from 'react';

const SOSButton: React.FC = () => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const triggerSOSRescue = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser. Please call Spectrum directly: +263 778 374 596");
      return;
    }

    setIsCapturing(true);
    setStatus("CAPTURING GPS...");

    const geoOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      setStatus("DISPATCHING...");

      const sosPayload = {
        // In a real app, this would be fetched from auth/session
        clientId: 'ANONYMOUS', 
        coordinates: { lat: latitude, lng: longitude },
        accuracy_meters: accuracy,
        timestamp: new Date().toISOString()
      };

      try {
        const response = await fetch('/api/sos/request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sosPayload)
        });

        const data = await response.json();

        if (response.ok) {
          setStatus("RESCUE INITIATED!");
          // Open WhatsApp as a fallback/primary handshake with context
          const message = encodeURIComponent(`🚨 SOS TRIGGERED\n\nI have a vehicle breakdown and need immediate assistance.\n\n📍 My Location: https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}\n\nTracking ID: ${data.trackingId}`);
          window.open(`https://wa.me/263778374596?text=${message}`, '_blank');
        } else {
          throw new Error(data.error || "Server error");
        }
      } catch (error: any) {
        console.error("SOS Link Failed:", error);
        alert(`SOS Dispatch Failed: ${error.message}. Please call us immediately!`);
        setStatus("RETRY SOS");
      } finally {
        setIsCapturing(false);
      }
    }, (error) => {
      console.error("GPS Error:", error);
      alert("Error capturing location. Please ensure GPS/Location is enabled in your browser.");
      setIsCapturing(false);
      setStatus(null);
    }, geoOptions);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
      {status && (
        <div style={{ 
          background: 'var(--accent-red)', 
          color: 'white', 
          fontSize: '0.6rem', 
          padding: '0.3rem 0.8rem', 
          borderRadius: '4px',
          fontWeight: '900',
          letterSpacing: '1px',
          boxShadow: '0 5px 15px rgba(255,0,0,0.3)'
        }}>
          {status}
        </div>
      )}
      <button 
        onClick={triggerSOSRescue}
        disabled={isCapturing}
        className="btn-sos" 
        style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '1.2rem 2.5rem',
          opacity: isCapturing ? 0.8 : 1,
          cursor: isCapturing ? 'wait' : 'pointer'
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>🚨</span>
        {isCapturing ? 'RESCUE IN PROGRESS...' : 'SOS BREAKDOWN & TOWING'}
      </button>
    </div>
  );
};

export default SOSButton;
