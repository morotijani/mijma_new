import { useState, useEffect, useRef } from 'react';
import './FireplaceScreen.css';

const MOCK_PROMPTS = [
  "What is the story behind your name?",
  "Tell us about your childhood home.",
  "What did the air smell like in your village during harvest?",
  "Who was the bravest person in your family?",
  "What proverb did your grandparents always repeat?",
];

export default function FireplaceScreen({ onNavigate }) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [stamps, setStamps] = useState([]);
  const [hasFinished, setHasFinished] = useState(false);
  const [sovereignty, setSovereignty] = useState('heritage'); // public, clan, heritage
  
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRecording) {
      // Small haptic vibration if supported when recording starts
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(50);
      }
      
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRecording]);

  const toggleRecording = () => {
    if (isRecording) {
       // Stop recording
       setIsRecording(false);
       setHasFinished(true); // Move to wrap-up scroll phase
    } else {
       // Start recording
       setIsRecording(true);
    }
  };

  const addStamp = (type) => {
    if (!isRecording) return;
    setStamps([...stamps, { type, timestamp: duration }]);
    
    // Quick haptic feedback for stamp
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(20);
    }
  };

  const nextPrompt = () => {
    setCurrentPromptIndex((prev) => (prev + 1) % MOCK_PROMPTS.length);
  };

  const prevPrompt = () => {
    setCurrentPromptIndex((prev) => (prev - 1 + MOCK_PROMPTS.length) % MOCK_PROMPTS.length);
  };

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleSealArchive = () => {
     alert("Archive sealed successfully. The village ancestors smile upon you.");
     onNavigate('feed');
  };

  return (
    <div className="fireplace-container">
      <header className="fireplace-header">
        <button className="icon-btn back-btn" onClick={() => onNavigate('feed')}>←</button>
        <h1 className="brand-name fireplace-title">The Fireplace</h1>
        <div style={{width: 36}}></div> {/* Spacer for centering */}
      </header>

      {!hasFinished ? (
         <main className="griot-arena">
            {/* Environment Calibration Warning */}
            {!isRecording && duration === 0 && (
               <div className="calibration-msg fade-in">
                  Ensure the Elder is comfortable. The village is listening.
               </div>
            )}

            {/* Prompt Carousel */}
            <div className="prompt-carousel">
               <button className="carousel-nav" onClick={prevPrompt}>‹</button>
               <div className="prompt-card">
                  <p>{MOCK_PROMPTS[currentPromptIndex]}</p>
               </div>
               <button className="carousel-nav" onClick={nextPrompt}>›</button>
            </div>

            {/* Central Recording Orb */}
            <div className="orb-container">
               <button 
                  className={`golden-orb ${isRecording ? 'recording' : ''}`}
                  onClick={toggleRecording}
               >
                  {isRecording ? (
                    <div className="waveform-container">
                       <div className="kente-line kente-1"></div>
                       <div className="kente-line kente-2"></div>
                       <div className="kente-line kente-3"></div>
                       <div className="kente-line kente-4"></div>
                       <div className="kente-line kente-5"></div>
                    </div>
                  ) : (
                    <div className="orb-center-dot"></div>
                  )}
               </button>
               <div className="recording-timer">
                  {isRecording || duration > 0 ? formatTime(duration) : 'Tap to start Oral History'}
               </div>
            </div>

            {/* Heritage Stamps */}
            <div className={`heritage-stamps ${!isRecording ? 'stamps-disabled' : ''}`}>
               <button className="stamp-btn" onClick={() => addStamp('family')}>
                  <span className="stamp-icon">🌳</span>
                  <span className="stamp-label">Family Tree</span>
               </button>
               <button className="stamp-btn" onClick={() => addStamp('wisdom')}>
                  <span className="stamp-icon">🦉</span>
                  <span className="stamp-label">Wisdom</span>
               </button>
               <button className="stamp-btn" onClick={() => addStamp('history')}>
                  <span className="stamp-icon">📜</span>
                  <span className="stamp-label">History</span>
               </button>
            </div>
         </main>
      ) : (
         /* The Wrap-Up: Digital Scroll */
         <main className="digital-scroll-arena fade-in">
            <div className="digital-scroll">
               <h2 className="scroll-title">Seal the Archive</h2>
               <p className="scroll-subtitle">Duration: {formatTime(duration)} • Stamps: {stamps.length}</p>
               
               <div className="photo-attachment">
                  <div className="photo-placeholder">
                     <span className="photo-icon">📷</span>
                     <span>Attach Elder's Portrait</span>
                  </div>
               </div>

               <div className="sovereignty-section">
                  <h3>Sovereignty Toggle</h3>
                  <p className="sovereignty-desc">Who may sit at this fireplace and listen?</p>
                  
                  <div className="sovereignty-options">
                     <button 
                        className={`sov-btn ${sovereignty === 'global' ? 'active' : ''}`}
                        onClick={() => setSovereignty('global')}
                     >
                        🌍 Global Village
                     </button>
                     <button 
                        className={`sov-btn ${sovereignty === 'heritage' ? 'active' : ''}`}
                        onClick={() => setSovereignty('heritage')}
                     >
                        🏺 Heritage Only
                     </button>
                     <button 
                        className={`sov-btn ${sovereignty === 'clan' ? 'active' : ''}`}
                        onClick={() => setSovereignty('clan')}
                     >
                        🛡️ Clan Only
                     </button>
                  </div>
               </div>

               <div className="audio-tools">
                   <label className="toggle-switch-container">
                     <input type="checkbox" defaultChecked />
                     <span className="toggle-slider"></span>
                     <span className="toggle-label">Enable AI Noise Clean (Wind/Traffic)</span>
                   </label>
               </div>

               <button className="seal-btn" onClick={handleSealArchive}>
                  Seal the Archive
               </button>
            </div>
         </main>
      )}
    </div>
  );
}
