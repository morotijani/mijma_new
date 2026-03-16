import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import AuthScreen from './components/AuthScreen'
import IdentitySetupScreen from './components/IdentitySetupScreen'
import AvatarSetupScreen from './components/AvatarSetupScreen'
import VillageSquare from './components/VillageSquare'
import ComposerScreen from './components/ComposerScreen'
import SettingsScreen from './components/SettingsScreen'
import FireplaceScreen from './components/FireplaceScreen'
import BaobabTreeScreen from './components/BaobabTreeScreen'

function App() {
  const [currentView, setCurrentView] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success') return 'feed';
    
    // Auto-login persistence for MVP
    const userId = localStorage.getItem('mijma_userId');
    return userId ? 'feed' : 'welcome';
  });

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="container pattern-bg">
      {currentView === 'welcome' && <WelcomeScreen onContinue={handleNavigate} />}
      {currentView === 'signup' && <AuthScreen onContinue={handleNavigate} mode="signup" />}
      {currentView === 'login' && <AuthScreen onContinue={handleNavigate} mode="login" />}
      {currentView === 'cultural_setup' && <IdentitySetupScreen onContinue={handleNavigate} />}
      {currentView === 'avatar_setup' && <AvatarSetupScreen onContinue={handleNavigate} />}
      {currentView === 'feed' && <VillageSquare onNavigate={handleNavigate} />}
      {currentView === 'fireplace' && <FireplaceScreen onNavigate={handleNavigate} />}
      {currentView === 'baobab' && <BaobabTreeScreen onNavigate={handleNavigate} />}
      {currentView === 'composer' && <ComposerScreen onNavigate={handleNavigate} />}
      {currentView === 'settings' && <SettingsScreen onNavigate={handleNavigate} />}
    </div>
  )
}

export default App

