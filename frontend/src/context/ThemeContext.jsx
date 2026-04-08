import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('theme');
        return saved ? saved === 'dark' : true; // Default to dark
    });

    useEffect(() => {
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        // Also set on document for global CSS access
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    // Theme colors
    const theme = {
        dark: {
            bg: '#0a0a0f',
            bgSecondary: 'rgba(15, 23, 42, 0.3)',
            cardBg: 'rgba(30, 41, 59, 0.6)',
            cardBgSolid: '#1e293b',
            cardBorder: 'rgba(255, 255, 255, 0.05)',
            inputBg: 'rgba(255, 255, 255, 0.05)',
            inputBorder: 'rgba(255, 255, 255, 0.1)',
            text: '#ffffff',
            textSecondary: '#94a3b8',
            textMuted: '#64748b',
            navBg: 'rgba(10, 10, 15, 0.95)',
            glow1: 'rgba(99, 102, 241, 0.15)',
            glow2: 'rgba(139, 92, 246, 0.12)',
            glow3: 'rgba(236, 72, 153, 0.1)'
        },
        light: {
            bg: '#f8fafc',
            bgSecondary: 'rgba(241, 245, 249, 0.8)',
            cardBg: 'rgba(255, 255, 255, 0.9)',
            cardBgSolid: '#ffffff',
            cardBorder: 'rgba(0, 0, 0, 0.08)',
            inputBg: 'rgba(0, 0, 0, 0.03)',
            inputBorder: 'rgba(0, 0, 0, 0.1)',
            text: '#0f172a',
            textSecondary: '#475569',
            textMuted: '#64748b',
            navBg: 'rgba(248, 250, 252, 0.95)',
            glow1: 'rgba(99, 102, 241, 0.08)',
            glow2: 'rgba(139, 92, 246, 0.06)',
            glow3: 'rgba(236, 72, 153, 0.05)'
        }
    };

    const colors = isDarkMode ? theme.dark : theme.light;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors, theme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
