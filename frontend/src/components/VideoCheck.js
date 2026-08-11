import React, { useState } from 'react';

function VideoCheck() {
  const [file, setFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file && !videoUrl) {
      alert("Please select a video file or enter a video URL first.");
      return;
    }
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    if (file) {
      formData.append('media', file);
    }
    if (videoUrl) {
      formData.append('video_url', videoUrl);
    }

    try {
      const response = await fetch('http://localhost:5000/api/verify/deepfake/video', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult({ error: "Failed to connect to the backend server." });
    }
    setLoading(false);
  };

  return (
    <div className="glass-card">
      <h2>Deepfake Video Check</h2>
      <p>Upload a suspicious video or paste a link to extract frames and detect AI generation.</p>
      <div className="input-group">
        <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files[0])} />
        <br/><br/>
        <p style={{textAlign:"center", margin:"10px 0", color:"#94a3b8"}}>OR</p>
        <input 
          type="text" 
          placeholder="Paste a YouTube, Twitter, or MP4 link here..." 
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #334155", background: "#1e293b", color: "white" }}
        />
      </div>
      <button className="btn-primary" onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing Video..." : "Analyze Video"}
      </button>

      {result && (
        <div className={`result-box result-${result.classification}`}>
          {result.error ? (
            <p>{result.error}</p>
          ) : (
            <>
              <h3>[ RESULT: {result.classification} ]</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid #334155', paddingBottom: '1rem' }}>
                <p style={{ fontWeight: 600, color: '#f8fafc', margin: 0 }}>
                  Confidence: <span style={{ color: '#3b82f6' }}>{result.confidence}%</span>
                </p>
              </div>

              {result.explanation && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Forensic Explanation</p>
                  <p style={{ lineHeight: '1.7' }}>{result.explanation}</p>
                </div>
              )}

              {result.news_context && (
                <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderLeft: '4px solid #3b82f6', borderRadius: '4px' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 0.5rem 0' }}>Real News Context</p>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '1.05rem' }}>{result.news_context}</p>
                </div>
              )}

              {/* Fallback for old message structure if any */}
              {result.message && !result.explanation && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Log</p>
                  <p style={{ lineHeight: '1.7' }}>{result.message}</p>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default VideoCheck;
