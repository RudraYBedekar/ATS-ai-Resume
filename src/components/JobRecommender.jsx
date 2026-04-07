import { Briefcase, MapPin, Building, ExternalLink, Key } from 'lucide-react'

const MOCK_JOBS = [
  { id: 1, title: 'Junior DevOps Engineer', company: 'CloudScale Tech', type: 'Remote', salary: '$85k - $105k', reqs: ['AWS', 'Docker', 'Linux'], role: 'devops' },
  { id: 2, title: 'Entry-Level Data Analyst', company: 'DataMetrics Ltd', type: 'Hybrid / NY', salary: '$75k - $90k', reqs: ['SQL', 'Python', 'Excel'], role: 'data' },
  { id: 3, title: 'Site Reliability Engineering Intern', company: 'Streamify', type: 'Remote', salary: '$40/hr', reqs: ['Git', 'Python', 'Networking'], role: 'devops' },
  { id: 4, title: 'Data Operations Associate', company: 'Finserve Bank', type: 'On-site / Chicago', salary: '$70k - $80k', reqs: ['SQL', 'Tableau', 'Reporting'], role: 'data' },
]

export default function JobRecommender({ results, onReset }) {
  // Simple filtering based on higher score
  const isDevopsPreferred = results.devopsScore > results.analystScore;
  const sortedJobs = [...MOCK_JOBS].sort((a, b) => {
    if (a.role === 'devops' && isDevopsPreferred) return -1;
    if (a.role === 'data' && !isDevopsPreferred) return -1;
    return 1;
  });

  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Your Recommended <span className="title-gradient">Roles</span></h2>
        <p style={{ color: 'var(--text-secondary)' }}>Based on your {Math.max(results.devopsScore, results.analystScore)}% match score</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.5rem', marginBottom: '-1rem' }}>
        <Key size={16} color="var(--text-secondary)" />
        <input 
          type="password" 
          placeholder="LinkedIn API Key (Optional)" 
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.85rem' }} 
        />
        <button className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Live Fetch</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {sortedJobs.map((job) => (
          <div key={job.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                <Briefcase color="var(--text-primary)" size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {job.title}
                  {((isDevopsPreferred && job.role === 'devops') || (!isDevopsPreferred && job.role === 'data')) && (
                     <span style={{ fontSize: '0.7rem', background: 'rgba(122, 60, 255, 0.2)', color: 'var(--accent-primary)', padding: '2px 8px', borderRadius: '12px' }}>Top Match</span>
                  )}
                </h3>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Building size={14} /> {job.company}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} /> {job.type}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {job.reqs.map(req => (
                     <span key={req} style={{ fontSize: '0.75rem', border: '1px solid var(--card-border)', padding: '2px 8px', borderRadius: '4px' }}>{req}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--success)' }}>{job.salary}</div>
              <button className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
                Quick Apply <ExternalLink size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
        <button className="btn-outline" onClick={onReset}>Analyze Another Resume</button>
      </div>
    </div>
  )
}
