// App.js
import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import MainScreen from './MainScreen';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return isLoggedIn ? (
    <MainScreen />
  ) : (
    <LoginScreen onLogin={() => setIsLoggedIn(true)} />
  );
};

export default App;
