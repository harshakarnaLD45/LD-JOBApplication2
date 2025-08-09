import React, { useState } from 'react';
import OnboardingPage from './pages/form';
import ScreeningPage from './pages/screeningPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('form'); // 'form' or 'screening'

  const navigateToScreening = () => {
    setCurrentPage('screening');
  };

  const navigateToForm = () => {
    setCurrentPage('form');
  };

  return (
    <div className="App">
      {/* Navigation buttons for testing */}
      <div style={{ 
        position: 'fixed', 
        top: '10px', 
        right: '10px', 
        zIndex: 1000,
        display: 'flex',
        gap: '10px'
      }}>
        <button 
          onClick={navigateToForm}
          style={{
            padding: '8px 16px',
            backgroundColor: currentPage === 'form' ? '#667eea' : '#f0f0f0',
            color: currentPage === 'form' ? 'white' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Form
        </button>
        <button 
          onClick={navigateToScreening}
          style={{
            padding: '8px 16px',
            backgroundColor: currentPage === 'screening' ? '#667eea' : '#f0f0f0',
            color: currentPage === 'screening' ? 'white' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Screening
        </button>
      </div>

      {/* Render current page */}
      {currentPage === 'form' && <OnboardingPage />}
      {currentPage === 'screening' && <ScreeningPage />}
    </div>
  );
}

export default App;
