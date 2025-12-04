import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Overview from './components/Overview';
import Pictures from './components/Pictures';
import Conversation from './components/Conversation';
import Phrases from './components/Phrases';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview onNavigate={setActiveTab} />;
      case 'pictures':
        return <Pictures />;
      case 'conversation':
        return <Conversation />;
      case 'phrases':
        return <Phrases />;
      default:
        return <Overview onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="app">
      <div className="container">
        <Header />

        <div className="nav-tabs">
          <button
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📋 Overview
          </button>
          <button
            className={`nav-tab ${activeTab === 'pictures' ? 'active' : ''}`}
            onClick={() => setActiveTab('pictures')}
          >
            📸 Pictures
          </button>
          <button
            className={`nav-tab ${activeTab === 'conversation' ? 'active' : ''}`}
            onClick={() => setActiveTab('conversation')}
          >
            💬 Conversation
          </button>
          <button
            className={`nav-tab ${activeTab === 'phrases' ? 'active' : ''}`}
            onClick={() => setActiveTab('phrases')}
          >
            📝 Phrases
          </button>
        </div>

        <div className="content">
          <div className={`tab-content ${activeTab ? 'active' : ''}`}>
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
