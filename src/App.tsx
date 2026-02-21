import React from 'react';
import { ThemeProvider, useTheme, Button } from './index';
import './styles/global.css';

const Demo = () => {
  const { toggleDarkMode, isDarkMode } = useTheme();
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dark Mode UI Demo</h1>
      <p>Current theme: {isDarkMode ? 'Dark' : 'Light'}</p>
      <Button onClick={toggleDarkMode}>Toggle Theme</Button>
      <Button variant="primary" style={{ marginLeft: '1rem' }}>Primary Action</Button>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Demo />
    </ThemeProvider>
  );
}

export default App;