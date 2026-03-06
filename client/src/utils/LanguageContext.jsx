import { createContext, useContext, useState, useEffect } from 'react';
import translations from './translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(() => localStorage.getItem('aura_lang') || 'en');

    const setLang = (newLang) => {
        setLangState(newLang);
        localStorage.setItem('aura_lang', newLang);
    };

    // Apply RTL direction for Urdu
    useEffect(() => {
        document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }, [lang]);

    // Translation helper
    const t = (key) => translations[lang]?.[key] ?? translations['en']?.[key] ?? key;

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang() {
    return useContext(LanguageContext);
}
