import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import AnimalSoundsScreen from './src/screens/AnimalSoundsScreen';
import MatchingGameScreen from './src/screens/MatchingGameScreen';
import CountingScreen from './src/screens/CountingScreen';
import ColoringScreen from './src/screens/ColoringScreen';

export default function App() {
  const [screen, setScreen] = useState('home');

  const goBack = () => setScreen('home');

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'home'     && <HomeScreen onNavigate={setScreen} />}
      {screen === 'sounds'   && <AnimalSoundsScreen onBack={goBack} />}
      {screen === 'matching' && <MatchingGameScreen onBack={goBack} />}
      {screen === 'counting' && <CountingScreen onBack={goBack} />}
      {screen === 'coloring' && <ColoringScreen onBack={goBack} />}
    </>
  );
}
