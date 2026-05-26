import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import type { AppContextType, UserProfile } from '../types';
import { Phone, Check, ArrowRight, ShieldCheck, MessageCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface PhoneVerificationScreenProps {
  onVerificationSuccess: (phone: string) => void;
}

const PhoneVerificationScreen: React.FC<PhoneVerificationScreenProps> = ({ onVerificationSuccess }) => {
  const { language } = useContext(AppContext) as AppContextType;
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone'); // 'phone' or 'otp'
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';

  const LOCAL_TEXTS = {
    title: { EN: "Mobile Number Verification", HI: "मोबाइल नंबर सत्यापन" },
    subtitle: { 
      EN: "Secure your account with a one-time verification. Only verified bhaktas can access the Brahmanam sanctuary.", 
      HI: "एकल-समय सत्यापन के साथ अपने खाते को सुरक्षित करें। केवल सत्यापित भक्त ही ब्राह्मणम् में प्रवेश कर सकते हैं।" 
    },
    phoneLabel: { EN: "Enter Mobile Number", HI: "अपना मोबाइल नंबर दर्ज करें" },
    phonePlaceholder: { EN: "98765 43210", HI: "९८७६५ ४३२१०" },
    otpLabel: { EN: "Enter 4-Digit Verification Code", HI: "४-अंकों का सत्यापन कोड दर्ज करें" },
    otpPlaceholder: { EN: "••••", HI: "••••" },
    sendBtn: { EN: "Send Verification SMS", HI: "सत्यापन एसएमएस भेजें" },
    verifyBtn: { EN: "Verify & Enter App", HI: "सत्यापित करें और प्रवेश करें" },
    changeNumber: { EN: "Edit Number", HI: "नंबर बदलें" },
    resend: { EN: "Resend Code", HI: "कोड पुनः भेजें" },
    otpNotification: { EN: "Vedic SMS Gateway Simulation", HI: "वैदिक एसएमएस गेटवे सिमुलेशन" },
    otpAlert: { EN: "Celestial OTP code is successfully generated: ", HI: "दिव्य ओटीपी कोड सफलतापूर्वक भेजा गया है: " },
    errorInvalidPhone: { EN: "Please enter a valid 10-digit mobile number.", HI: "कृपया एक वैध १०-अंकीय मोबाइल नंबर दर्ज करें।" },
    errorInvalidOtp: { EN: "Incorrect verification code. Please request again or check your token.", HI: "गलत सत्यापन कोड। कृपया पुनः प्रयास करें।" },
    verifying: { EN: "Aligning connection...", HI: "संपर्क साधा जा रहा है..." },
    success: { EN: "Verification successful! Blessing account...", HI: "सत्यापन सफल! खाता आशीर्वादित किया जा रहा है..." }
  };

  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 10;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!validatePhone(phoneNumber)) {
      setErrorMessage(LOCAL_TEXTS.errorInvalidPhone[language]);
      return;
    }

    setIsSending(true);
    // Simulate web api send trigger
    setTimeout(() => {
      const code = String(Math.floor(1000 + Math.random() * 9000));
      setGeneratedOtp(code);
      setIsSending(false);
      setStep('otp');
      setSuccessMessage(`${LOCAL_TEXTS.otpAlert[language]} ${code}`);
    }, 1200);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (otpCode !== generatedOtp) {
      setErrorMessage(LOCAL_TEXTS.errorInvalidOtp[language]);
      return;
    }

    setIsSending(true);
    // Complete verification
    setTimeout(() => {
      setIsSending(false);
      onVerificationSuccess(phoneNumber);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-navy-dark dark:via-navy-DEFAULT dark:to-navy-light p-4 animate-fade-in text-navy-dark dark:text-gray-150">
      <div className="w-full max-w-md p-6 sm:p-8 space-y-6 bg-white/95 dark:bg-navy-light/95 backdrop-blur-md rounded-2xl shadow-2xl border border-saffron/10 dark:border-gold-DEFAULT/15 relative overflow-hidden">
        
        {/* Divine Arch Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-saffron via-gold-DEFAULT to-teal-DEFAULT" />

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
        </div>

        <div className="text-center space-y-2 border-t border-gray-200/50 dark:border-navy-light/40 pt-4">
          <h1 className={`text-3xl font-extrabold text-navy-dark dark:text-white tracking-tight ${currentFont}`}>
            {LOCAL_TEXTS.title[language]}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-350 px-2 leading-relaxed">
            {LOCAL_TEXTS.subtitle[language]}
          </p>
        </div>

        {/* Steps Forms */}
        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="user_phone_input" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                {LOCAL_TEXTS.phoneLabel[language]}
              </label>
              <div className="relative rounded-xl shadow-inner">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none select-none">
                  <span className="text-sm font-semibold tracking-wide text-gray-400 dark:text-gray-400 font-mono">
                    +91
                  </span>
                </div>
                <input
                  id="user_phone_input"
                  type="tel"
                  maxLength={10}
                  required
                  placeholder={LOCAL_TEXTS.phonePlaceholder[language]}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  className={`block w-full pl-14 pr-3.5 py-3 border border-gray-250 dark:border-navy-DEFAULT rounded-xl bg-gray-50/50 hover:bg-gray-100/60 dark:bg-navy-dark dark:hover:bg-navy-DEFAULT/30 text-navy-dark dark:text-white font-mono text-lg tracking-wider focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark transition-all duration-300 ${currentFont}`}
                />
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSending || phoneNumber.length < 10}
              className={`w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-md font-extrabold text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron dark:from-gold-dark dark:to-gold-DEFAULT disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform hover:scale-103 ${currentFont}`}
            >
              {isSending ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>{LOCAL_TEXTS.sendBtn[language]}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {/* Simulation Gateway Warning/Banner showing generated code */}
            {successMessage && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-1">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <MessageCircle className="w-4 h-4 text-emerald-500" />
                  <span>{LOCAL_TEXTS.otpNotification[language]}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {successMessage}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="user_otp_input" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                {LOCAL_TEXTS.otpLabel[language]}
              </label>
              <div className="relative">
                <input
                  id="user_otp_input"
                  type="text"
                  maxLength={4}
                  required
                  placeholder={LOCAL_TEXTS.otpPlaceholder[language]}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className={`block w-full py-3 border border-gray-250 dark:border-navy-DEFAULT rounded-xl text-center text-2xl font-black bg-gray-50/50 hover:bg-gray-100/60 dark:bg-navy-dark dark:hover:bg-navy-DEFAULT/30 text-navy-dark dark:text-white font-mono tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark transition-all duration-300 ${currentFont}`}
                />
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtpCode('');
                  setErrorMessage('');
                  setSuccessMessage('');
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl border border-gray-250 dark:border-navy-DEFAULT text-xs font-semibold text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-DEFAULT/30 cursor-pointer text-center ${currentFont}`}
              >
                {LOCAL_TEXTS.changeNumber[language]}
              </button>

              <button
                type="button"
                onClick={() => {
                  const retryCode = String(Math.floor(1000 + Math.random() * 9000));
                  setGeneratedOtp(retryCode);
                  setSuccessMessage(`${LOCAL_TEXTS.otpAlert[language]} ${retryCode}`);
                }}
                className={`flex-1 py-2.5 px-3 rounded-xl border border-saffron-light dark:border-gold-dark/40 text-xs font-bold text-saffron-dark dark:text-gold-light hover:bg-saffron-light/20 cursor-pointer text-center flex items-center justify-center gap-1.5 ${currentFont}`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{LOCAL_TEXTS.resend[language]}</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isSending || otpCode.length < 4}
              className={`w-full py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-md font-extrabold text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron dark:from-gold-dark dark:to-gold-DEFAULT disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform hover:scale-103 ${currentFont}`}
            >
              {isSending ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>{LOCAL_TEXTS.verifyBtn[language]}</span>
                </>
              )}
            </button>
          </form>
        )}
        
        {/* Security watermark */}
        <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 select-none font-mono">
          🔏 SECURE QUANTUM SHIELD &bull; VARANASI CLOUD CO.
        </p>
      </div>
    </div>
  );
};

export default PhoneVerificationScreen;
