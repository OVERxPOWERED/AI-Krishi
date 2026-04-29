'use client';

import { useState } from 'react';
import TopBar from '@/app/components/ui/TopBar';

export default function AlertsPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="dashboard-page">
      <TopBar location="Nashik, MH" weather="28°C, Partly Cloudy" />

      {!dismissed && (
        <div className="alert-card-critical">
          <div className="alert-critical-header">
            <span className="alert-critical-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C62828" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Critical Alert
            </span>
            <button
              className="alert-dismiss"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss alert"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <h2 className="alert-zone-title">Zone 4</h2>
          <p className="alert-zone-sub">North-East Quadrant</p>

          {/* Metric Cards */}
          <div className="metric-grid" style={{ padding: 0, marginTop: 16 }}>
            <div className="alert-metric-card">
              <div className="metric-card-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C62828" strokeWidth="2">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
                <span className="metric-label" style={{ color: '#C62828' }}>Moisture</span>
              </div>
              <div className="alert-metric-row">
                <span className="alert-metric-value" style={{ color: '#C62828' }}>12</span>
                <span className="alert-metric-unit">%</span>
              </div>
              <div className="alert-bar">
                <div className="alert-bar-fill alert-bar-fill--danger" style={{ width: '12%' }} />
              </div>
            </div>

            <div className="alert-metric-card">
              <div className="metric-card-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E65100" strokeWidth="2">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                </svg>
                <span className="metric-label" style={{ color: '#E65100' }}>Temp</span>
              </div>
              <div className="alert-metric-row">
                <span className="alert-metric-value">24</span>
                <span className="alert-metric-unit">°C</span>
              </div>
              <div className="alert-bar">
                <div className="alert-bar-fill alert-bar-fill--warning" style={{ width: '60%' }} />
              </div>
            </div>
          </div>

          {/* AI Recommendation */}
          <div className="alert-ai-box">
            <div className="alert-ai-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
                <line x1="12" y1="2" x2="12" y2="6" />
                <line x1="12" y1="18" x2="12" y2="22" />
                <line x1="2" y1="12" x2="6" y2="12" />
                <line x1="18" y1="12" x2="22" y2="12" />
              </svg>
              <span className="alert-ai-title">AI Recommendation</span>
            </div>
            <p className="alert-ai-text">
              Soil moisture is critically low. Immediate irrigation recommended to prevent crop stress. Weather forecast shows no rain for the next 48 hours.
            </p>
          </div>
        </div>
      )}

      {dismissed && (
        <div className="section-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <h2 className="section-title" style={{ justifyContent: 'center', marginTop: 16 }}>All Clear</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: 14, marginTop: 8 }}>
            No pending alerts. Your farm is in good condition.
          </p>
        </div>
      )}
    </div>
  );
}
