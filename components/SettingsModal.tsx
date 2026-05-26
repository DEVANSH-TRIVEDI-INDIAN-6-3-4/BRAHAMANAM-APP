
import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import type { AppContextType } from '../types';
import { Language, Theme } from '../types';
import { TEXTS, ICONS } from '../constants';
import { ExternalLink, MessageCircle, Volume2, VolumeX, Trash2, RefreshCw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { 
    theme, 
    setTheme, 
    language, 
    setLanguage,
    scriptureFontSize,
    setScriptureFontSize,
    sacredSoundsEnabled,
    setSacredSoundsEnabled
  } = useContext(AppContext) as AppContextType;
  const [showDeveloperInfo, setShowDeveloperInfo] = useState(false);

  if (!isOpen) return null;

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
  };

  const handleClearChatCache = () => {
    localStorage.removeItem('community_messages');
    localStorage.removeItem('brahma_ai_messages');
    alert(language === Language.HI ? "चैट इतिहास सफलतापूर्वक मिटा दिया गया है।" : "Chat history was successfully cleared.");
    window.location.reload();
  };

  const handleResetAllData = () => {
    if (confirm(language === Language.HI ? "क्या आप सचमुच पूरा ऐप डेटा रीसेट करना चाहते हैं? आपकी प्रोफ़ाइल और सभी सहेजी गई जानकारी मिटा दी जाएगी।" : "Are you sure you want to reset all app data? Your profile and saved settings will be deleted.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const currentFont = language === Language.HI ? 'font-hindi' : 'font-serif';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="w-full max-w-md bg-white dark:bg-navy-light rounded-2xl shadow-2xl p-6 relative transform transition-all animate-in fade-in-0 zoom-in-95 max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 dark:text-gray-300 hover:text-saffron-dark dark:hover:text-gold-light z-10">
          {ICONS.close}
        </button>
        
        <h2 className={`text-2xl font-bold mb-6 text-navy-dark dark:text-white ${currentFont}`}>{TEXTS.settings[language]}</h2>
        
        {/* Theme Setting */}
        <div className="mb-6">
          <label className={`block text-lg font-medium mb-2 text-gray-700 dark:text-gray-200 ${currentFont}`}>{TEXTS.theme[language]}</label>
          <div className="flex space-x-4">
            <button onClick={() => handleThemeChange(Theme.Light)} className={`flex-1 p-3 rounded-lg border-2 transition-all ${theme === Theme.Light ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20' : 'border-gray-300 dark:border-gray-600'}`}>
              {TEXTS.light[language]}
            </button>
            <button onClick={() => handleThemeChange(Theme.Dark)} className={`flex-1 p-3 rounded-lg border-2 transition-all ${theme === Theme.Dark ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20' : 'border-gray-300 dark:border-gray-600'}`}>
              {TEXTS.dark[language]}
            </button>
          </div>
        </div>
        
        {/* Language Setting */}
        <div className="mb-6">
          <label className={`block text-lg font-medium mb-2 text-gray-700 dark:text-gray-200 ${currentFont}`}>{TEXTS.language[language]}</label>
          <div className="flex space-x-4">
            <button onClick={() => handleLanguageChange(Language.EN)} className={`flex-1 p-3 rounded-lg border-2 transition-all ${language === Language.EN ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-gold-light/20 bg-saffron-light/30 dark:bg-gold-light/20 font-bold' : 'border-gray-300 dark:border-gray-600'}`}>
              English
            </button>
            <button onClick={() => handleLanguageChange(Language.HI)} className={`flex-1 p-3 rounded-lg border-2 transition-all font-hindi ${language === Language.HI ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20 font-bold' : 'border-gray-300 dark:border-gray-600'}`}>
              हिन्दी
            </button>
          </div>
        </div>

        {/* Sacred Audio Setting */}
        <div className="mb-6 border-t border-gray-100 dark:border-navy-DEFAULT/20 pt-5">
          <label className={`block text-lg font-medium mb-1 text-gray-700 dark:text-gray-200 ${currentFont}`}>
            {language === Language.HI ? "पावन घंटियां और ध्वनियां" : "Sacred Audio & Sounds"}
          </label>
          <p className="text-[11px] text-gray-400 dark:text-gray-400 mb-3 font-sans">
            {language === Language.HI 
              ? "पीतल की घंटियों और शंखनाद की ध्वनियों को सक्रिय या मौन करें।" 
              : "Enable or mute synthesized copper bells & deep conch shell sounds."}
          </p>
          <div className="flex space-x-4">
            <button 
              onClick={() => setSacredSoundsEnabled(true)} 
              className={`flex-1 p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${sacredSoundsEnabled ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20 font-bold' : 'border-gray-300 dark:border-gray-600'}`}
            >
              <Volume2 className="w-4 h-4 text-saffron" />
              <span>{language === Language.HI ? "सक्रिय" : "Enabled"}</span>
            </button>
            <button 
              onClick={() => setSacredSoundsEnabled(false)} 
              className={`flex-1 p-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${!sacredSoundsEnabled ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20 font-bold' : 'border-gray-300 dark:border-gray-600'}`}
            >
              <VolumeX className="w-4 h-4 text-gray-400" />
              <span>{language === Language.HI ? "मौन करें" : "Muted"}</span>
            </button>
          </div>
        </div>

        {/* Literature Font Size Setting */}
        <div className="mb-6 border-t border-gray-100 dark:border-navy-DEFAULT/20 pt-5">
          <label className={`block text-lg font-medium mb-1 text-gray-700 dark:text-gray-200 ${currentFont}`}>
            {language === Language.HI ? "ग्रंथ पाठ्य आकार" : "Literature Text Size"}
          </label>
          <p className="text-[11px] text-gray-400 dark:text-gray-400 mb-3 font-sans">
            {language === Language.HI 
              ? "दैनिक श्लोकों और धार्मिक ग्रंथों को अधिक स्पष्टता से पढ़ने के लिए आकार बढ़ाएं।" 
              : "Scale the font size of quotes, mantras, and scriptures for easy reading."}
          </p>
          
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { id: 'sm', label: 'Small', labelHi: 'छोटा', style: 'text-xs' },
              { id: 'base', label: 'Normal', labelHi: 'सामान्य', style: 'text-sm' },
              { id: 'lg', label: 'Large', labelHi: 'बड़ा', style: 'text-base' },
              { id: 'xl', label: 'Huge', labelHi: 'विशाल', style: 'text-lg' },
            ].map((size) => (
              <button
                key={size.id}
                onClick={() => setScriptureFontSize(size.id)}
                className={`p-2 rounded-lg border-2 transition-all text-center flex flex-col items-center justify-center cursor-pointer ${scriptureFontSize === size.id ? 'border-saffron-dark dark:border-gold-light bg-saffron-light/30 dark:bg-gold-light/20 font-bold' : 'border-gray-300 dark:border-gray-600'}`}
              >
                <span className="text-[10px] text-gray-400 block mb-0.5">{language === Language.HI ? size.labelHi : size.label}</span>
                <span className={size.style}>Aa</span>
              </button>
            ))}
          </div>

          {/* Real-time Font Size Preview Box */}
          <div className="p-3 rounded-xl bg-amber-50/15 dark:bg-navy-dark/40 border border-saffron/10 text-center space-y-1">
            <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400 block">{language === Language.HI ? "फ़ॉन्ट पूर्वावलोकन" : "Live Font Preview"}</span>
            <p className={`font-hindi text-saffron-dark dark:text-gold-light transition-all ${
              scriptureFontSize === 'sm' ? 'text-xs' :
              scriptureFontSize === 'base' ? 'text-sm' :
              scriptureFontSize === 'lg' ? 'text-base' : 'text-lg font-bold'
            }`}>
              ॐ अहं ब्रह्मास्मि
            </p>
            <p className={`font-sans text-gray-600 dark:text-gray-350 transition-all ${
              scriptureFontSize === 'sm' ? 'text-[10px]' :
              scriptureFontSize === 'base' ? 'text-xs' :
              scriptureFontSize === 'lg' ? 'text-sm' : 'text-base'
            }`}>
              I am the Absolute Divine.
            </p>
          </div>
        </div>

        {/* Data & Performance Cache Management */}
        <div className="mb-6 border-t border-gray-100 dark:border-navy-DEFAULT/20 pt-5">
          <label className={`block text-lg font-medium mb-1 text-gray-700 dark:text-gray-200 ${currentFont}`}>
            {language === Language.HI ? "डेटा एवं भंडारण" : "Storage & Performance"}
          </label>
          <p className="text-[11px] text-gray-400 dark:text-gray-400 mb-3 font-sans">
            {language === Language.HI 
              ? "चैट इतिहास मिटाएं या अपने ऐप को फ़ैक्ट्री सेटिंग्स पर रीसेट करें।" 
              : "Clear saved local messages or reset your application defaults."}
          </p>
          <div className="flex gap-3">
            <button 
              onClick={handleClearChatCache} 
              className="flex-1 py-2 px-3 rounded-lg border border-red-200 dark:border-red-900/40 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{language === Language.HI ? "चैट मिटाएं" : "Clear Chat"}</span>
            </button>
            <button 
              onClick={handleResetAllData} 
              className="flex-1 py-2 px-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === Language.HI ? "पूर्ण रीसेट" : "Reset App"}</span>
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="text-center text-xs text-gray-500 dark:text-gray-400 space-y-3 border-t border-gray-150 dark:border-navy-DEFAULT/40 pt-5">
            <h3 className={`text-lg font-bold text-navy-dark dark:text-white ${currentFont}`}>{TEXTS.about[language]}</h3>
            <p className={`${currentFont}`}>{TEXTS.devInfo[language]}</p>
            <p className={`${currentFont}`}>{TEXTS.poweredBy[language]}</p>
            
            {/* Interactive About Developer area */}
            <div className="pt-2">
              <button
                onClick={() => setShowDeveloperInfo(!showDeveloperInfo)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-saffron-light/35 to-amber-100/35 dark:from-navy-dark/40 dark:to-navy-dark/70 text-navy-dark dark:text-gold-light hover:text-saffron-dark dark:hover:text-gold-DEFAULT font-bold text-xs border border-saffron/20 dark:border-gold-DEFAULT/10 hover:border-saffron/40 hover:scale-102 transition-all cursor-pointer shadow-sm group w-full justify-between"
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-sm group-hover:animate-bounce">👨‍💻</span>
                  {language === Language.HI ? "ऐप डेवलपर के बारे में जानें" : "Know About App Developer"}
                </span>
                <span className="font-mono text-[10px] opacity-60">
                  {showDeveloperInfo ? "▲" : "▼"}
                </span>
              </button>

              {showDeveloperInfo && (
                <div className="mt-4 p-4 rounded-xl border border-saffron/20 dark:border-gold-DEFAULT/15 bg-gradient-to-br from-amber-50/25 to-saffron-light/10 dark:from-navy-dark/40 dark:to-navy-dark/60 text-left space-y-3.5 animate-in fade-in slide-in-from-top-3 duration-250">
                  
                  {/* Header */}
                  <div className="border-b border-saffron/10 dark:border-gold-DEFAULT/10 pb-1.5">
                    <h4 className={`text-sm font-extrabold text-navy-dark dark:text-white leading-tight ${currentFont}`}>
                      PUNDIT DEVANSH TRIVEDI KASHYAP HARDA (PDTKH)
                    </h4>
                    <p className="text-[9px] font-bold tracking-wider text-saffron-dark dark:text-gold-light uppercase font-sans mt-0.5">
                      {language === Language.HI ? "संस्थापक एवं मुख्य डेवलपर" : "FOUNDER & LEAD DEVELOPER"}
                    </p>
                  </div>

                  {/* Dev Description */}
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-sans font-medium whitespace-pre-line bg-white/45 dark:bg-navy-dark/30 p-2.5 rounded-lg border border-gray-100 dark:border-navy-DEFAULT/20">
                    {language === Language.HI
                      ? "PDTKH (देवांश त्रिवेदी) ब्रह्मनम ऐप के डेवलपर हैं। वह वर्तमान में हरदा, मध्य प्रदेश में कक्षा 10वीं में पढ़ रहे हैं और हरदा में रहते हैं। उनसे चैट करने के लिए व्हाट्सएप आइकन पर क्लिक करें या उनके बारे में अधिक जानने के लिए लिंक्डइन आइकन पर क्लिक करें।"
                      : "PDTKH IS THE DEVLOPER OF BRAHAMANAM APP HE IS CURRUNTLING STUDYING IN CLASS 10TH IN HARDA MP AND LIVE IN HARDA TO CHAT WITH THEM CLICK ON WHATSAPP ICON OR TO KNOW MORE  ABOUT THEM CLICK ON LINKINEDIN ICONE"}
                  </p>

                  {/* Redirection Social Icons */}
                  <div className="flex items-center gap-3 pt-1">
                    
                    {/* LinkedIn Link (Coloured, opens LinkedIn profile) */}
                    <a
                      href="https://www.linkedin.com/in/devansh-trivedi-675279344"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#0077b5] hover:bg-[#0077b5]/90 text-white font-extrabold text-xs shadow hover:shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>

                    {/* WhatsApp Link (Coloured, opens Chat) */}
                    <a
                      href="https://wa.me/message/3XBQXWFN7BAGJ1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#25D366]/90 text-white font-extrabold text-xs shadow hover:shadow-md hover:scale-102 active:scale-98 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>

                  </div>

                </div>
              )}
            </div>

            <p className={`pt-4 font-bold text-lg text-saffron-dark dark:text-gold-light ${currentFont}`}>{TEXTS.slogan[language]}</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
