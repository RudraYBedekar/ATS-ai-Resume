import { useState } from 'react'
import { Rocket } from 'lucide-react'
import './index.css'

import Uploader from './components/Uploader'
import ATSResult from './components/ATSResult'
import JobRecommender from './components/JobRecommender'

function App() {
  const [step, setStep] = useState('upload') // 'upload', 'results', 'jobs'
  const [results, setResults] = useState(null)

  const handleAnalysisComplete = (data) => {
    setResults(data)
    setStep('results')
  }

  const handleReset = () => {
    setStep('upload')
    setResults(null)
  }

  return (
    <div className="app-container">
      <header className="header animate-fade-in">
        <div className="logo" style={{ cursor: 'pointer' }} onClick={handleReset}>
          <Rocket className="text-accent-primary" color="#7a3cff" />
          <span>Role<span className="title-gradient">Match</span></span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>v1.0 (Early Career Edition)</span>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        {step === 'upload' && (
          <section style={{ textAlign: 'center', marginBottom: '3rem' }} className="animate-fade-in">
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>
              Land Your Dream <br/> 
              <span className="title-gradient">Data Analyst & DevOps</span> Role
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
              Upload your resume, get an instant ATS compatibility score, and apply to early-career roles tailored uniquely to your skills.
            </p>
            <Uploader onAnalyze={handleAnalysisComplete} />
          </section>
        )}

        {step === 'results' && results && (
          <ATSResult results={results} setStep={setStep} />
        )}

        {step === 'jobs' && results && (
          <JobRecommender results={results} onReset={handleReset} />
        )}
      </main>
    </div>
  )
}

export default App
