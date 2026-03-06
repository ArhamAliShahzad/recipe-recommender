import { useState, useRef, useEffect } from 'react';
import { useLang } from '../utils/LanguageContext';

// Large common ingredient pool for suggestions
const INGREDIENT_POOL = [
    'chicken', 'beef', 'lamb', 'shrimp', 'salmon', 'tuna', 'egg', 'bacon', 'turkey', 'sausage',
    'rice', 'pasta', 'flour', 'bread', 'noodles', 'quinoa', 'oats', 'tortilla', 'flatbread',
    'tomato', 'onion', 'garlic', 'ginger', 'potato', 'carrot', 'broccoli', 'spinach', 'kale',
    'mushrooms', 'bell pepper', 'zucchini', 'eggplant', 'corn', 'peas', 'avocado', 'cucumber',
    'lemon', 'lime', 'orange', 'apple', 'banana', 'mango',
    'milk', 'butter', 'heavy cream', 'yogurt', 'cheese', 'parmesan', 'cream cheese', 'mozzarella',
    'olive oil', 'soy sauce', 'vinegar', 'honey', 'sugar', 'salt', 'pepper',
    'cumin', 'turmeric', 'paprika', 'coriander', 'cinnamon', 'chili powder', 'oregano',
    'rosemary', 'thyme', 'basil', 'parsley', 'cilantro', 'mint', 'bay leaf',
    'chickpeas', 'lentils', 'black beans', 'kidney beans',
    'tahini', 'peanut butter', 'coconut milk', 'tomato paste', 'capers', 'olives',
    'green chili', 'red onion', 'spring onion', 'celery', 'leek',
    'almonds', 'cashews', 'walnuts', 'pine nuts', 'sesame seeds',
    'baking powder', 'baking soda', 'vanilla extract', 'cocoa powder', 'chocolate',
    'white wine', 'red wine', 'beef broth', 'chicken broth',
    'shallots', 'jalapeno', 'serrano', 'habanero', 'cayenne',
];

