import React from 'react';

const Overview = ({ onNavigate }) => {
  return (
    <div>
      <div className="info-box">
        <h3>🎯 Your Test Has Two Parts:</h3>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li><strong>Picture Description (2-3 minutes):</strong> Describe what you see in a photo using Luxembourgish</li>
          <li><strong>Conversation (5 minutes):</strong> Answer questions about daily life topics</li>
        </ul>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '30px' }}>
        <div className="card" onClick={() => onNavigate('pictures')}>
          <div className="card-header">
            <div className="card-icon">📸</div>
            <div>
              <div className="card-title">Picture Descriptions</div>
              <div className="card-subtitle">Practice with authentic examples</div>
            </div>
          </div>
          <div>Complete model descriptions in Luxembourgish from your study materials</div>
        </div>

        <div className="card" onClick={() => onNavigate('conversation')}>
          <div className="card-header">
            <div className="card-icon">💬</div>
            <div>
              <div className="card-title">Conversation Practice</div>
              <div className="card-subtitle">With voice recording</div>
            </div>
          </div>
          <div>Practice answering questions and record yourself speaking Luxembourgish</div>
        </div>
      </div>

      <div style={{ marginTop: '30px', background: '#e3f2fd', padding: '20px', borderRadius: '10px' }}>
        <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>💡 Test Tips:</h3>
        <ul style={{ marginLeft: '20px' }}>
          <li>Start picture descriptions with: <strong>"Am Bild gesinn ech..."</strong></li>
          <li>Always mention if the photo was taken inside or outside</li>
          <li>Describe foreground and background</li>
          <li>Comment on the weather and season</li>
          <li>For conversations, give complete answers with examples</li>
          <li>Use the voice recorder to practice pronunciation</li>
        </ul>
      </div>
    </div>
  );
};

export default Overview;
