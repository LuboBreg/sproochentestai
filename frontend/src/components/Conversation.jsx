import React, { useState, useEffect } from 'react';
import { getConversations } from '../services/api';
import ConversationModal from './ConversationModal';

const Conversation = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const data = await getConversations();
        setConversations(data);
      } catch (error) {
        console.error('Error fetching conversations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const conversationIcons = {
    beruff: '💼',
    famill: '👨‍👩‍👧‍👦',
    transport: '🚌',
    vakanz: '✈️',
    iessen: '🍽️',
    sport: '⚽'
  };

  if (loading) {
    return <div>Loading conversations...</div>;
  }

  return (
    <div>
      <div className="info-box">
        <h3>💬 Conversation Practice with Voice Recording</h3>
        <p>Click on any topic to practice. You can record yourself answering the questions!</p>
      </div>

      <div className="cards-grid">
        {conversations.map((conv) => (
          <div key={conv.id} className="card" onClick={() => setSelectedTopic(conv)}>
            <div className="card-header">
              <div className="card-icon">{conversationIcons[conv.id]}</div>
              <div>
                <div className="card-title">{conv.title}</div>
              </div>
            </div>
            <p>Practice talking about {conv.id}</p>
          </div>
        ))}
      </div>

      {selectedTopic && (
        <ConversationModal
          topic={selectedTopic}
          onClose={() => setSelectedTopic(null)}
        />
      )}
    </div>
  );
};

export default Conversation;
