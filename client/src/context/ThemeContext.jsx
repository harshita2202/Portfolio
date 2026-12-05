import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Light Warm Cream & Forest Green editorial default; user can toggle to Charcoal Dark anytime
  const [dark, setDark] = useState(false);
  const toggleTheme = () => setDark((prev) => !prev);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.body.style.background = dark ? '#111513' : '#f7f5f0';
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      <div className={`app-shell ${dark ? 'dark' : 'light'}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
