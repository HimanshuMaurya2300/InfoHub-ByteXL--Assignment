import React from 'react';

export default function NavTabs({ tabs, active, onChange }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="tabs">
                {tabs.map(t => (
                    <div
                        key={t}
                        className={`tab ${t === active ? 'active' : ''}`}
                        onClick={() => onChange(t)}
                    >
                        {t}
                    </div>
                ))}
            </div>
        </div>
    );
}
