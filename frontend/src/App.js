import React from 'react';
import TextCheck from './components/TextCheck';
import ImageCheck from './components/ImageCheck';
import VideoCheck from './components/VideoCheck';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Deep-Verify Portal</h1>
        <p className="subtitle">Combatting AI-Generated Misinformation in Indian Election</p>
      </header>
      <div className="dashboard-grid">
        <TextCheck />
        <ImageCheck />
        <VideoCheck />
      </div>
    </div>
  );
}

export default App;
