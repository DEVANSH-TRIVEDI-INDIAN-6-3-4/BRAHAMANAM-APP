import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import type { AppContextType } from '../types';
import { Language } from '../types';
import { TEXTS } from '../constants';

const CORRECT_CODE = '121341';

interface CodeScreenProps {
  onCodeSuccess: () => void;
}

const CodeScreen: React.FC<CodeScreenProps> = ({ onCodeSuccess }) => {
    const { language } = useContext(AppContext) as AppContextType;
    const [code, setCode] = useState('');
    const [error, setError] = useState('');

    const currentFont = language === Language.HI ? 'font-hindi' : 'font-serif';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (code === CORRECT_CODE) {
            setError('');
            onCodeSuccess();
        } else {
            setError(TEXTS.incorrectCode[language]);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-saffron-light via-white to-teal-light dark:from-navy-dark dark:via-navy-DEFAULT dark:to-teal-dark p-4">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white/80 dark:bg-navy-light/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-saffron/10 dark:border-gold-DEFAULT/15">
                
                {/* Divine Parashurama Devotional Logo */}
                <div className="flex flex-col items-center space-y-3">
                  <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-amber-500 to-saffron p-1 shadow-2xl border border-saffron animate-pulse">
                    <img 
                      src="/src/assets/images/parashurama_logo_1779468528064.png"
                      alt="Lord Parashurama Logo"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="text-center">
                    <h2 className={`text-2xl font-black text-navy-dark dark:text-white tracking-wide ${currentFont}`}>
                      {language === 'HI' ? 'ब्राह्मणम् प्रवेश' : 'Brahmanam Access'}
                    </h2>
                    <p className="text-[9px] text-saffron-dark dark:text-gold-light tracking-widest font-extrabold uppercase mt-0.5">
                      {language === 'HI' ? 'अन्तःकरणं शुद्धं पवित्रम्' : 'PURE SPOKEN INTENT & SOUL'}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 border-t border-gray-200/50 dark:border-navy-light/40 pt-4">
                    <div>
                        <label htmlFor="access-code" className={`block text-lg text-center font-medium text-gray-700 dark:text-gray-200 mb-2 ${currentFont}`}>
                            {TEXTS.loginPrompt[language]}
                        </label>
                        <input 
                            id="access-code"
                            type="password"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className={`mt-1 block w-full px-3 py-2 text-center text-xl tracking-[0.5em] bg-white dark:bg-navy-DEFAULT border border-gray-300 dark:border-navy-light rounded-md shadow-sm focus:outline-none focus:ring-saffron dark:focus:ring-gold-dark ${currentFont}`}
                        />
                        {error && <p className="text-red-500 text-sm text-center mt-2">{error}</p>}
                    </div>
                    <button
                        type="submit"
                        className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-medium text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron-dark dark:from-gold-dark dark:to-gold-DEFAULT dark:hover:from-gold-DEFAULT dark:hover:to-gold-dark transition-all duration-300 transform hover:scale-105 ${currentFont}`}
                    >
                        {TEXTS.loginButton[language]}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CodeScreen;
