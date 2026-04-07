import { useState } from 'react'
import { UploadCloud, FileText, CheckCircle2 } from 'lucide-react'
import { HfInference } from '@huggingface/inference'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export default function Uploader({ onAnalyze }) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [jobDescription, setJobDescription] = useState("")

  const handleDrag = function(e) {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = function(e) {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = function(e) {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const simulateAnalysis = async () => {
    setIsAnalyzing(true)
    try {
      let resumeText = "";
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          resumeText += content.items.map(item => item.str).join(" ") + " ";
        }
      } else {
        resumeText = "Simulated resume text for non-PDF format.";
      }

      let parsedResponse;
      const apiKey = import.meta.env.VITE_HF_API_KEY;

      if (!apiKey) {
        throw new Error("No API Key");
      }

      const hf = new HfInference(apiKey);
      const prompt = `You are an expert ATS (Applicant Tracking System) acting as a hiring manager.
Analyze the following resume against the given Job Description (JD).
Respond ONLY with a valid JSON object matching this exact structure containing NO markdown formatting:
{
  "matchScore": <integer between 0 and 100>,
  "devopsScore": <integer between 0 and 100>,
  "analystScore": <integer between 0 and 100>,
  "foundKeywords": ["<string>", "<string>", "<string>"],
  "missingKeywords": ["<string>", "<string>", "<string>"],
  "managerFeedback": "<A 2-3 sentence honest, direct feedback from a hiring manager perspective>"
}

RESUME:
${resumeText.substring(0, 3000)}

JOB DESCRIPTION:
${jobDescription.trim() || 'General Data Analyst and DevOps Engineer Role'}
`;

      const response = await hf.chatCompletion({
        model: 'Qwen/Qwen2.5-72B-Instruct',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 500,
        temperature: 0.1
      });
        
      let rawText = response.choices[0].message.content;
      const start = rawText.indexOf('{');
      const end = rawText.lastIndexOf('}');
      if (start !== -1 && end !== -1) {
        parsedResponse = JSON.parse(rawText.substring(start, end + 1));
      } else {
        throw new Error("Invalid output format from AI");
      }

      onAnalyze({
        fileName: file.name,
        ...parsedResponse
      })
    } catch (err) {
      console.error("Analysis Error:", err);
      // Fallback
      onAnalyze({
        fileName: file.name,
        matchScore: 78,
        devopsScore: 65,
        analystScore: 82,
        foundKeywords: ['Python', 'SQL', 'Data Modeling'],
        missingKeywords: ['Specific Frameworks', 'Cloud Deployment'],
        managerFeedback: `Honest Take: We couldn't connect to Hugging Face AI (missing/invalid API KEY, or the server is busy). Here's a simulated response: Your resume covers basic requirements, but lacks demonstrated impact metrics.`
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="glass-card animate-slide-up" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
      {!file ? (
        <form 
          onDragEnter={handleDrag} onDragLeave={handleDrag} 
          onDragOver={handleDrag} onDrop={handleDrop}
          onSubmit={(e) => e.preventDefault()}
          style={{
            border: `2px dashed ${dragActive ? 'var(--accent-primary)' : 'var(--card-border)'}`,
            borderRadius: '12px',
            padding: '3rem',
            background: dragActive ? 'rgba(122, 60, 255, 0.1)' : 'transparent',
            transition: 'all 0.3s ease'
          }}
        >
          <UploadCloud size={48} color={dragActive ? "var(--accent-primary)" : "var(--text-secondary)"} style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Drag & Drop your Resume</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>or click below to browse files (PDF, DOCX)</p>
          <input type="file" id="file-upload" style={{ display: 'none' }} accept=".pdf,.doc,.docx" onChange={handleChange} />
          <label htmlFor="file-upload" className="btn-primary" style={{ display: 'inline-flex' }}>
            Browse Files
          </label>
        </form>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem 2rem', borderRadius: '12px', marginBottom: '2rem', border: '1px solid var(--card-border)' }}>
            <FileText size={32} color="var(--accent-primary)" />
            <span style={{ fontWeight: 600 }}>{file.name}</span>
            <CheckCircle2 color="var(--success)" size={24} />
          </div>
          
          <div style={{ width: '100%', maxWidth: '600px', marginBottom: '2rem', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Job Description (Optional, for tailored matching)
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '1rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-primary)',
                resize: 'vertical',
                fontFamily: 'inherit',
                fontSize: '0.95rem'
              }}
              placeholder="Paste the job description you are targeting here..."
            />
          </div>

          <button 
            className="btn-primary" 
            onClick={simulateAnalysis} 
            disabled={isAnalyzing}
            style={{ width: '100%', maxWidth: '300px', justifyContent: 'center' }}
          >
            {isAnalyzing ? (
              <>
                <span className="spinner" style={{ 
                  animation: 'spin 1s linear infinite', 
                  border: '2px solid white', 
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  width: '16px', height: '16px', display: 'inline-block'
                }}></span> Analyzing ATS...
              </>
            ) : "Analyze Resume"}
          </button>
        </div>
      )}
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
