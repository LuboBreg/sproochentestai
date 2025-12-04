import React, { useState, useEffect } from 'react';
import { getPictures } from '../services/api';

const Pictures = () => {
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPictures = async () => {
      try {
        const data = await getPictures();
        setPictures(data);
      } catch (error) {
        console.error('Error fetching pictures:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPictures();
  }, []);

  const showPictureDescription = (picture) => {
    const message = `${picture.title}\n\n📖 LUXEMBOURGISH DESCRIPTION:\n\n${picture.description}\n\n💡 Remember to:\n- Start with "Am Bild gesinn ech..."\n- Mention inside/outside: "D'Foto gouf banne/bausse geholl"\n- Describe foreground and background\n- Comment on weather and season`;
    alert(message);
  };

  if (loading) {
    return <div>Loading pictures...</div>;
  }

  return (
    <div>
      <div className="info-box">
        <h3>📸 Picture Description Practice</h3>
        <p>Click on any picture to see the complete model description in Luxembourgish.</p>
      </div>

      <div className="cards-grid">
        {pictures.map((pic, index) => (
          <div key={index} className="card" onClick={() => showPictureDescription(pic)}>
            <div className="card-header">
              <div className="card-icon">📸</div>
              <div>
                <div className="card-title">{index + 1}. {pic.title}</div>
                <div className="card-subtitle">{pic.subtitle}</div>
              </div>
            </div>
            <p>Click to see full Luxembourgish description</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pictures;