export default function IngredientInput({ onChange }) {
    const { t } = useLang();
    const [text, setText] = useState('');
    const [list, setList] = useState([]);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [activeIdx, setActiveIdx] = useState(-1);
    const [isListening, setIsListening] = useState(false);
    const [voiceError, setVoiceError] = useState('');
    const inputRef = useRef(null);
    const suggestionsRef = useRef(null);
    const recognitionRef = useRef(null);

    // Filter suggestions whenever text changes
    useEffect(() => {
        const val = text.trim().toLowerCase();
        if (val.length < 1) { setSuggestions([]); setShowSuggestions(false); return; }
        const starts = INGREDIENT_POOL.filter(i => i.startsWith(val) && !list.includes(i)).slice(0, 5);
        const contains = INGREDIENT_POOL.filter(i => i.includes(val) && !i.startsWith(val) && !list.includes(i)).slice(0, 5 - starts.length);
        const combined = [...starts, ...contains].slice(0, 6);
        setSuggestions(combined);
        setShowSuggestions(combined.length > 0);
        setActiveIdx(-1);
    }, [text, list]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(e.target) && inputRef.current && !inputRef.current.contains(e.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const addIngredient = (val) => {
        const trimmed = (val || text).trim().toLowerCase();
        if (trimmed && !list.includes(trimmed)) {
            const updated = [...list, trimmed];
            setList(updated);
            onChange(updated);
        }
        setText('');
        setSuggestions([]);
        setShowSuggestions(false);
        setActiveIdx(-1);
        inputRef.current?.focus();
    };

    const handleKeyDown = (e) => {
        if (showSuggestions && suggestions.length > 0) {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, suggestions.length - 1)); return; }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, -1)); return; }
            if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); activeIdx >= 0 ? addIngredient(suggestions[activeIdx]) : text.trim() && addIngredient(); return; }
            if (e.key === 'Escape') { setShowSuggestions(false); return; }
        }
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); if (text.trim()) addIngredient(); }
    };

    const removeAt = (idx) => {
        const updated = list.filter((_, i) => i !== idx);
        setList(updated);
        onChange(updated);
    };

    // ─── VOICE SEARCH ───
    const startVoice = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setVoiceError(t('voice_not_supported'));
            setTimeout(() => setVoiceError(''), 4000);
            return;
        }

        if (isListening) {
            recognitionRef.current?.stop();
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.lang = 'en-US';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;

        recognition.onstart = () => { setIsListening(true); setVoiceError(''); };

        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(r => r[0].transcript)
                .join(' ')
                .trim()
                .toLowerCase();
            setText(transcript);
        };

        recognition.onerror = (e) => {
            setIsListening(false);
            if (e.error !== 'no-speech') setVoiceError('Voice error: ' + e.error);
            setTimeout(() => setVoiceError(''), 3000);
        };

        recognition.onend = () => { setIsListening(false); };

        recognition.start();
    };

    return (
        <div style={{ position: 'relative' }}>
            {/* Input Box */}
            <div
                className="glass-panel p-3 d-flex flex-wrap gap-2 align-items-center"
                style={{ minHeight: '80px', height: 'auto', borderRadius: '16px', borderStyle: 'dashed', borderWidth: '2px', cursor: 'text', borderColor: isListening ? 'var(--accent-secondary)' : undefined, boxShadow: isListening ? '0 0 0 3px rgba(6,182,212,0.15)' : undefined, transition: 'all 0.3s' }}
                onClick={() => inputRef.current?.focus()}
            >
                {list.map((ing, idx) => (
                    <span key={idx} className="d-flex align-items-center animate-up px-3 py-2"
                        style={{ animationDelay: `${idx * 0.05}s`, borderRadius: '30px', background: 'rgba(16,185,129,0.12)', color: 'var(--accent-primary)', border: '1px solid rgba(16,185,129,0.25)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                        {ing}
                        <i className="bi bi-x-circle-fill ms-2 fs-6"
                            style={{ cursor: 'pointer', opacity: 0.6, transition: 'all 0.2s' }}
                            onClick={(e) => { e.stopPropagation(); removeAt(idx); }}
                            onMouseEnter={e => e.target.style.opacity = 1}
                            onMouseLeave={e => e.target.style.opacity = 0.6}></i>
                    </span>
                ))}

                <input
                    ref={inputRef}
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => text.trim().length > 0 && setShowSuggestions(suggestions.length > 0)}
                    placeholder={list.length === 0 ? t('search_placeholder') : t('search_placeholder_more')}
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', flexGrow: 1, minWidth: '200px', fontSize: '1rem' }}
                />

                {/* Mic Button */}
                <button
                    onClick={(e) => { e.stopPropagation(); startVoice(); }}
                    title={isListening ? t('voice_listening') : t('voice_speak')}
                    style={{
                        background: isListening ? 'rgba(6,182,212,0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${isListening ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: '50%', width: 38, height: 38,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: isListening ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                        flexShrink: 0, transition: 'all 0.2s',
                        animation: isListening ? 'pulse 1.2s ease-in-out infinite' : 'none',
                    }}
                >
                    <i className={`bi ${isListening ? 'bi-mic-fill' : 'bi-mic'}`} style={{ fontSize: '1rem' }}></i>
                </button>

                {text.trim() && (
                    <button className="btn btn-premium btn-sm rounded-pill px-4 animate-up" onClick={() => addIngredient()} style={{ fontSize: '0.8rem' }}>
                        <i className="bi bi-plus-lg me-1"></i>Add
                    </button>
                )}
            </div>

            {/* Listening Indicator */}
            {isListening && (
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-secondary)', fontSize: '0.85rem' }}>
                    <span style={{ display: 'inline-flex', gap: 3 }}>
                        {[0, 0.15, 0.3].map((delay, i) => (
                            <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-secondary)', animation: `bounce 0.8s ${delay}s infinite` }}></span>
                        ))}
                    </span>
                    <span>{t('voice_listening')} {t('voice_speak')}</span>
                    <span style={{ opacity: 0.5, fontSize: '0.75rem' }}>(click mic to stop)</span>
                </div>
            )}

            {/* Voice Error */}
            {voiceError && (
                <div style={{ marginTop: 8, padding: '8px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, color: '#f87171', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <i className="bi bi-exclamation-triangle-fill"></i> {voiceError}
                </div>
            )}

            {/* Suggestion Dropdown */}
            {showSuggestions && (
                <div ref={suggestionsRef} className="animate-up"
                    style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0, background: 'rgba(15,23,42,0.97)', backdropFilter: 'blur(20px)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '16px', boxShadow: '0 16px 48px rgba(0,0,0,0.5)', zIndex: 999, overflow: 'hidden', animationDuration: '0.2s' }}>
                    <div style={{ padding: '8px 12px 4px', fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 600 }}>
                        <i className="bi bi-lightbulb me-1" style={{ color: 'var(--gold-accent)' }}></i>{t('search_suggestions_label')}
                    </div>
                    {suggestions.map((s, i) => (
                        <div key={s} onMouseDown={(e) => { e.preventDefault(); addIngredient(s); }} onMouseEnter={() => setActiveIdx(i)}
                            style={{ padding: '12px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.15s', background: activeIdx === i ? 'rgba(16,185,129,0.1)' : 'transparent', borderLeft: activeIdx === i ? '3px solid var(--accent-primary)' : '3px solid transparent' }}>
                            <i className="bi bi-basket2" style={{ color: activeIdx === i ? 'var(--accent-primary)' : 'var(--text-secondary)', fontSize: '0.9rem' }}></i>
                            <span style={{ color: activeIdx === i ? 'white' : 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>{s.slice(0, text.length)}</span>
                                {s.slice(text.length)}
                            </span>
                            <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--text-secondary)', opacity: 0.4 }}>Enter</span>
                        </div>
                    ))}
                    <div style={{ padding: '8px 18px 10px', fontSize: '0.7rem', color: 'rgba(148,163,184,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 4 }}>
                        ↑↓ navigate · Enter to add · Esc to close
                    </div>
                </div>
            )}

            <style>{`
                @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.9)} }
                @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
            `}</style>
        </div>
    );
}
