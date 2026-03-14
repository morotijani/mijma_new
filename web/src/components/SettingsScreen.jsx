import { useState } from 'react';
import './SettingsScreen.css';

export default function SettingsScreen({ onNavigate }) {
  const [dataLight, setDataLight] = useState(false);
  const [offlineSync, setOfflineSync] = useState(true);
  const [autoTranslate, setAutoTranslate] = useState(true);

  return (
    <div className="settings-container">
      <header className="settings-header">
        <button className="back-button" onClick={() => onNavigate('feed')}>← Back</button>
        <h2 className="header-title">Village Settings</h2>
        <div style={{ width: '60px' }}></div> {/* spacer */}
      </header>

      <div className="settings-content">
        <div className="settings-group">
           <h3 className="group-title">The Infrastructure</h3>
           
           <div className="setting-item">
              <div className="setting-info">
                 <span className="setting-name">Data-Light Mode</span>
                 <span className="setting-desc">Compress images and disable auto-playing videos to save bandwidth.</span>
              </div>
              <label className="toggle-switch">
                 <input 
                   type="checkbox" 
                   checked={dataLight} 
                   onChange={(e) => setDataLight(e.target.checked)} 
                 />
                 <span className="toggle-slider"></span>
              </label>
           </div>

           <div className="setting-item">
              <div className="setting-info">
                 <span className="setting-name">Offline Queuing</span>
                 <span className="setting-desc">Save posts and likes while offline to sync automatically later.</span>
              </div>
              <label className="toggle-switch">
                 <input 
                   type="checkbox" 
                   checked={offlineSync} 
                   onChange={(e) => setOfflineSync(e.target.checked)} 
                 />
                 <span className="toggle-slider"></span>
              </label>
           </div>
        </div>

        <div className="settings-group">
           <h3 className="group-title">Identity & Culture</h3>
           
           <div className="setting-item" onClick={() => onNavigate('cultural_setup')}>
              <div className="setting-info">
                 <span className="setting-name">Edit Heritage Tags</span>
                 <span className="setting-desc">Change the tags displayed on your profile.</span>
              </div>
              <span className="setting-arrow">→</span>
           </div>

           <div className="setting-item">
              <div className="setting-info">
                 <span className="setting-name">Auto-Translate Feed</span>
                 <span className="setting-desc">Automatically translate posts into your primary language.</span>
              </div>
              <label className="toggle-switch">
                 <input 
                   type="checkbox" 
                   checked={autoTranslate} 
                   onChange={(e) => setAutoTranslate(e.target.checked)} 
                 />
                 <span className="toggle-slider"></span>
              </label>
           </div>
        </div>

        <div className="settings-group">
           <h3 className="group-title">Account</h3>
           <button className="btn-ghost full-width sign-out" onClick={() => onNavigate('welcome')}>
             Leave Village (Sign Out)
           </button>
        </div>
      </div>
    </div>
  );
}
