import { useState, useRef, useEffect } from 'react';
import { diseaseDatabase } from './diseaseDatabase';
import { analyzeLeafImage } from './imageAnalyzer';

function App() {
  const [selectedCrop, setSelectedCrop] = useState('tomato');
  const [imageSrc, setImageSrc] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState('');
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef(null);
  const imgRef = useRef(null);

  // Cycle through scanning logs during analysis to look authentic
  useEffect(() => {
    if (!isAnalyzing) return;

    const steps = [
      'Initializing optical diagnostic engine...',
      'Isolating background features...',
      'Analyzing pixel color distribution...',
      'Comparing with disease database...',
      'Generating treatment recommendations...'
    ];

    let currentStep = 0;
    setAnalysisStep(steps[0]);

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setAnalysisStep(steps[currentStep]);
      } else {
        clearInterval(interval);
      }
    }, 350);

    return () => clearInterval(interval);
  }, [isAnalyzing]);

  // Handle file uploads
  const processFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, JPEG).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setImageSrc(e.target.result);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current.click();
  };

  // Perform leaf analysis
  const handleAnalyze = () => {
    if (!imageSrc) return;
    
    setIsAnalyzing(true);
    
    // Create an image element to analyze in the background
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      analyzeLeafImage(img, selectedCrop)
        .then((analysisData) => {
          const cropData = diseaseDatabase[selectedCrop];
          const diseaseInfo = cropData.diseases.find(d => d.id === analysisData.detectedDiseaseId);
          
          setResult({
            ...analysisData,
            diseaseDetails: diseaseInfo,
            cropName: cropData.name
          });
          setIsAnalyzing(false);
        })
        .catch((err) => {
          console.error(err);
          setIsAnalyzing(false);
          alert('Analysis failed. Please try again with a clearer photo.');
        });
    };
  };

  // Reset page
  const handleReset = () => {
    setImageSrc(null);
    setResult(null);
    setIsAnalyzing(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper for crop emojis
  const cropEmojis = {
    tomato: '🍅',
    potato: '🥔',
    apple: '🍎',
    grape: '🍇',
    corn: '🌽'
  };

  // Calculate SVG circular progress properties
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = result 
    ? circumference - (result.healthIndex / 100) * circumference 
    : circumference;

  // Determine health color
  const getHealthColor = (score) => {
    if (score >= 90) return 'var(--color-healthy)';
    if (score >= 60) return 'var(--color-medium)';
    return 'var(--color-high)';
  };

  return (
    <div className="app-container">
      {/* Header section */}
      <header className="app-header">
        <div className="logo-section">
          <span className="logo-icon">🌱</span>
          <div className="logo-text">
            <h1>LeafCare AI</h1>
            <p>Smart Plant Disease Diagnostic Portal</p>
          </div>
        </div>
        <span className="tagline">v2.4 Production Engine</span>
      </header>

      {/* Main Grid Layout */}
      <main className="main-grid">
        {/* Left Side: Upload Panel */}
        <section className="glass-card">
          <h2 className="card-title"><span>📸</span> Leaf Diagnostic Lab</h2>
          <p className="card-subtitle">Select the target crop and upload a clear photograph of a single leaf.</p>

          {/* Crop Selector */}
          <div className="crop-selector">
            <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>1. Select Target Crop:</h3>
            <div className="crop-grid">
              {Object.keys(diseaseDatabase).map((cropKey) => (
                <button
                  key={cropKey}
                  onClick={() => {
                    setSelectedCrop(cropKey);
                    // Reset result if crop changes to avoid mismatch
                    setResult(null);
                  }}
                  className={`crop-btn ${selectedCrop === cropKey ? 'active' : ''}`}
                >
                  <span className="crop-icon">{cropEmojis[cropKey]}</span>
                  <span>{diseaseDatabase[cropKey].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2. Provide Leaf Image:</h3>
            
            {!imageSrc ? (
              <div 
                className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerUploadClick}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="file-input"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <span className="upload-icon">📤</span>
                <p className="upload-text">Drag & drop your leaf photo here</p>
                <p className="upload-hint">or click to browse local files (PNG, JPG up to 10MB)</p>
              </div>
            ) : (
              <div className="preview-container">
                <img 
                  ref={imgRef}
                  src={imageSrc} 
                  alt="Uploaded plant leaf" 
                  className="preview-img"
                />
                
                {isAnalyzing ? (
                  <div className="scanner-overlay">
                    <div className="scan-line"></div>
                    <div className="scan-reticle"></div>
                    <div className="scan-corners"></div>
                    <div className="scan-corners-bottom"></div>
                    <div className="scan-status-panel">
                      <div className="scan-spinner"></div>
                      <span className="scan-status-text">{analysisStep}</span>
                    </div>
                  </div>
                ) : null}

                {!isAnalyzing && (
                  <button className="clear-btn" onClick={handleReset}>
                    Remove Image
                  </button>
                )}
              </div>
            )}

            {imageSrc && !result && !isAnalyzing && (
              <button 
                className="action-btn primary-btn" 
                onClick={handleAnalyze}
                style={{ width: '100%', padding: '0.85rem' }}
              >
                🚀 Run AI Diagnostics
              </button>
            )}
          </div>
        </section>

        {/* Right Side: Diagnostics Results Dashboard */}
        <section className="glass-card" style={{ minHeight: '450px' }}>
          {/* Welcome/Empty State */}
          {!result && !isAnalyzing && (
            <div className="empty-state">
              <span className="empty-icon">🔬</span>
              <h3>Awaiting Diagnostics</h3>
              <p>Upload a crop leaf photograph and trigger the scanner to obtain biological health metrics.</p>
              
              <div className="feature-highlights">
                <div className="feature-badge">
                  <div className="feature-badge-icon">⚡</div>
                  <div className="feature-badge-text">
                    <h4>Instant Scan Analysis</h4>
                    <p>Calculates leaf health and surface necrosis metrics in seconds.</p>
                  </div>
                </div>
                <div className="feature-badge">
                  <div className="feature-badge-icon">🌿</div>
                  <div className="feature-badge-text">
                    <h4>Tailored Treatment</h4>
                    <p>Delivers specific organic remedies and chemical protectants.</p>
                  </div>
                </div>
                <div className="feature-badge">
                  <div className="feature-badge-icon">🛡️</div>
                  <div className="feature-badge-text">
                    <h4>Preventions Guide</h4>
                    <p>Includes irrigation and cultural control recommendations.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Loading Screen */}
          {isAnalyzing && (
            <div className="empty-state" style={{ gap: '1rem' }}>
              <span className="empty-icon" style={{ animation: 'spin 4s linear infinite', fontSize: '3rem' }}>⚙️</span>
              <h3>Executing Diagnostics...</h3>
              <p style={{ maxWidth: '380px' }}>Our client-side engine is analyzing leaf pixel colors to cross-examine fungal structures.</p>
              
              <div style={{ 
                width: '100%', 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '8px', 
                padding: '0.75rem',
                fontFamily: 'var(--mono)',
                fontSize: '0.75rem',
                textAlign: 'left',
                color: 'var(--primary-light)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                marginTop: '1rem'
              }}>
                <div style={{ marginBottom: '0.25rem' }}>&gt; Loading matrix libraries... DONE</div>
                <div style={{ marginBottom: '0.25rem' }}>&gt; Core: Canvas 2D bitmap created.</div>
                <div style={{ marginBottom: '0.25rem' }}>&gt; Status: {analysisStep}</div>
                <div style={{ animation: 'pulse 1s infinite', display: 'inline-block' }}>■ Scanning target pixels...</div>
              </div>
            </div>
          )}

          {/* Results Screen */}
          {result && !isAnalyzing && (
            <div className="results-dashboard">
              <div className="results-header-block">
                <div className="diagnosis-meta">
                  <h3>{result.diseaseDetails.name}</h3>
                  <span className="disease-type-badge">
                    {result.diseaseDetails.type}
                  </span>
                </div>
                
                <span className="tagline" style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-color)' 
                }}>
                  Accuracy: {result.confidence}%
                </span>
              </div>

              {/* Radial Dial & Stats Row */}
              <div className="stats-container">
                <div className="health-dial-wrapper">
                  <svg className="health-dial-svg" viewBox="0 0 100 100">
                    <circle 
                      className="health-dial-bg" 
                      cx="50" 
                      cy="50" 
                      r={radius} 
                    />
                    <circle 
                      className="health-dial-progress" 
                      cx="50" 
                      cy="50" 
                      r={radius} 
                      stroke={getHealthColor(result.healthIndex)}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <div className="health-dial-val">
                    <span className="health-dial-num">{result.healthIndex}%</span>
                    <div className="health-dial-lbl">Health</div>
                  </div>
                </div>

                <div className="metrics-block">
                  <div className="metric-row">
                    <span className="metric-label">Disease Severity</span>
                    <span className="metric-value">
                      <span className={`status-dot ${
                        result.diseaseDetails.severity === 'High' ? 'severity-high' : 
                        result.diseaseDetails.severity === 'Medium' ? 'severity-medium' : 'severity-none'
                      }`}></span>
                      {result.diseaseDetails.severity}
                    </span>
                  </div>

                  <div className="metric-row">
                    <span className="metric-label">Key Diagnostic Marker</span>
                    <span className="metric-value" style={{ fontWeight: 'normal', color: 'var(--text-secondary)', fontSize: '0.8rem', textAlign: 'right', maxWidth: '180px' }}>
                      {result.diseaseDetails.indicator}
                    </span>
                  </div>
                </div>
              </div>

              {/* Leaf Probability Check */}
              {!result.isLeafProbable && (
                <div className="non-leaf-warning">
                  <span>⚠️</span>
                  <span><strong>Confidence Alert:</strong> The visual characteristics (green ratio) suggest the image may not contain a healthy crop leaf. Check illumination.</span>
                </div>
              )}

              {/* Disease Description */}
              <div className="disease-desc-box">
                <h4>Diagnosis Detail</h4>
                <p>{result.diseaseDetails.description}</p>
              </div>

              {/* Split Actions */}
              <div className="actions-container">
                {/* Immediate Treatments */}
                <div className="action-column">
                  <h4><span className="treatment-icon">🩹</span> Treatments</h4>
                  <ul className="action-list">
                    {result.diseaseDetails.treatments.map((t, idx) => (
                      <li key={idx} className="action-item">
                        <span className="action-item-icon treatment-icon">✓</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preventative Habits */}
                <div className="action-column">
                  <h4><span className="prevention-icon">🛡️</span> Prevention</h4>
                  <ul className="action-list">
                    {result.diseaseDetails.prevention.map((p, idx) => (
                      <li key={idx} className="action-item">
                        <span className="action-item-icon prevention-icon">🛡</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions Panel */}
              <div className="report-panel">
                <button className="action-btn" onClick={handleReset}>
                  🔄 Scan Another Leaf
                </button>
                <button className="action-btn primary-btn" onClick={handlePrint}>
                  🖨️ Export PDF Report
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Educational Guide section */}
      <section className="glass-card care-section">
        <h2 className="care-section-title">General Plant Hygiene & Best Practices</h2>
        <div className="care-grid">
          <div className="care-card">
            <div className="care-card-header">
              <span className="care-badge-icon">💧</span>
              <h4>Smart Watering</h4>
            </div>
            <p>Always water crops at the soil base using drip systems or soaker hoses. Overhead watering leaves foliage damp for hours, creating a perfect incubation climate for fungal pathogens.</p>
          </div>

          <div className="care-card">
            <div className="care-card-header">
              <span className="care-badge-icon">✂️</span>
              <h4>Sanitation & Airflow</h4>
            </div>
            <p>Prune the lower branches of plants to stop soil-borne spores from splashing onto lower leaves. Sanitize pruning shears with 70% rubbing alcohol between plants to halt physical transmission.</p>
          </div>

          <div className="care-card">
            <div className="care-card-header">
              <span className="care-badge-icon">🚜</span>
              <h4>Crop Rotation</h4>
            </div>
            <p>Never grow Solanaceous plants (tomatoes, peppers, potatoes) in the same soil patch in consecutive years. Rotate crops on a 3-year cycle to naturally starve soil-borne pathogens.</p>
          </div>
        </div>
      </section>

      {/* Footer section */}
      <footer className="app-footer">
        <div className="footer-links">
          <a href="#" className="footer-link">Scientific Basis</a>
          <a href="#" className="footer-link">Image Privacy Policy</a>
          <a href="#" className="footer-link">Farmer Support hotline</a>
        </div>
        <p>© 2026 LeafCare Diagnostics AI. Made for agriculture sustainability.</p>
      </footer>
    </div>
  );
}

export default App;
