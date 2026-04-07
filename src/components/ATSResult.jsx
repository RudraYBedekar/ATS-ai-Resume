import { Server, Database, Check, X } from 'lucide-react'

export default function ATSResult({ results, setStep }) {
  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>ATS Match <span className="title-gradient">Results</span></h2>
        <p style={{ color: 'var(--text-secondary)' }}>Based on analyzing: <strong>{results.fileName}</strong></p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '300px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Server color="var(--accent-primary)" /> 
            <h3 style={{ fontSize: '1.2rem' }}>Overall ATS Match</h3>
          </div>
          
          <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: `conic-gradient(var(--accent-primary) ${results.matchScore}%, rgba(255,255,255,0.1) 0)` }}>
            <div style={{ background: 'var(--bg-dark)', width: '130px', height: '130px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700 }}>{results.matchScore}%</span>
            </div>
          </div>
          <p style={{ marginTop: '1.5rem', color: results.matchScore > 80 ? 'var(--success)' : 'var(--warning)', fontWeight: 600 }}>
            {results.matchScore > 80 ? 'Excellent Match' : 'Needs Improvement'}
          </p>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>Keyword Extraction</h3>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>FOUND IN RESUME</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {results.foundKeywords.map(kw => (
              <span key={kw} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(0, 230, 118, 0.1)', color: 'var(--success)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
                <Check size={14} /> {kw}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>MISSING KEYWORDS (Consider adding)</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {results.missingKeywords.map(kw => (
              <span key={kw} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(255, 23, 68, 0.1)', color: 'var(--error)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>
                <X size={14} /> {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      {results.managerFeedback && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-primary)', background: 'rgba(122, 60, 255, 0.05)' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            💡 Hiring Manager's Honest Take
          </h3>
          <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>
            {results.managerFeedback}
          </p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button className="btn-primary" onClick={() => setStep('jobs')}>View Job Recommendations</button>
      </div>
    </div>
  )
}
