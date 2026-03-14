import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import AuthScreen from './components/AuthScreen'
import IdentitySetupScreen from './components/IdentitySetupScreen'
import AvatarSetupScreen from './components/AvatarSetupScreen'
import VillageSquare from './components/VillageSquare'
import ComposerScreen from './components/ComposerScreen'
import SettingsScreen from './components/SettingsScreen'

function App() {
  const [currentView, setCurrentView] = useState('welcome');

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
      {currentView === 'composer' && <ComposerScreen onNavigate={handleNavigate} />}
      {currentView === 'settings' && <SettingsScreen onNavigate={handleNavigate} />}
    </div>
  )
}

export default App

