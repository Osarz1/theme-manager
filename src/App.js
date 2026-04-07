import { createContext, useContext, useState, useMemo } from "react";

const ThemeReadContext = createContext();
const ThemeDispatchContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const dispatch = useMemo(() => ({
    toggleTheme: () => setTheme(prev => prev === "light" ? "dark" : "light")
  }), []);

  return (
    <ThemeReadContext.Provider value={theme}>
      <ThemeDispatchContext.Provider value={dispatch}>
        {children}
      </ThemeDispatchContext.Provider>
    </ThemeReadContext.Provider>
  );
}

function ThemedBox() {
  const theme = useContext(ThemeReadContext);
  const { toggleTheme } = useContext(ThemeDispatchContext);

  const styles = {
    background: theme === "light" ? "#ffffff" : "#222222",
    color: theme === "light" ? "#000000" : "#ffffff",
    padding: 40,
    textAlign: "center",
    minHeight: "100vh",
  };

  return (
    <div style={styles}>
      <h2>Current Theme: {theme}</h2>
      <p>Hello, Osasere</p>
      <button onClick={toggleTheme} style={{ padding: "10px 24px", fontSize: 14, cursor: "pointer" }}>
        Toggle Theme
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedBox />
    </ThemeProvider>
  );
}