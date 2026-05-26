import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../App';
import type { AppContextType, Campaign } from '../types';
import { TEXTS, CAMPAIGNS_DATA } from '../constants';
import { Share2, X, Clock, TrendingUp, Heart, Info, Plus, Lock, Key, Check } from 'lucide-react';

interface CampaignDetailModalProps {
  campaign: Campaign;
  onClose: () => void;
  onShare: (e: React.MouseEvent) => void;
  shareFeedback: string | null;
}

const CampaignDetailModal: React.FC<CampaignDetailModalProps> = ({ campaign, onClose, onShare, shareFeedback }) => {
  const { language } = useContext(AppContext) as AppContextType;
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';
  const progress = (campaign.current / campaign.goal) * 100;
  
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [joinFeedback, setJoinFeedback] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<number | null>(null);

  const localTexts = {
    detailsTitle: { EN: "Campaign Insights", HI: "अभियान विहंगम" },
    aboutCampaign: { EN: "About this Campaign", HI: "इस अभियान के बारे में" },
    recentActivity: { EN: "Recent Contributions & Updates", HI: "हाल ही के योगदान और अपडेट" },
    closeBtn: { EN: "Close Details", HI: "विवरण बंद करें" },
    reachedOf: { EN: "funded of", HI: "प्राप्त" },
  };

  React.useEffect(() => {
    // Animate the progress bar width after modal mounts
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 150);
    return () => clearTimeout(timer);
  }, [progress]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleJoinInModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    const successMsg = language === 'HI' 
      ? 'इस अभियान से सफलतापूर्वक जुड़ गए हैं! आपके समर्थन के लिए धन्यवाद।' 
      : 'Successfully registered support! Thank you for backing this campaign.';
    setJoinFeedback(successMsg);
    setTimeout(() => {
      setJoinFeedback(null);
    }, 4500);
  };

  const handleTierSelect = (amount: number) => {
    setSelectedTier(amount);
    const successMsg = language === 'HI'
      ? `₹${amount.toLocaleString()} का योगदान चुनने के लिए धन्यवाद! आपका समर्थन पंजीकृत हो गया है।`
      : `Thank you for choosing a ₹${amount.toLocaleString()} contribution! Your support of this level has been registered.`;
    setJoinFeedback(successMsg);
    setTimeout(() => {
      setJoinFeedback(null);
    }, 4500);
  };

  const activeFeedback = shareFeedback || joinFeedback;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-navy-dark w-full max-w-lg rounded-2xl shadow-2xl border border-saffron/20 overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-saffron to-saffron-dark text-white flex justify-between items-center shrink-0">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase tracking-wider text-saffron-light/90 font-bold font-mono">
              {localTexts.detailsTitle[language]}
            </span>
            <h2 className={`text-lg sm:text-xl font-bold ${currentFont}`}>{campaign.title[language]}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Progress Section */}
          <div className="bg-gray-50 dark:bg-navy-light/40 p-4 rounded-xl space-y-3 border border-gray-100 dark:border-navy-light/80">
            <div className="flex items-center gap-2 text-saffron-dark dark:text-gold-light">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wide font-mono">
                {progress >= 100 ? (language === 'HI' ? 'पूर्ण' : 'Succeeded') : (language === 'HI' ? 'प्रगति पर' : 'Active')}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 dark:bg-navy-DEFAULT rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-saffron to-gold-DEFAULT h-3 rounded-full transition-all duration-[1200ms] ease-out" 
                style={{ width: `${Math.min(animatedProgress, 100)}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-baseline">
              <div>
                <span className="text-gray-400 dark:text-gray-500 block text-[10px] uppercase font-mono">{TEXTS.raised[language]}</span>
                <span className="text-base sm:text-lg font-bold text-navy-dark dark:text-white">₹{campaign.current.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-400 dark:text-gray-500 block text-[10px] uppercase font-mono">{TEXTS.goal[language]}</span>
                <span className="text-base sm:text-lg font-bold text-gray-700 dark:text-gray-200">₹{campaign.goal.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200/50 dark:border-navy-DEFAULT/50 text-[11px] text-gray-500 dark:text-gray-400 flex justify-between font-mono">
              <span>{Math.round(animatedProgress)}% {localTexts.reachedOf[language]}</span>
              <span>₹{campaign.goal.toLocaleString()} {TEXTS.goal[language]}</span>
            </div>
          </div>

          {/* Recommended Contribution Tiers */}
          <div className="space-y-3">
            <h3 className={`text-sm font-semibold tracking-wide text-saffron-dark dark:text-gold-light border-b pb-1 border-gray-100 dark:border-navy-light/60 ${currentFont}`}>
              {language === 'HI' ? 'अनुशंसित योगदान राशि चुनें' : 'Recommended Contribution Tiers'}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[500, 1000, 5000].map((amount) => {
                const isSelected = selectedTier === amount;
                return (
                  <button
                    key={amount}
                    onClick={() => handleTierSelect(amount)}
                    className={`py-3 px-2 rounded-xl border text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      isSelected
                        ? 'border-saffron bg-saffron/10 text-saffron-dark dark:border-gold-DEFAULT dark:bg-gold-DEFAULT/10 dark:text-gold-light shadow-md scale-[1.03]'
                        : 'border-gray-200 dark:border-navy-DEFAULT bg-white dark:bg-navy-light hover:border-saffron/40 dark:hover:border-gold-DEFAULT/40 text-gray-700 dark:text-gray-200'
                    }`}
                  >
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono font-bold leading-none">
                      {language === 'HI' ? 'विकल्प' : 'Tier'}
                    </span>
                    <span className="text-sm sm:text-base font-extrabold tracking-tight">
                      ₹{amount.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Scan & Donate (Dynamic UPI QR Code Generator) */}
          <div className="bg-orange-50/50 dark:bg-navy-light/10 p-5 rounded-2xl border border-saffron/15 dark:border-gold-DEFAULT/15 space-y-4">
            <h3 className={`text-sm font-bold tracking-wide text-saffron-dark dark:text-gold-light border-b pb-1.5 border-orange-100 dark:border-navy-light/60 flex items-center justify-between ${currentFont}`}>
              <span>{language === 'HI' ? 'त्वरित क्यूआर दान' : 'Quick Scan & Donate'}</span>
              <span className="text-[10px] uppercase tracking-wider font-mono bg-saffron/10 text-saffron dark:bg-gold-DEFAULT/10 dark:text-gold-light px-2 py-0.5 rounded-full font-bold">
                UPI Enabled
              </span>
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center sm:justify-start">
              {/* QR Code Frame with corners */}
              <div className="relative p-2 bg-white rounded-xl shadow-inner border border-gray-100 flex items-center justify-center shrink-0">
                <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-saffron rounded-tl-md" />
                <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-saffron rounded-tr-md" />
                <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-saffron rounded-bl-md" />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-saffron rounded-br-md" />
                
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
                    `upi://pay?pa=bhawanadaley@sbi&pn=Bhawana%20Daley&am=${selectedTier || 1000}&cu=INR&tn=${encodeURIComponent(campaign.title.EN.substring(0, 20))}`
                  )}`}
                  alt="Dynamic UPI QR Code"
                  className="w-[145px] h-[145px] object-contain rounded"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Description & Interactive Custom Input */}
              <div className="space-y-3 flex-1 text-center sm:text-left">
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'अपने पसंदीदा भुगतान ऐप (जैसे Google Pay, PhonePe, Paytm, या BHIM) से इस क्यूआर कोड को स्कैन करके सीधे दान करें।'
                    : 'Scan this secure QR code using any UPI-enabled payment app (Google Pay, PhonePe, Paytm, or BHIM) to contribute instantly.'}
                </p>
                
                {/* Active Selection Indicator */}
                <div className="p-2.5 bg-white dark:bg-navy-DEFAULT/60 rounded-xl border border-gray-100 dark:border-navy-light/40 flex justify-between items-center text-xs">
                  <div className="text-left font-sans">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 block leading-tight">
                      {language === 'HI' ? 'योगदान राशि' : 'Contribution Value'}
                    </span>
                    <span className="font-extrabold text-navy-dark dark:text-gold-light text-sm">
                      ₹{(selectedTier || 1000).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right font-sans">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 block leading-tight">
                      {language === 'HI' ? 'भुगतान पता' : 'UPI Target Address'}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-gray-650 dark:text-gray-300">
                      bhawanadaley@sbi
                    </span>
                  </div>
                </div>

                {/* Custom input box */}
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                    {language === 'HI' ? 'या अपनी राशि दर्ज करें:' : 'Or enter custom amount:'}
                  </span>
                  <div className="relative flex items-center">
                    <span className="absolute left-2.5 text-xs text-gray-400 font-bold">₹</span>
                    <input
                      type="number"
                      min="10"
                      max="100000"
                      placeholder="1000"
                      value={selectedTier || ''}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setSelectedTier(isNaN(val) ? null : val);
                      }}
                      className="w-24 pl-5 pr-2 py-1 text-xs text-left border rounded bg-white dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light/80 text-gray-800 dark:text-gray-200 focus:border-saffron dark:focus:border-gold-DEFAULT outline-none font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Long Description */}
          {campaign.description && (
            <div className="space-y-2">
              <h3 className={`text-sm font-semibold tracking-wide text-saffron-dark dark:text-gold-light border-b pb-1 border-gray-100 dark:border-navy-light/60 ${currentFont}`}>
                {localTexts.aboutCampaign[language]}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {campaign.description[language]}
              </p>
            </div>
          )}

          {/* Recent Activity Timeline */}
          {campaign.recentActivity && campaign.recentActivity.length > 0 && (
            <div className="space-y-3">
              <h3 className={`text-sm font-semibold tracking-wide text-saffron-dark dark:text-gold-light border-b pb-1 border-gray-100 dark:border-navy-light/60 ${currentFont}`}>
                {localTexts.recentActivity[language]}
              </h3>
              
              <div className="relative pl-4 border-l-2 border-saffron/30 dark:border-gold-dark/30 space-y-4 py-1">
                {campaign.recentActivity.map((act) => (
                  <div key={act.id} className="relative space-y-0.5">
                    {/* Circle Node */}
                    <span className="absolute -left-[22px] top-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-saffron dark:bg-gold-dark ring-4 ring-white dark:ring-navy-dark" />
                    
                    <div className="flex justify-between items-baseline gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-sm font-medium text-gray-800 dark:text-gray-200 ${currentFont}`}>
                          {act.user[language]}
                        </span>
                        {act.amount && (campaign.id === 2 ? act.amount >= 30 : act.amount >= 30000) && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-500/20">
                            ★ {language === 'HI' ? 'शीर्ष दाता' : 'Top Donor'}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        {act.time[language]}
                      </span>
                    </div>

                    <p className={`text-xs text-gray-500 dark:text-gray-400 ${currentFont}`}>
                      {act.actionText[language]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 dark:bg-navy-light/20 border-t border-gray-100 dark:border-navy-light shrink-0 flex items-center justify-between gap-3 relative">
          <button 
            onClick={onClose}
            className={`py-1.5 px-3 border border-gray-300 dark:border-navy-DEFAULT rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-navy-light transition-colors cursor-pointer ${currentFont}`}
          >
            {localTexts.closeBtn[language]}
          </button>

          <div className="flex gap-2">
            <button 
              onClick={onShare}
              className={`py-1.5 px-3 border border-gray-300 dark:border-navy-DEFAULT rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-light transition-colors flex items-center gap-1.5 cursor-pointer ${currentFont}`}
            >
              <Share2 className="w-3.5 h-3.5 text-saffron dark:text-gold-DEFAULT" />
              <span>{TEXTS.share[language]}</span>
            </button>
            <button 
              onClick={handleJoinInModal}
              className={`py-1.5 px-3.5 rounded-lg text-xs font-semibold text-white bg-saffron hover:bg-saffron-dark dark:bg-gold-dark dark:hover:bg-gold-DEFAULT transition-colors shadow-sm flex items-center gap-1 cursor-pointer ${currentFont}`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{TEXTS.joinCampaign[language]}</span>
            </button>
          </div>

          {activeFeedback && (
            <div className="absolute inset-x-0 bottom-full bg-teal text-white text-xs py-2 px-3 text-center transition-all animate-fade-in flex items-center justify-center shadow-lg font-medium">
              <span>{activeFeedback}</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

const CampaignCard: React.FC<{ campaign: Campaign; onDetailsRequest: () => void }> = ({ campaign, onDetailsRequest }) => {
  const { language } = useContext(AppContext) as AppContextType;
  const [feedback, setFeedback] = useState<{ text: string; isSuccess: boolean } | null>(null);
  const progress = (campaign.current / campaign.goal) * 100;
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';

  const handleJoin = (e: React.MouseEvent) => {
    e.stopPropagation();
    const successMsg = language === 'HI'
      ? 'इस अभियान से सफलतापूर्वक जुड़ गए हैं! आपके समर्थन के लिए धन्यवाद।'
      : 'Successfully registered support! Thank you for backing this campaign.';
    setFeedback({ text: successMsg, isSuccess: true });
    setTimeout(() => {
      setFeedback(prev => prev?.text === successMsg ? null : prev);
    }, 4000);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    const shareTitle = campaign.title[language];
    const shareText = language === 'HI'
      ? `अभियान का समर्थन करें: ${shareTitle}। लक्ष्य: ${campaign.goal.toLocaleString()} | जुटाया: ${campaign.current.toLocaleString()}। आइए साथ मिलें!`
      : `Support the campaign: ${shareTitle}. Goal: ${campaign.goal.toLocaleString()} | Raised: ${campaign.current.toLocaleString()}. Join us near Brahmanam!`;
    const shareUrl = window.location.origin || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        const msg = language === 'HI' ? 'साझा किया गया!' : 'Shared successfully!';
        setFeedback({ text: msg, isSuccess: true });
        setTimeout(() => {
          setFeedback(prev => prev?.text === msg ? null : prev);
        }, 4000);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          console.log('Share aborted by user');
        } else {
          console.warn('Web Share failed, trying clipboard fallback:', error);
          fallbackToClipboard(shareText, shareUrl);
        }
      }
    } else {
      fallbackToClipboard(shareText, shareUrl);
    }
  };

  const fallbackToClipboard = (text: string, url: string) => {
    const fullShareString = `${text}\n${url}`;
    navigator.clipboard.writeText(fullShareString)
      .then(() => {
        const msg = TEXTS.copiedtext[language];
        setFeedback({ text: msg, isSuccess: true });
        setTimeout(() => {
          setFeedback(prev => prev?.text === msg ? null : prev);
        }, 4000);
      })
      .catch((err) => {
        console.error('Could not copy text: ', err);
        const msg = language === 'HI' ? 'कॉपी करने में विफल' : 'Copy failed';
        setFeedback({ text: msg, isSuccess: false });
        setTimeout(() => {
          setFeedback(prev => prev?.text === msg ? null : prev);
        }, 4000);
      });
  };
  
  return (
    <div 
      onClick={onDetailsRequest}
      className="bg-white dark:bg-navy-light rounded-xl shadow-md hover:shadow-xl p-5 space-y-3 relative overflow-hidden transition-all duration-300 border border-transparent hover:border-saffron/20 dark:hover:border-gold-DEFAULT/10 cursor-pointer group"
    >
      <div className="flex justify-between items-start">
        <h3 className={`text-base sm:text-lg font-bold text-saffron-dark dark:text-gold-light group-hover:text-saffron transition-colors pr-4 ${currentFont}`}>
          {campaign.title[language]}
        </h3>
        <span className="text-[10px] sm:text-xs font-semibold text-saffron dark:text-gold-DEFAULT opacity-85 group-hover:opacity-100 flex items-center gap-1 shrink-0 font-mono transition-opacity">
          <Info className="w-3.5 h-3.5" />
          <span>{language === 'HI' ? 'विवरण' : 'Details'} &raquo;</span>
        </span>
      </div>
      
      <div className="w-full bg-gray-200 dark:bg-navy-DEFAULT rounded-full h-2.5">
        <div 
          className="bg-gradient-to-r from-saffron to-gold-DEFAULT h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${Math.min(progress, 100)}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-300">
        <p><span className="font-semibold">{TEXTS.raised[language]}:</span> ₹{campaign.current.toLocaleString()}</p>
        <p><span className="font-semibold">{TEXTS.goal[language]}:</span> ₹{campaign.goal.toLocaleString()}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-2 pt-1 border-t border-gray-100/50 dark:border-navy-DEFAULT/50">
        <button 
          onClick={handleJoin}
          className={`py-1.5 px-3 border border-transparent rounded-lg shadow-sm text-xs font-semibold text-white bg-saffron hover:bg-saffron-dark dark:bg-gold-dark dark:hover:bg-gold-DEFAULT transition-colors cursor-pointer ${currentFont}`}
        >
          {TEXTS.joinCampaign[language]}
        </button>
        <button 
          onClick={handleShare}
          className={`py-1.5 px-3 border border-gray-300 dark:border-navy-DEFAULT rounded-lg shadow-sm text-xs font-semibold text-gray-700 dark:text-gray-200 bg-white dark:bg-navy-DEFAULT hover:bg-gray-50 dark:hover:bg-navy-light transition-colors flex items-center justify-center gap-2 cursor-pointer ${currentFont}`}
        >
          <Share2 className="w-3.5 h-3.5 text-saffron dark:text-gold-DEFAULT" />
          <span>{TEXTS.share[language]}</span>
        </button>
      </div>

      {feedback && (
        <div className={`absolute inset-x-0 bottom-0 py-2 px-3 text-center transition-all animate-fade-in flex items-center justify-center z-10 text-[11px] sm:text-xs font-semibold ${
          feedback.isSuccess 
            ? 'bg-teal text-white' 
            : 'bg-red-500 text-white'
        }`}>
          <span>{feedback.text}</span>
        </div>
      )}
    </div>
  );
};

const Campaigns: React.FC = () => {
  const { language } = useContext(AppContext) as AppContextType;
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [globalShareFeedback, setGlobalShareFeedback] = useState<string | null>(null);

  // States for user campaign storage
  const [userCampaigns, setUserCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modals visibility states
  const [showPasskeyModal, setShowPasskeyModal] = useState<boolean>(false);
  const [showFormModal, setShowFormModal] = useState<boolean>(false);

  // Form input states
  const [passkeyInput, setPasskeyInput] = useState<string>('');
  const [passkeyError, setPasskeyError] = useState<string | null>(null);

  const [titleEn, setTitleEn] = useState<string>('');
  const [titleHi, setTitleHi] = useState<string>('');
  const [goal, setGoal] = useState<string>('');
  const [descriptionEn, setDescriptionEn] = useState<string>('');
  const [descriptionHi, setDescriptionHi] = useState<string>('');
  const [isPosting, setIsPosting] = useState<boolean>(false);
  const [postError, setPostError] = useState<string | null>(null);

  useEffect(() => {
    fetchUserCampaigns();
  }, []);

  const fetchUserCampaigns = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/campaigns');
      if (res.ok) {
        const data = await res.json();
        setUserCampaigns(data);
      }
    } catch (err) {
      console.error("Failed to load user campaigns from server", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyPasskey = (e: React.FormEvent) => {
    e.preventDefault();
    if (passkeyInput === '6769071') {
      setPasskeyError(null);
      setPasskeyInput('');
      setShowPasskeyModal(false);
      setShowFormModal(true); // Open actual creation form
    } else {
      setPasskeyError(
        language === 'HI' 
          ? 'गलत पिन कोड! कृपया पुनः प्रयास करें।' 
          : 'Incorrect Passkey! Please try again.'
      );
    }
  };

  const handlePostCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn || !titleHi || !goal) {
      setPostError(language === 'HI' ? "कृपया सभी आवश्यक फ़ील्ड भरें।" : "Please fill in all required fields.");
      return;
    }

    setIsPosting(true);
    setPostError(null);

    const payload = {
      title: {
        EN: titleEn,
        HI: titleHi
      },
      goal: Number(goal),
      current: 0,
      description: {
        EN: descriptionEn || titleEn,
        HI: descriptionHi || titleHi
      },
      recentActivity: [
        {
          id: `act_${Date.now()}`,
          time: { EN: "Just now", HI: "अभी-अभी" },
          user: { EN: "Community Sponsor", HI: "समुदायात्मक प्रायोजक" },
          actionText: { EN: "Launched this campaign and invited wisdom patrons.", HI: "इस अभियान की शुरुआत कर संरक्षक महाशयों को आमंत्रित किया।" }
        }
      ]
    };

    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        // Success
        await fetchUserCampaigns();
        
        // Clear forms
        setTitleEn('');
        setTitleHi('');
        setGoal('');
        setDescriptionEn('');
        setDescriptionHi('');
        setShowFormModal(false);

        // Feedback
        alert(language === 'HI' ? "बधाई हो! आपका अभियान सफलतापूर्वक प्रकाशित कर दिया गया है।" : "Congratulations! Your campaign has been successfully published.");
      } else {
        const errorData = await res.json();
        setPostError(errorData.error || "Failed to post campaign");
      }
    } catch (err) {
      console.error("Campaign uploading error:", err);
      setPostError(language === 'HI' ? "सर्वर त्रुटि" : "Server communication error");
    } finally {
      setIsPosting(false);
    }
  };

  const fallbackToClipboard = (text: string, url: string) => {
    const fullShareString = `${text}\n${url}`;
    navigator.clipboard.writeText(fullShareString)
      .then(() => {
        setGlobalShareFeedback(TEXTS.copiedtext[language]);
        setTimeout(() => setGlobalShareFeedback(null), 3500);
      })
      .catch((err) => {
        console.error('Could not copy text: ', err);
        setGlobalShareFeedback(language === 'HI' ? 'कॉपी करने में विफल' : 'Copy failed');
        setTimeout(() => setGlobalShareFeedback(null), 3500);
      });
  };

  const handleModalShare = async (e: React.MouseEvent, campaign: Campaign) => {
    e.stopPropagation();
    const shareTitle = campaign.title[language];
    const shareText = language === 'HI'
      ? `अभियान का समर्थन करें: ${shareTitle}। लक्ष्य: ${campaign.goal.toLocaleString()} | जुटाया: ${campaign.current.toLocaleString()}। आइए साथ मिलें!`
      : `Support the campaign: ${shareTitle}. Goal: ${campaign.goal.toLocaleString()} | Raised: ${campaign.current.toLocaleString()}. Join us near Brahmanam!`;
    const shareUrl = window.location.origin || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        setGlobalShareFeedback(language === 'HI' ? 'साझा किया गया!' : 'Shared successfully!');
        setTimeout(() => setGlobalShareFeedback(null), 3500);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          console.log('Share aborted by user');
        } else {
          console.warn('Web Share failed, trying clipboard fallback:', error);
          fallbackToClipboard(shareText, shareUrl);
        }
      }
    } else {
      fallbackToClipboard(shareText, shareUrl);
    }
  };

  // Combine Hardcoded CAMPAIGNS_DATA + User added campaigns
  const allCampaigns = [...CAMPAIGNS_DATA, ...userCampaigns];

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <header className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto border-b border-gray-150 dark:border-navy-DEFAULT pb-5">
        <div className="text-center sm:text-left">
          <h1 className={`text-2xl sm:text-3xl font-bold text-navy-dark dark:text-white ${currentFont}`}>{TEXTS.campaigns[language]}</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {language === 'HI'
              ? "पावन परियोजनाओं व धार्मिक अभियानों के लिए अपना सहयोग दें।"
              : "Contribute to sacred tasks & dynamic Vedic developmental community campaigns."}
          </p>
        </div>

        {/* Add Campaign Action Button */}
        <button
          onClick={() => setShowPasskeyModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron-dark/95 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 transition-all transform hover:scale-102 self-center active:scale-98"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'HI' ? "नया अभियान शुरू करें" : "Add Campaign"}</span>
        </button>
      </header>

      <div className="space-y-4 max-w-2xl mx-auto">
        {allCampaigns.map(campaign => (
          <CampaignCard 
            key={campaign.id} 
            campaign={campaign} 
            onDetailsRequest={() => setSelectedCampaign(campaign)}
          />
        ))}

        {allCampaigns.length === 0 && !isLoading && (
          <div className="text-center p-12 text-gray-400 border border-dashed border-gray-200 dark:border-navy-DEFAULT rounded-2xl">
            {language === 'HI' ? "कोई अभियान उपलब्ध नहीं है।" : "No campaigns currently live."}
          </div>
        )}
      </div>

      {selectedCampaign && (
        <CampaignDetailModal 
          campaign={selectedCampaign} 
          onClose={() => setSelectedCampaign(null)} 
          onShare={(e) => handleModalShare(e, selectedCampaign)}
          shareFeedback={globalShareFeedback}
        />
      )}

      {/* 🔐 PASSKEY VERIFICATION DIALOG */}
      {showPasskeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-navy-dark w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-saffron/20 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-saffron-dark dark:text-gold-light">
                <Lock className="w-5 h-5" />
                <h3 className={`text-lg font-bold ${currentFont}`}>
                  {language === 'HI' ? "सुरक्षा सत्यापन" : "Security Verification"}
                </h3>
              </div>
              <button 
                onClick={() => { setShowPasskeyModal(false); setPasskeyInput(''); setPasskeyError(null); }}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              {language === 'HI'
                ? "नया अभियान पोस्ट करने के लिए कृपया ७-अंकों का प्राधिकृत पासकोड दर्ज करें।"
                : "To post a community campaign, please verify using your 7-digit administrative passkey."}
            </p>

            <form onSubmit={handleVerifyPasskey} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 block font-sans">
                  {language === 'HI' ? "पासकोड (Passkey)" : "Enter 7-Digit Passkey"}
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    maxLength={7}
                    placeholder="•••••••"
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-9 pr-4 py-2 text-center text-sm font-bold tracking-widest border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-900 dark:text-white outline-none focus:border-saffron"
                    autoFocus
                  />
                </div>
                {passkeyError && (
                  <p className="text-red-500 text-xs font-semibold pt-1 animate-pulse">{passkeyError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-saffron dark:bg-gold-dark hover:bg-saffron-dark text-white rounded-xl text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                {language === 'HI' ? "सत्यापित करें" : "Verify & Continue"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 📝 NEW CAMPAIGN CREATION FORM MODAL */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-navy-dark w-full max-w-lg rounded-3xl shadow-2xl border border-saffron/20 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-4 bg-gradient-to-r from-saffron to-saffron-dark text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-white" />
                <h2 className={`text-lg font-bold ${currentFont}`}>
                  {language === 'HI' ? "नवीन अभियान का प्रकाशन" : "Publish New Campaign"}
                </h2>
              </div>
              <button 
                onClick={() => setShowFormModal(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-all text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handlePostCampaign} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {postError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 text-red-650 dark:text-red-400 text-xs font-semibold rounded-xl leading-relaxed">
                  ⚠️ {postError}
                </div>
              )}

              {/* Title En */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
                  Campaign Title (English) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Help rebuild sacred Gomata shelter"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                  required
                />
              </div>

              {/* Title Hi */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block font-hindi">
                  अभियान का शीर्षक (हिन्दी) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="जैसे: गौशाला जीर्णोद्धार हेतु सेवा सहयोग"
                  value={titleHi}
                  onChange={(e) => setTitleHi(e.target.value)}
                  className="w-full p-2.5 text-xs font-hindi border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                  required
                />
              </div>

              {/* Funding Goal */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
                  Funding Goal (₹ INR) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-gray-400 font-bold">₹</span>
                  <input
                    type="number"
                    min="100"
                    placeholder="250000"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full pl-7 pr-3 py-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none font-bold"
                    required
                  />
                </div>
              </div>

              {/* Description En */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
                  Description of Campaign (English)
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail the noble purpose, contact coordinates, samiti registration, etc."
                  value={descriptionEn}
                  onChange={(e) => setDescriptionEn(e.target.value)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none leading-relaxed"
                />
              </div>

              {/* Description Hi */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block font-hindi">
                  अभियान का विवरण (हिन्दी)
                </label>
                <textarea
                  rows={3}
                  placeholder="इस पवित्र और परोपकारी कार्य के विवरण, स्थान, संपर्क विवरण आदि को लिखिए।"
                  value={descriptionHi}
                  onChange={(e) => setDescriptionHi(e.target.value)}
                  className="w-full p-2.5 text-xs font-hindi border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none leading-relaxed"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-navy-DEFAULT/45">
                <button
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="flex-1 py-2 text-xs font-bold bg-gray-100 dark:bg-navy-DEFAULT text-gray-500 dark:text-gray-300 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer text-center"
                >
                  {language === 'HI' ? "रद्द करें" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isPosting}
                  className="flex-1 py-2 text-xs font-bold bg-saffron dark:bg-gold-dark hover:bg-saffron-dark text-white rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isPosting ? (
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span>{language === 'HI' ? "अभियान प्रकाशित करें" : "Publish"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Campaigns;
