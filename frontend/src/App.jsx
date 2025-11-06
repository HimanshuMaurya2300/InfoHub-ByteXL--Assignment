import React, { useState } from 'react';
import NavTabs from './components/NavTabs';
import Weather from './components/Weather';
import Converter from './components/Converter';
import Quotes from './components/Quotes';
import './App.css';

export default function App() {
  const tabs = ['Weather', 'Converter', 'Quotes'];
  const [active, setActive] = useState('Weather');

  return (
    <div className="app">
      <div className="header">
        <h1>InfoHub — ByteXL</h1>
      </div>

      <NavTabs tabs={tabs} active={active} onChange={setActive} />

      <div className="card">
        {active === 'Weather' && <Weather />}
        {active === 'Converter' && <Converter />}
        {active === 'Quotes' && <Quotes />}
      </div>

      <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
        <small>&copy; InfoHub — ByteXL</small>
      </div>
    </div>
  );
}
