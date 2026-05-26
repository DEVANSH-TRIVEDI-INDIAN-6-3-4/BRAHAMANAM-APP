import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../App';
import type { AppContextType, ChatMessage } from '../types';
import { Language } from '../types';
import { TEXTS, ICONS } from '../constants';
import { askBrahmaAI, ChatHistoryMessage } from '../services/geminiService';
import VedicResonancePlayer from '../components/VedicResonancePlayer';
import { 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Search, 
  Sparkles, 
  Calendar, 
  Globe, 
  ExternalLink,
  ChevronRight,
  Info,
  BookOpen,
  Trash2,
  Heart,
  Plus,
  Check,
  ChevronDown,
  ChevronUp,
  Brain,
  History,
  Activity,
  Smile,
  X
} from 'lucide-react';

interface ExtendedChatMessage extends ChatMessage {
  isSearchCard?: boolean;
  searchQuery?: string;
}

interface MantraJournalEntry {
  id: string;
  timestamp: number;
  mantra: string;
  beforeFeeling: string;
  afterFeeling: string;
  notes: string;
}

const AVAILABLE_MANTRAS = [
  { EN: "Gayatri Mantra", HI: "गायत्री महामंत्र", text: "ॐ भूर्भवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि..." },
  { EN: "Mahamrityunjaya Mantra", HI: "महामृत्युंजय मंत्र", text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्..." },
  { EN: "Panchakshari Mantra (Om Namah Shivaya)", HI: "पंचाक्षरी मंत्र (ॐ नमः शिवाय)", text: "ॐ नमः शिवाय" },
  { EN: "Maha Mantra (Hare Krishna)", HI: "महामंत्र (हरे कृष्ण)", text: "हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे..." },
  { EN: "Om (AUM) Chanting", HI: "ॐ जप (Om Chanting)", text: "ॐ (AUM)" },
  { EN: "Shanti Mantra (Universal Peace)", HI: "शान्ति मंत्र (विश्व शांति)", text: "ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः..." }
];

const BEFORE_FEELINGS = [
  { EN: "Anxious", HI: "चिंतित", icon: "😟" },
  { EN: "Stressed", HI: "तनावग्रस्त", icon: "😫" },
  { EN: "Restless", HI: "अशांत", icon: "🌀" },
  { EN: "Tired", HI: "थका हुआ", icon: "🥱" },
  { EN: "Neutral", HI: "सामान्य", icon: "😐" }
];

const AFTER_FEELINGS = [
  { EN: "Peaceful", HI: "शांत", icon: "😌" },
  { EN: "Energized", HI: "ऊर्जावान", icon: "⚡" },
  { EN: "Grounded", HI: "स्थिर", icon: "🌱" },
  { EN: "Devotional", HI: "भावुक", icon: "🧡" },
  { EN: "Blissful", HI: "आनंदमय", icon: "✨" }
];

// Robust local Vedic Panchanga and Vikram Samvat calculator for live calendar tracking
const getSamvatDetails = (date: Date, lang: 'HI' | 'EN') => {
  const year = date.getFullYear();
  let vsYear = year + 57;
  
  // Boundary alignment for official Vedic New Year (Chaitra Shukla Pratipada)
  const chaitraPratipada2026 = new Date(2026, 2, 18);
  if (date < chaitraPratipada2026) {
    vsYear -= 1;
  }
  
  // Helper for pristine traditional Devanagari numerals for Hindi visuals
  const toDevanagari = (num: number | string): string => {
    if (lang !== 'HI') return String(num);
    const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return String(num).split('').map(char => {
      const idx = parseInt(char, 10);
      return isNaN(idx) ? char : digits[idx];
    }).join('');
  };

  const MASA_EN = ["Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashwin", "Kartika", "Margashirsha", "Pausha", "Magha", "Phalguna"];
  const MASA_HI = ["चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद", "आश्विन", "कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"];

  // Days since New Moon March 18, 2026
  const baseNewMoon = new Date(2026, 2, 18, 17, 21, 0); 
  const diffTime = date.getTime() - baseNewMoon.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  const lunarCycle = 29.530588853;
  let cyclesElapsed = Math.floor(diffDays / lunarCycle);
  let remainderDays = diffDays % lunarCycle;
  if (remainderDays < 0) remainderDays += lunarCycle;

  const currentMasaIdx = ((0 + cyclesElapsed) % 12 + 12) % 12;
  const tithiValue = Math.floor(remainderDays / (lunarCycle / 30)) + 1;
  const adjustedTithi = tithiValue > 30 ? 30 : tithiValue;

  const pakshaName = adjustedTithi <= 15 
    ? (lang === 'HI' ? 'शुक्ल पक्ष' : 'Shukla Paksha')
    : (lang === 'HI' ? 'कृष्ण पक्ष' : 'Krishna Paksha');

  const masa = lang === 'HI' ? MASA_HI[currentMasaIdx] : MASA_EN[currentMasaIdx];
  const formattedSamvat = lang === 'HI' 
    ? `विक्रम संवत् ${toDevanagari(vsYear)}` 
    : `Vikram Samvat ${vsYear}`;

  return {
    vs: formattedSamvat,
    masa: masa,
    paksha: pakshaName,
    tithiNum: adjustedTithi
  };
};

const BrahmaAI: React.FC = () => {
  const { language } = useContext(AppContext) as AppContextType;
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Mantra Journal State Engines
  const [journalEntries, setJournalEntries] = useState<MantraJournalEntry[]>([]);
  const [isJournalExpanded, setIsJournalExpanded] = useState(false);
  const [isAddingJournal, setIsAddingJournal] = useState(false);
  const [selectedJournalMantra, setSelectedJournalMantra] = useState(AVAILABLE_MANTRAS[0].EN);
  const [draftBeforeFeeling, setDraftBeforeFeeling] = useState(BEFORE_FEELINGS[0].EN);
  const [draftAfterFeeling, setDraftAfterFeeling] = useState(AFTER_FEELINGS[0].EN);
  const [draftJournalNotes, setDraftJournalNotes] = useState('');

  // Hydrate journal entries from standard client-side storage
  useEffect(() => {
    const saved = localStorage.getItem('manas_mantra_journal');
    if (saved) {
      try {
        setJournalEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local journal logs:", e);
      }
    }
  }, []);

  const saveJournalEntries = (newEntries: MantraJournalEntry[]) => {
    setJournalEntries(newEntries);
    localStorage.setItem('manas_mantra_journal', JSON.stringify(newEntries));
  };

  const handleCreateJournalEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: MantraJournalEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      mantra: selectedJournalMantra,
      beforeFeeling: draftBeforeFeeling,
      afterFeeling: draftAfterFeeling,
      notes: draftJournalNotes.trim()
    };

    const updated = [newEntry, ...journalEntries];
    saveJournalEntries(updated);
    
    // Clear out draft status
    setDraftJournalNotes('');
    setIsAddingJournal(false);

    // Gently cue user that AI has absorbed this entry
    const feedbackMsg: ExtendedChatMessage = {
      id: Date.now() + 10,
      sender: 'ai',
      text: language === 'HI'
        ? `✨ आपका कल्याणकारी मंत्र जर्नल अनुभव सफलतापूवर्क सहेज लिया गया है! मैंने आपके भाव परिवर्तन ("${BEFORE_FEELINGS.find(f => f.EN === draftBeforeFeeling)?.HI || draftBeforeFeeling}" ➔ "${AFTER_FEELINGS.find(f => f.EN === draftAfterFeeling)?.HI || draftAfterFeeling}") को समझ लिया है। यह संदर्भ अब हमारे आगामी AI वार्तालापों को और अधिक व्यक्तिगत व ज्ञानवर्धक बनाएगा।`
        : `✨ Your auspicious Mantra Journal entry has been recorded! I have captured your transition ("${draftBeforeFeeling}" ➔ "${draftAfterFeeling}"). This emotional/spiritual progression is now safely stored & integrated to personalize and improve all my future AI-guided insights for you.`
    };
    setMessages(prev => [...prev, feedbackMsg]);
  };

  const handleDeleteJournalEntry = (id: string) => {
    const updated = journalEntries.filter(e => e.id !== id);
    saveJournalEntries(updated);
  };
  
  // Real-time voice features state
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [activeSpeechId, setActiveSpeechId] = useState<number | null>(null);
  const [isListening, setIsListening] = useState(false);
  
  // Google search routing options
  const [searchGoogleDirectly, setSearchGoogleDirectly] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';

  // Compute live local Vikram Samvat details for the header badge
  const liveDate = new Date();
  const samvatInfo = getSamvatDetails(liveDate, language === 'HI' ? 'HI' : 'EN');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle cleanup of speech on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text to Speech logic with fallback voice-regional support and chunking
  const handleSpeakText = (text: string, messageId: number) => {
    if (!window.speechSynthesis) return;

    if (activeSpeechId === messageId) {
      window.speechSynthesis.cancel();
      setActiveSpeechId(null);
      return;
    }

    window.speechSynthesis.cancel(); // Stop any other playing voices

    // Sanitize markup & code blocks for clear standard reading
    const cleanText = text
      .replace(/```[\s\S]*?```/g, '') // strip code blocks
      .replace(/[*#_`~-]/g, '') // strip markdown markers
      .replace(/\[.*?\]\((.*?)\)/g, '$1') // remove link brackets
      .trim();

    // Split text into readable chunks to avoid character limits
    const chunks = cleanText.split(/[।.?!\n]/).filter(c => c.trim().length > 0);
    let chunkIndex = 0;

    const speakChunk = () => {
      if (chunkIndex >= chunks.length) {
        setActiveSpeechId(null);
        return;
      }

      const chunk = chunks[chunkIndex].trim();
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = language === 'HI' ? 'hi-IN' : 'en-US';

      // Load correct native regional voices if available
      const voices = window.speechSynthesis.getVoices();
      const targetVoice = voices.find(v => 
        language === 'HI' 
          ? v.lang.startsWith('hi') 
          : v.lang.startsWith('en')
      );
      if (targetVoice) utterance.voice = targetVoice;

      utterance.onend = () => {
        chunkIndex++;
        speakChunk();
      };

      utterance.onerror = (e) => {
        console.warn('Speech chunk error:', e);
        setActiveSpeechId(null);
      };

      window.speechSynthesis.speak(utterance);
    };

    setActiveSpeechId(messageId);
    speakChunk();
  };

  // Web Speech recognition (Voice Capture input)
  const toggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(language === 'HI' ? "यह ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।" : "This browser does not support voice speech Recognition.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = language === 'HI' ? 'hi-IN' : 'en-US';

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev + ' ' + transcript).trim());
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onerror = (e: any) => {
        console.warn("Speech recognition error:", e);
        setIsListening(false);
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      console.error("Failed to start voice recognition:", err);
      setIsListening(false);
    }
  };

  const handleSend = async (e: React.FormEvent, query?: string) => {
    e.preventDefault();
    const userQuery = query || input;
    if (userQuery.trim() === '' || isLoading) return;

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setActiveSpeechId(null);
    }

    const queryTimestamp = Date.now();
    const userMessage: ExtendedChatMessage = { 
      id: queryTimestamp, 
      sender: 'user', 
      text: userQuery 
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // If direct Google Search Mode is active, redirect immediately to Google
    if (searchGoogleDirectly || userQuery.toLowerCase().includes('google it') || userQuery.toLowerCase().includes('search google')) {
      const gUrl = `https://www.google.com/search?q=${encodeURIComponent(userQuery)}`;
      window.open(gUrl, '_blank');
      
      // Post inline search redirection helper card in-app
      setTimeout(() => {
        const searchCardMessage: ExtendedChatMessage = {
          id: Date.now() + 1,
          sender: 'ai',
          text: language === 'HI' 
            ? `मैंने गूगल पर "${userQuery}" खोज का परिणाम खोल दिया है। यदि आपके ब्राउज़र ने पॉपअप ब्लॉक कर दिया है तो आप नीचे दोबारा क्लिक करके सजीव रूप से गूगल देख सकते हैं।`
            : `I have initialized a live Google search for "${userQuery}" in a new web tab. In case your browser suppressed the tab, click the link card below to load Google details instantly.`,
          isSearchCard: true,
          searchQuery: userQuery
        };
        setMessages(prev => [...prev, searchCardMessage]);
      }, 400);
      return;
    }

    setIsLoading(true);

    try {
      // Build the contextual chat history for the Topic Memory feature
      const history: ChatHistoryMessage[] = messages
        .filter(msg => !msg.isSearchCard && (msg.sender === 'user' || msg.sender === 'ai'))
        .map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          text: msg.text
        }));

      // Create contextual logs from local journal entries to feed into the Gemini context
      const journalHistoryText = journalEntries.length > 0
        ? `The user manages a custom "Mantra Journal". Below are their recent chanting entries:
${journalEntries.slice(0, 5).map(e => `- Mantra: "${e.mantra}", Transition: "${e.beforeFeeling}" ➔ "${e.afterFeeling}", Notes: "${e.notes || 'None'}" (Recorded on ${new Date(e.timestamp).toLocaleDateString()})`).join('\n')}
Please utilize these logged feelings and reflections to customize your insights, give specialized spiritual support, recommend complementary mantras, and address their progression patterns in a highly supportive, wise manner.`
        : "The user has not logged any Mantra Journal entries yet. If they express restlessness, stress, or discuss spiritual chanting, you can invite them to record their feelings (before and after chanting) in the Mantra Journal section above.";

      // Craft the dynamic Samvat Vedic context details to feed of into Gemini API
      const contextString = `Current Astronomical/Spiritual Context is: Gregorian Year ${liveDate.getFullYear()}, Hindu Year ${samvatInfo.vs}, Month (Maas): ${samvatInfo.masa}, Lunar Division: ${samvatInfo.paksha}, Tithi Index: ${samvatInfo.tithiNum}. Please incorporate these sacred alignments accurately in your responses when appropriate or if asked about today's dates, astrological cycles, or Vikram Samvat. Additionally, if the user explicitly requests search results or internet information, gently guide them and note they can utilize our Google Search toggle.

MANTRA JOURNAL CONTEXT:
${journalHistoryText}`;

      const aiResponse = await askBrahmaAI(userQuery, contextString, history);
      const aiResponseTimestamp = Date.now() + 2;
      const aiMessage: ExtendedChatMessage = { 
        id: aiResponseTimestamp, 
        sender: 'ai', 
        text: aiResponse 
      };

      setMessages(prev => [...prev, aiMessage]);

      // If Auto-Speak is enabled, automatically read replies aloud
      if (autoSpeak) {
        setTimeout(() => {
          handleSpeakText(aiResponse, aiResponseTimestamp);
        }, 300);
      }
    } catch (error) {
      const errorMessage: ExtendedChatMessage = { 
        id: Date.now() + 3, 
        sender: 'ai', 
        text: language === 'HI' ? "क्षमा करें, वर्तमान में ब्रह्मा AI कनेक्ट नहीं हो पा रहा है।" : "Apologies, I am currently unable to process your request. Please try again." 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-navy-dark">
      {/* Immersive Header containing real-time Vikram Samvat & Panchanga info */}
      <header className="p-4 border-b border-gray-150 dark:border-navy-light/30 sticky top-0 bg-white/95 dark:bg-navy-dark/95 backdrop-blur-md z-30 transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 max-w-4xl mx-auto">
          {/* Logo Name */}
          <div className="flex items-center gap-2.5">
            <span className="text-3xl animate-pulse">🕉️</span>
            <div>
              <h1 className={`text-xl font-extrabold text-navy-dark dark:text-white tracking-tight leading-none ${currentFont}`}>
                {TEXTS.brahmaAI[language]}
              </h1>
              <p className="text-[10px] text-saffron-dark dark:text-gold-light uppercase tracking-widest font-extrabold mt-1">
                {language === 'HI' ? "सजीव संवत् संवादात्मक सत्र" : "LIVE SAMVAT CONVERSATION SESSION"}
              </p>
            </div>
          </div>
          
          {/* Real-time Samvat, Memory context & Tithi dynamic details */}
          <div className="flex items-center flex-wrap gap-2 shrink-0">
            {messages.length > 0 && (
              <div className="flex items-center gap-2">
                {/* Topic Memory Status Badge */}
                <div className="flex items-center gap-1 bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 px-2.5 py-1.5 rounded-2xl border border-teal-100 dark:border-teal-900/30 text-[10px] font-bold">
                  <span>🧠 {language === 'HI' ? `${messages.filter(m => m.sender === 'user').length} प्रश्न संचित` : `${messages.filter(m => m.sender === 'user').length} Qs Memorized`}</span>
                </div>
                
                {/* Clear Chat Memory Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    if (window.speechSynthesis) {
                      window.speechSynthesis.cancel();
                      setActiveSpeechId(null);
                    }
                  }}
                  className="px-2.5 py-1.5 border border-red-200 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 shadow-sm active:scale-95"
                  title={language === 'HI' ? 'संवाद इतिहास साफ़ करें' : 'Clear Conversation history'}
                >
                  <span>{language === 'HI' ? 'इतिहास साफ़ करें' : 'Clear Chat'}</span>
                </button>
              </div>
            )}
            
            <div className="flex items-center gap-2 bg-gradient-to-r from-saffron/10 to-amber-500/10 border border-saffron/20 dark:border-gold-DEFAULT/10 px-3 py-1.5 rounded-2xl">
              <Calendar className="w-4 h-4 text-saffron" />
              <div className="text-left font-mono">
                <p className="text-[10px] font-bold text-navy-dark dark:text-gray-100 flex items-center gap-1.5">
                  <span className="font-sans font-bold">{samvatInfo.vs}</span>
                  <span className="text-[9px] bg-saffron/10 text-saffron-dark dark:text-gold-light px-1.5 py-0.2 rounded-full uppercase tracking-wider font-extrabold">
                    {language === 'HI' ? "सजीव" : "LIVE"}
                  </span>
                </p>
                <p className="text-[9.5px] text-gray-500 dark:text-gray-400 mt-0.5 leading-none">
                  {samvatInfo.masa} • {samvatInfo.paksha} (तिथि {samvatInfo.tithiNum})
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Primary Message Stream */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto max-w-4xl w-full mx-auto pb-28">
        {/* Vedic Chant Choral & Synthesized Ambient resonance player */}
        <VedicResonancePlayer language={language} />

        {/* 📔 Majestic Mantra Sadhana Journal Section */}
        <div className="p-4 rounded-3xl bg-white dark:bg-navy-light/40 border bg-gradient-to-br from-orange-50/10 via-white to-amber-50/10 dark:from-navy-light/20 dark:to-navy-dark border-saffron/20 dark:border-gold-DEFAULT/15 shadow-sm relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-saffron to-gold-DEFAULT" />
          
          {/* Header Toggle Row */}
          <div className="flex items-center justify-between gap-3 cursor-pointer select-none" onClick={() => setIsJournalExpanded(!isJournalExpanded)}>
            <div className="flex items-center gap-2.5">
              <span className="text-xl">📔</span>
              <div>
                <h3 className={`text-sm sm:text-md font-black text-navy-dark dark:text-white flex items-center gap-1.5 ${currentFont}`}>
                  <span>{language === 'HI' ? 'दैनिक मंत्र साधना जर्नल' : 'Mantra Sadhana Journal'}</span>
                  <span className="text-[9px] bg-saffron/15 text-saffron-dark dark:text-gold-light px-2 py-0.5 rounded-full select-none text-[8px] font-bold">
                    {language === 'HI' ? `${journalEntries.length} प्रविष्टियां` : `${journalEntries.length} LOGS`}
                  </span>
                </h3>
                <p className="text-[10px] text-gray-400 dark:text-gray-450 font-sans">
                  {language === 'HI' ? 'अपरिवर्तित भाव एवं एकाग्रता का आत्म-निरीक्षण' : 'Record feeling transitions before & after chanting to personalize AI'}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="p-1.5 rounded-xl bg-gray-50 dark:bg-navy-dark/60 hover:bg-gray-100 border border-gray-150 dark:border-white/5 text-gray-400 dark:text-gray-300 transition-all cursor-pointer"
            >
              {isJournalExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Expanded Journal Panel */}
          {isJournalExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-150/60 dark:border-white/5 space-y-4 animate-fade-in text-left">
              {/* Write/Logs Tab headers */}
              <div className="flex gap-2 border-b border-gray-100 dark:border-navy-light/35 pb-2">
                <button
                  type="button"
                  onClick={() => setIsAddingJournal(true)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    isAddingJournal
                      ? 'bg-saffron text-white shadow-sm'
                      : 'text-gray-400 dark:text-gray-400 hover:text-navy-dark dark:hover:text-white'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{language === 'HI' ? 'नया अनुभव लिखें' : 'Log Chanting Session'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingJournal(false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    !isAddingJournal
                      ? 'bg-gradient-to-r from-saffron to-amber-500 text-white shadow-sm'
                      : 'text-gray-400 dark:text-gray-400 hover:text-navy-dark dark:hover:text-white'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  <span>{language === 'HI' ? 'जर्नल इतिहास' : 'Sadhana History'}</span>
                </button>
              </div>

              {/* Form 1: Add Log Journal Entry */}
              {isAddingJournal ? (
                <form onSubmit={handleCreateJournalEntry} className="space-y-4">
                  {/* Select Mantra */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 dark:text-gray-450 block">
                      {language === 'HI' ? 'मंत्र का चयन करें :' : 'SELECT MANTRAs / CHANT :'}
                    </label>
                    <select
                      value={selectedJournalMantra}
                      onChange={(e) => setSelectedJournalMantra(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-gray-50 dark:bg-navy-dark/80 border border-gray-150 dark:border-white/5 text-xs font-bold text-navy-dark dark:text-white focus:outline-none focus:ring-1 focus:ring-saffron"
                    >
                      {AVAILABLE_MANTRAS.map((m) => (
                        <option key={m.EN} value={m.EN}>
                          {language === 'HI' ? m.HI : m.EN}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Pre/Post Feeling dual selector grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Before Feeling */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block p-0.5">
                        {language === 'HI' ? 'जप से पहले का भाव ?' : 'FEELING BEFORE CHANTING?'}
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {BEFORE_FEELINGS.map((f) => {
                          const isSelected = draftBeforeFeeling === f.EN;
                          return (
                            <button
                              key={f.EN}
                              type="button"
                              onClick={() => setDraftBeforeFeeling(f.EN)}
                              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                isSelected
                                  ? 'bg-amber-500/15 border-amber-500 text-amber-600 dark:text-amber-400 scale-102'
                                  : 'bg-gray-50/50 dark:bg-navy-dark/55 border-transparent text-gray-550 dark:text-gray-450'
                              }`}
                            >
                              <span>{f.icon}</span>
                              <span>{language === 'HI' ? f.HI : f.EN}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* After Feeling */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block p-0.5">
                        {language === 'HI' ? 'जप के उपरांत का भाव ?' : 'FEELING AFTER CHANTING?'}
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {AFTER_FEELINGS.map((f) => {
                          const isSelected = draftAfterFeeling === f.EN;
                          return (
                            <button
                              key={f.EN}
                              type="button"
                              onClick={() => setDraftAfterFeeling(f.EN)}
                              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                isSelected
                                  ? 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400 scale-102'
                                  : 'bg-gray-50/50 dark:bg-navy-dark/55 border-transparent text-gray-550 dark:text-gray-450'
                              }`}
                            >
                              <span>{f.icon}</span>
                              <span>{language === 'HI' ? f.HI : f.EN}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Notes / Revelations Text area */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                      {language === 'HI' ? 'ध्यान, संवेदनाएं एवं आंतरिक अनुभव (वैकल्पिक) :' : 'SADHANAs REFLECTIONS & NOTES (OPTIONAL) :'}
                    </label>
                    <textarea
                      value={draftJournalNotes}
                      onChange={(e) => setDraftJournalNotes(e.target.value)}
                      placeholder={
                        language === 'HI'
                          ? "जप के दौरान उत्पन्न हुए विशेष शांत स्पंदन, ध्यान या विचारशून्यता को यहाँ अंकित करें..."
                          : "Enter details like sensory vibrations, heat in third eye, stillness, or cosmic realizations felt during the chant..."
                      }
                      rows={2}
                      className="w-full text-xs p-2.5 bg-gray-50 dark:bg-navy-dark/80 border border-gray-150 dark:border-white/5 rounded-xl text-navy-dark dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-saffron"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-center bg-gradient-to-r from-saffron to-amber-500 text-white font-bold text-xs hover:brightness-105 active:scale-98 transition-all shadow-md cursor-pointer"
                  >
                    ✨ {language === 'HI' ? 'जर्नल प्रविष्टि सुरक्षित करें और AI ज्ञान अनुकूलित करें' : 'Record Entry & Synced AI Engine'}
                  </button>
                </form>
              ) : (
                /* History Logs lists */
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {journalEntries.length === 0 ? (
                    <div className="text-center p-6 bg-gray-50/50 dark:bg-navy-dark/30 rounded-2xl border border-dashed border-gray-150 dark:border-navy-light/20">
                      <span className="text-2xl block mb-1">🧘‍♂️</span>
                      <p className="text-xs font-bold text-gray-400">
                        {language === 'HI' ? 'जर्नल में कोई प्रविष्टि नहीं पायी गयी।' : 'Your digital sacred space is empty.'}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1 leading-snug">
                        {language === 'HI' ? 'नया साधना अनुभव लिखकर आज ही अपने आध्यात्मिक इतिहास की शुरुआत करें।' : 'Chant a sacred mantra, register an experience, and allow AI to mold dynamic responses.'}
                      </p>
                    </div>
                  ) : (
                    journalEntries.map((e) => {
                      const mantraObj = AVAILABLE_MANTRAS.find(m => m.EN === e.mantra);
                      const beforeObj = BEFORE_FEELINGS.find(b => b.EN === e.beforeFeeling);
                      const afterObj = AFTER_FEELINGS.find(a => a.EN === e.afterFeeling);
                      
                      return (
                        <div key={e.id} className="p-3 bg-gray-50/50 dark:bg-navy-dark/50 rounded-2xl border border-gray-150/60 dark:border-white/5 flex flex-col sm:flex-row gap-3 justify-between items-start group relative">
                          <div className="space-y-1.5 flex-1 select-none">
                            <div className="flex items-center gap-2">
                              {/* Mantra title */}
                              <span className={`text-xs font-black text-saffron-dark dark:text-gold-light ${currentFont}`}>
                                {language === 'HI' ? (mantraObj?.HI || e.mantra) : e.mantra}
                              </span>
                              <span className="text-[8.5px] font-mono text-gray-400">
                                {new Date(e.timestamp).toLocaleDateString()}
                              </span>
                            </div>

                            {/* Feeling transformation badges display */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] font-bold text-gray-400 flex items-center gap-0.5">
                                <span className="opacity-95 text-xs">{beforeObj?.icon || '😟'}</span>
                                {language === 'HI' ? (beforeObj?.HI || e.beforeFeeling) : e.beforeFeeling}
                              </span>
                              
                              <span className="text-[10px] text-gray-300 font-mono font-bold">&rarr;</span>
                              
                              <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <span className="text-xs">{afterObj?.icon || '✨'}</span>
                                {language === 'HI' ? (afterObj?.HI || e.afterFeeling) : e.afterFeeling}
                              </span>
                            </div>

                            {/* User reflections */}
                            {e.notes && (
                              <p className="text-xs text-gray-500 dark:text-gray-350 italic leading-relaxed border-l-2 border-emerald-500/20 pl-2 mt-1">
                                "{e.notes}"
                              </p>
                            )}
                          </div>

                          {/* Action Delete entry */}
                          <button
                            type="button"
                            onClick={() => handleDeleteJournalEntry(e.id)}
                            className="text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded-xl border border-transparent hover:border-red-100 ease-in transition-all absolute top-2 right-2 sm:static self-end cursor-pointer"
                            title={language === 'HI' ? 'प्रविष्टि हटाएं' : 'Delete log entry'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {messages.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 p-8 max-w-lg mx-auto bg-white dark:bg-navy-light/40 border border-gray-150 dark:border-navy-light/30 rounded-3xl mt-6 shadow-sm">
            <div className="w-14 h-14 bg-gradient-to-br from-saffron/20 to-gold-DEFAULT/10 text-saffron text-2xl flex items-center justify-center rounded-2xl mx-auto mb-4 tracking-wider">
              🙏
            </div>
            <p className={`${currentFont} text-lg font-bold text-navy-dark dark:text-gray-200`}>
              {language === 'HI' 
                ? "पवित्र 'ब्रह्म AI' संवाद क्षेत्र में आपका स्वागत है।" 
                : "Welcome to the Holy 'Brahma AI' Dialog Sanctuary."}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
              {language === 'HI' 
                ? "पूछिए आज के वैदिक संवत् मुहूर्त, खगोलीय ग्रह स्थिति, उपनिषदीय तत्त्व, या कोई भी गहरा कल्याणकारी विचार। सजीव उत्तरों को सुनने के लिए 'ऑटो-स्पीक' सक्रिय है।"
                : "Inquire about today's Vikram Samvat muhurtas, astrological transits, Vedic philosophies, or spiritual advice. Auto-Speak is enabled so you can listen to natural spoken audio answers!"}
            </p>
            
            <button 
              onClick={(e) => handleSend(e, language === 'HI' ? "आज का विक्रम संवत और पंचांग क्या संदेश देता है?" : "Explain the significance of the current Vikram Samvat year")}
              className={`mt-4 w-full py-2.5 px-4 text-xs font-bold text-saffron-dark hover:text-white bg-saffron/10 hover:bg-gradient-to-r hover:from-saffron hover:to-amber-500 rounded-xl transition-all cursor-pointer border border-saffron/20 ${currentFont}`}
            >
              {language === 'HI' ? "✨ आज का विक्रम संवत और पंचांग क्या संदेश देता है?" : "✨ Explain significance of current Vikram Samvat year"}
            </button>
          </div>
        )}
        
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const isSpeechActive = activeSpeechId === msg.id;

          // Special card for Google Search Redirections
          if (msg.isSearchCard) {
            return (
              <div key={msg.id} className="flex justify-start items-start gap-3 animate-fade-in">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-sm shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="max-w-xl p-4 rounded-2xl bg-white dark:bg-navy-light/90 border border-blue-100 dark:border-blue-950/40 shadow-md space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-blue-500/15 text-blue-600 dark:bg-blue-500/25 dark:text-blue-400 px-2 py-0.5 rounded-full uppercase tracking-wider select-none leading-none">
                      {language === 'HI' ? 'गूगल खोज' : 'GOOGLE SEARCH'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-navy-dark dark:text-gray-100">{msg.text}</p>
                  
                  {/* Active Google link trigger button */}
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(msg.searchQuery || '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-98 rounded-xl shadow-sm transition-all cursor-pointer"
                  >
                    <span>{language === 'HI' ? 'गूगल पर लाइव देखें' : 'View Live on Google'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              {/* Brahma AI Profile Icon */}
              {!isUser && (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-saffron to-amber-500 text-white shadow-md border border-saffron/20 shrink-0 select-none">
                  <span>🙏</span>
                </div>
              )}

              {/* Message Bubble container */}
              <div className={`relative max-w-xl p-4 rounded-2xl shadow-sm group border transition-all ${
                isUser 
                  ? 'bg-gradient-to-br from-saffron-dark to-amber-600 text-white border-saffron-dark rounded-tr-none' 
                  : 'bg-white dark:bg-navy-light text-navy-dark dark:text-gray-100 border-gray-150 dark:border-navy-light/30 rounded-tl-none'
              }`}>
                {/* Text Content */}
                <p className="text-[14.5px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {/* Footer Controls within Bubble */}
                {!isUser && (
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-100/60 dark:border-navy-DEFAULT/40 gap-3">
                    {/* Speaks Audio controller */}
                    <button
                      type="button"
                      onClick={() => handleSpeakText(msg.text, msg.id)}
                      className={`flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 rounded-lg transition-all border cursor-pointer ${
                        isSpeechActive
                          ? 'bg-saffron/10 border-saffron/30 text-saffron-dark dark:text-gold-light'
                          : 'bg-gray-50 dark:bg-navy-dark hover:bg-gray-100 dark:hover:bg-navy-DEFAULT border-gray-200 dark:border-navy-light/40 text-gray-500 dark:text-gray-400'
                      }`}
                      title={language === 'HI' ? 'ऑडियो सुनें/रोकें' : 'Play/Pause Voice Spoken Response'}
                    >
                      {isSpeechActive ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 animate-pulse" />
                          <span>{language === 'HI' ? 'आवाज रोकें' : 'Stop Audio'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{language === 'HI' ? 'आवाज सुनें' : 'Listen Spoken'}</span>
                        </>
                      )}
                    </button>

                    {/* Speech active sound equalizer bars */}
                    {isSpeechActive && (
                      <div className="flex gap-0.5 items-end h-3 select-none">
                        <span className="w-0.5 h-full bg-saffron dark:bg-gold-light animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <span className="w-0.5 h-2/3 bg-saffron dark:bg-gold-light animate-bounce" style={{ animationDelay: '0.3s' }} />
                        <span className="w-0.5 h-full bg-saffron dark:bg-gold-light animate-bounce" style={{ animationDelay: '0.5s' }} />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* User Avatar */}
              {isUser && (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-500 to-saffron text-white shadow-md border border-amber-600/10 font-bold shrink-0 select-none">
                  👤
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Animation with dynamic spiritual placeholder */}
        {isLoading && (
          <div className="flex justify-start items-start gap-3 animate-pulse">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-saffron to-amber-500 text-white shadow-md border border-saffron-dark">
              <span>🙏</span>
            </div>
            <div className="max-w-xl p-4 rounded-2xl bg-white dark:bg-navy-light border border-gray-150 dark:border-navy-light/30 shadow-sm rounded-tl-none space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-saffron-dark dark:text-gold-light font-bold">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>{language === 'HI' ? 'ब्रह्मांडीय संवत् संकलन सक्रिय है...' : 'Celestial wisdom aligns...'}</span>
              </div>
              <div className="flex items-center space-x-1.5 py-1">
                <span className="w-2 h-2 bg-saffron/60 rounded-full animate-bounce" style={{ animationDelay: '-0.3s' }} />
                <span className="w-2 h-2 bg-saffron/60 rounded-full animate-bounce" style={{ animationDelay: '-0.15s' }} />
                <span className="w-2 h-2 bg-saffron/60 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Control Input Dock Panel */}
      <div className="fixed bottom-20 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 max-w-2xl w-[calc(100%-2rem)] md:w-full bg-white/95 dark:bg-navy-light border border-gray-150/90 dark:border-navy-DEFAULT/80 shadow-2xl rounded-2xl z-40 p-3.5 space-y-3 backdrop-blur-md">
        
        {/* Helper toggles for search routing and automatic speaking */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-gray-100 dark:border-navy-DEFAULT/40 pb-2">
          
          {/* 🗣️ Auto-Speak Toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={(e) => {
                setAutoSpeak(e.target.checked);
                if (!e.target.checked && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                  setActiveSpeechId(null);
                }
              }}
              className="w-3.5 h-3.5 text-saffron bg-gray-100 border-gray-300 rounded-lg focus:ring-saffron focus:ring-2 cursor-pointer"
            />
            <span className="font-bold text-gray-500 dark:text-gray-300">
              {language === 'HI' ? '🔊 आवाज स्वचालित बोलें' : '🔊 Auto-speak response'}
            </span>
          </label>

          {/* 🌐 Google Search Redirection Mode Toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={searchGoogleDirectly}
              onChange={(e) => setSearchGoogleDirectly(e.target.checked)}
              className="w-3.5 h-3.5 text-blue-500 bg-gray-100 border-gray-300 rounded-lg focus:ring-blue-500 focus:ring-2 cursor-pointer"
            />
            <div className="flex items-center gap-1 font-bold text-gray-500 dark:text-gray-300">
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>{language === 'HI' ? '🔍 गूगल रीडायरेक्ट' : '🔍 Google Redirect'}</span>
            </div>
          </label>
        </div>

        {/* Input Form Fields */}
        <form onSubmit={handleSend} className="relative flex items-center gap-2">
          {/* 🎤 Voice Input Speech-to-Text Button */}
          <button
            type="button"
            onClick={toggleListening}
            className={`p-3 rounded-xl transition-all cursor-pointer shrink-0 border relative ${
              isListening
                ? 'bg-red-500 text-white border-red-500 animate-pulse scale-105'
                : 'bg-gray-150 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light/40 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-dark'
            }`}
            title={language === 'HI' ? 'आवाज से टाइप करें' : 'Speech-to-Text Voice Type Input'}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            {isListening && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            )}
          </button>

          {/* Core Text Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                searchGoogleDirectly 
                  ? (language === 'HI' ? "गूगल पर सीधे खोजने के लिए टाइप करें..." : "Search query directly on Google...") 
                  : (language === 'HI' ? "ब्रह्म AI से संवत् तिथि, ज्ञान या नक्षत्र फल पूछें..." : "Ask Brahma AI about Samvat dates, philosophy...")
              }
              disabled={isLoading}
              className={`w-full pl-4 pr-10 py-3 rounded-xl bg-gray-150 dark:bg-navy-DEFAULT border text-sm text-navy-dark dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border-gray-200 dark:border-navy-light/40 focus:outline-none focus:ring-2 disabled:opacity-60 font-sans transition-all ${
                searchGoogleDirectly
                  ? 'focus:ring-blue-500 border-blue-300 dark:border-blue-900/40'
                  : 'focus:ring-saffron border-gray-200 dark:border-navy-light/40'
              }`}
            />
            
            {/* Context Indicator Emblem inside search bar */}
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-gray-500 flex items-center">
              {searchGoogleDirectly ? (
                <Search className="w-4 h-4 text-blue-500" />
              ) : (
                <Sparkles className="w-4 h-4 text-saffron" />
              )}
            </div>
          </div>

          {/* Submit Trigger Send Button */}
          <button 
            type="submit" 
            disabled={isLoading || input.trim() === ''} 
            className={`p-3 rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed text-white shrink-0 active:scale-95 flex items-center justify-center ${
              searchGoogleDirectly
                ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50'
                : 'bg-gradient-to-r from-saffron to-amber-500 hover:brightness-105 disabled:bg-gray-400'
            }`}
            title={language === 'HI' ? 'भेजें' : 'Send message'}
          >
            {searchGoogleDirectly ? <ExternalLink className="w-5 h-5" /> : ICONS.send}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BrahmaAI;
