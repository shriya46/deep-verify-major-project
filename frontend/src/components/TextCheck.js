import React, { useState } from 'react';

function TextCheck() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      alert("Please paste some text or a news link first.");
      return;
    }
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/verify/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text }),
      });
      
      if (!response.ok) {
        // If it's a 500 error, try to get the JSON error message
        try {
          const errData = await response.json();
          setResult({ error: errData.error || "Server returned an error." });
        } catch(e) {
          setResult({ error: `Server error: ${response.status} ${response.statusText}` });
        }
        setLoading(false);
        return;
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult({ error: "Network Error: Is the Flask backend running on port 5000?" });
    }
    setLoading(false);
  };

  return (
    <div className="glass-card">
      <h2>Fake News Check</h2>
      <p>Analyze news articles, links, or text excerpts to determine their authenticity using NLP.</p>
      <div className="input-group">
        <textarea 
          rows="5" 
          placeholder="Paste the news article, text, or link here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
      </div>
      <button className="btn-primary" onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing Text..." : "Analyze Text"}
      </button>

      {result && (
        <div className={`result-box result-${result.prediction || result.classification}`}>
          {result.error ? (
            <p>{result.error}</p>
          ) : (
            <>
              <h3>{result.prediction || result.classification}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid #334155', paddingBottom: '1rem' }}>
                <p style={{ fontWeight: 600, color: '#f8fafc', margin: 0 }}>
                  Confidence: <span style={{ color: '#3b82f6' }}>{result.confidence}</span>
                </p>
                {result.risk_level && (
                  <p style={{ fontWeight: 600, color: '#f8fafc', margin: 0 }}>
                    Risk Level: <span style={{ 
                      color: result.risk_level.toUpperCase() === 'HIGH' ? '#ef4444' : result.risk_level.toUpperCase() === 'MEDIUM' ? '#f59e0b' : '#10b981'
                    }}>{result.risk_level}</span>
                  </p>
                )}
              </div>
              
              {result.summary && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Summary</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>{result.summary}</p>
                </div>
              )}
              
              {result.explanation && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Detailed Explanation</p>
                  <p style={{ lineHeight: '1.7' }}>{result.explanation}</p>
                </div>
              )}

              {result.verified_facts && result.verified_facts.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Verified Facts</p>
                  <ul style={{ paddingLeft: '1.5rem', margin: '0.5rem 0', color: '#10b981' }}>
                    {result.verified_facts.map((fact, i) => <li key={i}>{fact}</li>)}
                  </ul>
                </div>
              )}

              {result.contradicting_facts && result.contradicting_facts.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Contradicting Facts</p>
                  <ul style={{ paddingLeft: '1.5rem', margin: '0.5rem 0', color: '#ef4444' }}>
                    {result.contradicting_facts.map((fact, i) => <li key={i}>{fact}</li>)}
                  </ul>
                </div>
              )}
              
              {result.fact_check_sources && result.fact_check_sources.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Fact-Check Sources</p>
                  <ul style={{ paddingLeft: '1.5rem', margin: '0.5rem 0', color: '#3b82f6' }}>
                    {result.fact_check_sources.map((source, i) => <li key={i}>{source}</li>)}
                  </ul>
                </div>
              )}

              {result.related_news && result.related_news.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Related News</p>
                  <div style={{ display: 'grid', gap: '10px', marginTop: '10px' }}>
                    {result.related_news.map((news, i) => (
                      <div key={i} style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                        <strong>{news.title}</strong><br/>
                        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{news.source} • {news.date}</span>
                        {news.url && <div style={{ fontSize: '0.85rem' }}><a href={news.url} target="_blank" rel="noreferrer" style={{ color: '#3b82f6' }}>Read more</a></div>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.recommendation && (
                <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderLeft: '4px solid #3b82f6', borderRadius: '4px' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 0.5rem 0' }}>Recommendation</p>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '1.05rem' }}>{result.recommendation}</p>
                </div>
              )}
              
              {/* Backwards compatibility for old message format */}
              {result.message && !result.explanation && (
                <p>{result.message}</p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TextCheck;
