'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function ScannerCapturePage() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);
  const [flashOn, setFlashOn] = useState(false);

  const handleScan = () => {
    setScanning(true);
    // Simulate scan processing
    setTimeout(() => {
      router.push('/scanner/result');
    }, 2000);
  };

  return (
    <div className="scanner-capture-page">
      {/* Camera Viewfinder */}
      <div className="scanner-viewfinder">
        <Image
          src="/images/leaf-scan-bg.png"
          alt="Leaf being scanned"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />

        {/* Top Controls */}
        <div className="scanner-top-controls">
          <button
            className="scanner-circle-btn"
            onClick={() => router.back()}
            aria-label="Go back"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className={`scanner-circle-btn ${flashOn ? 'scanner-circle-btn--active' : ''}`}
            onClick={() => setFlashOn(!flashOn)}
            aria-label="Toggle flash"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </button>
        </div>

        {/* Tip Banner */}
        <div className="scanner-tip">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F9A825" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <span>Ensure clear daylight for best results</span>
        </div>

        {/* Scan Frame */}
        <div className={`scan-frame ${scanning ? 'scan-frame--scanning' : ''}`}>
          <div className="scan-corner scan-corner--tl" />
          <div className="scan-corner scan-corner--tr" />
          <div className="scan-corner scan-corner--bl" />
          <div className="scan-corner scan-corner--br" />
          {scanning && <div className="scan-line" />}
        </div>
      </div>

      {/* Bottom Pull Handle */}
      <div className="scanner-pull-handle">
        <div className="pull-bar" />
      </div>

      {/* Bottom Controls */}
      <div className="scanner-bottom-controls">
        <button className="scanner-action-btn scanner-action-btn--secondary" aria-label="Upload from gallery">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </button>

        <button
          className={`scanner-scan-btn ${scanning ? 'scanner-scan-btn--active' : ''}`}
          onClick={handleScan}
          disabled={scanning}
          aria-label="Scan leaf"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="7" y1="12" x2="17" y2="12" />
            <line x1="12" y1="7" x2="12" y2="17" />
          </svg>
        </button>

        <button className="scanner-action-btn scanner-action-btn--secondary" aria-label="Help">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </button>
      </div>
    </div>
  );
}
