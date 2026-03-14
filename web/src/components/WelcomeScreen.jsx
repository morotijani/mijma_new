import { useState, useEffect } from 'react';
import './WelcomeScreen.css'; // We'll create this next

const GREETINGS = [
  { text: 'Habari', language: 'Swahili' },
  { text: 'Sawubona', language: 'Zulu' },
  { text: 'Akwaaba', language: 'Akan' },
  { text: 'Bawo ni', language: 'Yoruba' },
  { text: 'E ku abo', language: 'Yoruba' },
  { text: 'Uuhara', language: 'Hausa' },
  { text: 'Bonjour', language: 'French' },
  { text: 'Hello', language: 'English' }
];

export default function WelcomeScreen({ onContinue }) {
  const [currentGreetingIndex, setCurrentGreetingIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade out
      
      setTimeout(() => {
        setCurrentGreetingIndex((prevIndex) => (prevIndex + 1) % GREETINGS.length);
        setFade(true); // start fade in
      }, 500); // Wait for half a second for the text to fade out before changing

    }, 3000); // Change greeting every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="logo-area">
          <div className="logo-placeholder">M</div>
          <h1 className="brand-name">Mijma</h1>
          <p className="brand-tagline">The Digital Village</p>
        </div>

        <div className="greeting-area">
           <h2 className={`dynamic-greeting ${fade ? 'fade-in' : 'fade-out'}`}>
              {GREETINGS[currentGreetingIndex].text}
           </h2>
           <p className={`greeting-lang ${fade ? 'fade-in' : 'fade-out'}`}>
              ({GREETINGS[currentGreetingIndex].language})
           </p>
        </div>
      </div>

      <div className="action-area">
        <button onClick={() => onContinue('signup')} className="btn-primary full-width">
          Join the Village
        </button>
        <button onClick={() => onContinue('login')} className="btn-ghost full-width">
          Log In
        </button>
      </div>
    </div>
  );
}
