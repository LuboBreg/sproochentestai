import React, { useState, useEffect } from 'react';
import { getPhrases } from '../services/api';

const Phrases = () => {
  const [phrases, setPhrases] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPhrases = async () => {
      try {
        const data = await getPhrases();
        setPhrases(data);
      } catch (error) {
        console.error('Error fetching phrases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPhrases();
  }, []);

  if (loading) {
    return <div>Loading phrases...</div>;
  }

  return (
    <div>
      <div className="info-box">
        <h3>📝 Essential Phrases for Your Test</h3>
        <p>Key phrases and sentence starters for both picture descriptions and conversations.</p>
      </div>

      {Object.values(phrases).map((section, index) => (
        <div key={index} className="phrase-section">
          <h4>{section.category}</h4>
          <ul>
            {section.phrases.map((phrase, idx) => (
              <li key={idx}>
                <strong>{phrase.luxembourgish}</strong> - {phrase.english}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Phrases;
