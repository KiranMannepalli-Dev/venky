import React from 'react';
import { TrendingUp, Award, Building, Landmark, Globe } from 'lucide-react';

export default function InvestmentSection() {
  const verifiedStats = [
    {
      figure: "+16.2%",
      title: "Luxury Capital Appreciation",
      description: "Year-on-year price growth in Kokapet Neopolis and Financial District luxury corridors.",
      source: "Source: Knight Frank India Prime Residential Index, Q3 2024"
    },
    {
      figure: "8.4%",
      title: "Commercial Gross Yield",
      description: "Average gross rental yield for pre-leased Grade-A corporate assets in West Hyderabad.",
      source: "Source: JLL India Commercial Real Estate Pulse, 2024"
    },
    {
      figure: "158 km",
      title: "Signal-Free ORR Transit",
      description: "8-lane expressway connecting all IT corridors to Rajiv Gandhi International Airport.",
      source: "Source: Hyderabad Metropolitan Development Authority (HMDA)"
    },
    {
      figure: "#1 in India",
      title: "Quality of Living Benchmark",
      description: "Ranked India's top metropolitan city for quality of living for multiple consecutive years.",
      source: "Source: Mercer Quality of Living Survey, 2023–2024"
    }
  ];

  return (
    <section id="investment" className="section-wrapper alt-bg" aria-label="Investment in Hyderabad Real Estate">
      <div className="content-container">
        {/* Section Header */}
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Market Intelligence</span>
          </div>

          <div className="section-header-row">
            <div>
              <h2 className="section-title-large">Why Hyderabad Leads Indian Real Estate</h2>
              <p className="section-subtitle-description">
                Grounded in world-class infrastructure, visionary government urban planning, and the expansion of Fortune 500 technology campuses, Hyderabad represents South Asia's most resilient capital growth market.
              </p>
            </div>
          </div>
        </div>

        {/* Verified Stats Grid */}
        <div className="investment-stats-grid">
          {verifiedStats.map((item, idx) => (
            <div key={idx} className="stat-metric-card">
              <span className="stat-figure">{item.figure}</span>
              <h3 className="stat-title">{item.title}</h3>
              <p className="stat-note">{item.description}</p>
              <span className="verified-source-tag">{item.source}</span>
            </div>
          ))}
        </div>

        {/* Strategic Investment Drivers Card */}
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '20px',
            padding: '36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#B8860B', marginBottom: '12px' }}>
              <Building size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                Neopolis SEZ Infrastructure
              </h4>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.65', color: '#64748B', fontWeight: 400 }}>
              The 530-acre Neopolis master-development in Kokapet features 45-metre wide internal arterial avenues, dedicated utility ducts, and unlimited FSI approvals for landmark sky mansions.
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#B8860B', marginBottom: '12px' }}>
              <Landmark size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                Metro Phase-2 Airport Corridor
              </h4>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.65', color: '#64748B', fontWeight: 400 }}>
              The approved 31 km high-speed Metro express route from Gachibowli to Rajiv Gandhi International Airport ensures rapid 20-minute direct connectivity for business travelers and global executives.
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#B8860B', marginBottom: '12px' }}>
              <Globe size={20} />
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                Global Tech & GCC Headquarters
              </h4>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.65', color: '#64748B', fontWeight: 400 }}>
              Hyderabad hosts the largest global campuses outside the US for Microsoft, Amazon, Google, and Apple, driving sustainable demand from ultra-high-net-worth leadership.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
