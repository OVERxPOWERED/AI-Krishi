'use client';

import { useState } from 'react';

const whyWheatReasons = [
  { label: 'Soil Moisture Levels', value: 'Excellent', icon: '💧' },
  { label: 'Current Market Demand', value: 'High', icon: '📊' },
  { label: 'NPK Balance', value: 'Sufficient', icon: '🧪' },
  { label: 'Seasonal Timing', value: 'Ideal', icon: '📅' },
];

const soilSummary = [
  { param: 'pH Level', value: '6.5', status: 'optimal' },
  { param: 'Nitrogen (N)', value: '110 kg/ha', status: 'optimal' },
  { param: 'Phosphorus (P)', value: '41 kg/ha', status: 'moderate' },
  { param: 'Potassium (K)', value: '210 kg/ha', status: 'high' },
];

const fertilizers = [
  { name: 'Urea', amount: '50', unit: 'kg', color: '#1565C0', note: 'Apply in split doses: 25kg at sowing, 25kg at 30 days.' },
  { name: 'DAP', amount: '30', unit: 'kg', color: '#2E7D32', note: 'Apply full dose basally at the time of sowing.' },
  { name: 'MOP', amount: '20', unit: 'kg', color: '#E65100', note: 'Apply full dose basally at the time of sowing.' },
];

const alternatives = [
  { name: 'Gram (Chickpea)', score: 78, desc: 'Requires less water, lower market price, good legume rotation.', color: '#2E7D32' },
  { name: 'Mustard', score: 65, desc: 'Soil nitrogen levels are slightly too high for optimal harvest.', color: '#F9A825' },
];

export default function MandiPage() {
  const [reportLoading, setReportLoading] = useState(false);

  const handleExport = () => {
    setReportLoading(true);
    setTimeout(() => {
      setReportLoading(false);
      alert('Report exported!');
    }, 1500);
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="mandi-header">
        <h1 className="mandi-title">Crop & Fertilizer Engine</h1>
        <p className="mandi-subtitle">AI-driven recommendations based on real-time soil data.</p>
        <button className="sync-btn" onClick={handleExport} disabled={reportLoading} id="btn-export-report">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 12 15 15" />
          </svg>
          {reportLoading ? 'Exporting...' : 'Export Report'}
        </button>
      </div>

      {/* AI Recommendation Hero */}
      <div className="crop-hero">
        <span className="crop-hero-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          AI Recommended
        </span>

        <h2 className="crop-hero-title">Best Crop for Your Soil:</h2>
        <p className="crop-hero-name">Wheat</p>
        <p className="crop-hero-desc">
          Based on your recent soil test, meteorological weather patterns, and current mandi rates (₹2100/qtl), Wheat offers the highest probability of success and profitability for this season.
        </p>

        {/* Confidence Score */}
        <div className="confidence-ring">
          <svg viewBox="0 0 120 120" width="100" height="100">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="50" fill="none" stroke="#fff" strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 50 * 0.94} ${2 * Math.PI * 50 * 0.06}`}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="confidence-center">
            <span className="confidence-value">94%</span>
            <span className="confidence-label">Confidence Score</span>
          </div>
        </div>
      </div>

      {/* Why Wheat? */}
      <div className="section-card">
        <h2 className="section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green-800)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Why Wheat?
        </h2>
        <div className="reason-grid">
          {whyWheatReasons.map((r) => (
            <div key={r.label} className="reason-item">
              <span className="reason-icon">{r.icon}</span>
              <div>
                <p className="reason-label">{r.label}</p>
                <p className="reason-value">{r.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Soil Summary */}
      <div className="section-card">
        <h2 className="section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          Soil Summary
          <span style={{ fontSize: 11, color: 'var(--gray-500)', fontWeight: 400, marginLeft: 'auto' }}>Tested 4 days ago</span>
        </h2>
        <div className="soil-table">
          {soilSummary.map((s) => (
            <div key={s.param} className="soil-row">
              <span className="soil-param">{s.param}</span>
              <span className="soil-value">{s.value}</span>
              <span className={`soil-status soil-status--${s.status}`}>{s.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fertilizer Breakdown */}
      <div className="section-card">
        <h2 className="section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gray-700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
          Fertilizer Breakdown
          <span style={{ fontSize: 11, color: 'var(--gray-500)', fontWeight: 400, marginLeft: 'auto' }}>(per acre)</span>
        </h2>

        {fertilizers.map((f) => (
          <div key={f.name} className="fertilizer-item">
            <div className="fertilizer-icon" style={{ background: f.color }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>
            <p className="fertilizer-name">{f.name}</p>
            <div className="fertilizer-amount">
              <span className="fertilizer-qty">{f.amount}</span>
              <span className="fertilizer-unit">{f.unit}</span>
            </div>
            <p className="fertilizer-note">{f.note}</p>
          </div>
        ))}
      </div>

      {/* Alternative Crop Comparisons */}
      <div className="section-card">
        <h2 className="section-title">Alternative Crop Comparisons</h2>

        {alternatives.map((alt) => (
          <div key={alt.name} className="alt-crop-card">
            <div className="alt-crop-header">
              <div className="alt-crop-score" style={{ borderColor: alt.color }}>
                <span className="alt-crop-pct" style={{ color: alt.color }}>{alt.score}%</span>
              </div>
              <div>
                <p className="alt-crop-name">{alt.name}</p>
                <p className="alt-crop-desc">{alt.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
