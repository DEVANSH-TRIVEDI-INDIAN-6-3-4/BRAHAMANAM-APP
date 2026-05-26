import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import type { AppContextType, UserProfile } from '../types';
import { Language } from '../types';
import { TEXTS, AVATAR_OPTIONS } from '../constants';
import PhotoCaptureAndUpload from './PhotoCaptureAndUpload';

interface LoginScreenProps {
  onProfileCreate: (profile: UserProfile) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onProfileCreate }) => {
  const { language, setLanguage } = useContext(AppContext) as AppContextType;
  const [profile, setProfile] = useState<Partial<UserProfile>>({ 
    gender: 'Male', 
    about: '', 
    preferredLanguage: language,
    dob: '' 
  });
  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({});

  const currentFont = language === Language.HI ? 'font-hindi' : 'font-serif';

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof UserProfile, string>> = {};
    if (!profile.avatar && !profile.userPhoto) newErrors.avatar = TEXTS.avatarRequired[language];
    if (!profile.name?.trim()) newErrors.name = TEXTS.fieldRequired[language];
    if (!profile.city?.trim()) newErrors.city = TEXTS.fieldRequired[language];
    if (!profile.dob?.trim()) {
      newErrors.dob = TEXTS.fieldRequired[language];
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateAge = (dobString?: string): number | undefined => {
    if (!dobString) return undefined;
    const dobDate = new Date(dobString);
    const today = new Date();
    let ageDecimal = today.getFullYear() - dobDate.getFullYear();
    const m = today.getMonth() - dobDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
      ageDecimal--;
    }
    return ageDecimal >= 0 ? ageDecimal : undefined;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const finalProfile = { ...profile };
      if (finalProfile.userPhoto && !finalProfile.avatar) {
        finalProfile.avatar = '📸';
      }
      if (finalProfile.dob) {
        finalProfile.age = calculateAge(finalProfile.dob);
      }
      onProfileCreate(finalProfile as UserProfile);
    }
  };

  const handleChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setProfile(prev => ({ ...prev, preferredLanguage: lang }));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-saffron-light via-white to-teal-light dark:from-navy-dark dark:via-navy-DEFAULT dark:to-teal-dark p-4 font-sans text-navy-dark dark:text-gray-150">
      <div className="w-full max-w-lg p-6 sm:p-8 space-y-6 bg-white/80 dark:bg-navy-light/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-saffron/20 dark:border-gold-DEFAULT/15">
        
        {/* Divine Parashurama Devotional Logo */}
        <div className="flex flex-col items-center space-y-3">
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-b from-amber-500 to-saffron p-1 shadow-2xl border-2 border-saffron animate-pulse">
            <img 
              src="/src/assets/images/parashurama_logo_1779468528064.png"
              alt="Lord Parashurama Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="text-center">
            <h1 className={`text-3xl font-black text-navy-dark dark:text-white tracking-wide ${currentFont}`}>
              {language === Language.HI ? 'ब्राह्मणम्' : 'Brahmanam'}
            </h1>
            <p className="text-[10px] text-saffron-dark dark:text-gold-light tracking-widest font-extrabold uppercase mt-1">
              {language === Language.HI ? 'यत्र ज्ञानं देवत्वेन सह मिलति' : 'Where Wisdom Meets Divinity'}
            </p>
          </div>
        </div>

        <div className="text-center space-y-1.5 border-t border-gray-200/50 dark:border-navy-light/40 pt-4">
          <h2 className={`text-xl font-bold text-navy-dark dark:text-white ${currentFont}`}>
            {TEXTS.createProfile[language]}
          </h2>
          <p className="text-[11px] text-gray-550 dark:text-gold-light/80 max-w-sm mx-auto leading-relaxed font-medium">
            {language === Language.HI 
              ? "✨ हम आपकी आयु, लिंग, स्थान और भाषा के अनुसार चुनिंदा वैदिक अनुष्ठान, समुदाय कार्यक्रम और क्षेत्रीय आध्यात्मिक ज्ञान प्रवृत्तियाँ सुझाएंगे।"
              : "✨ We use your age, gender, location, and language to dynamically recommend tailored Vedic content, community activities, and rituals."}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Selection */}
          <div className="space-y-3">
            <label className={`block text-md font-bold text-gray-700 dark:text-gray-200 ${currentFont}`}>
              {TEXTS.chooseAvatar[language]}
            </label>
            <div className="grid grid-cols-5 gap-2">
              {AVATAR_OPTIONS.map(avatar => (
                <button
                  type="button"
                  key={avatar}
                  onClick={() => {
                    handleChange('avatar', avatar);
                    setProfile(prev => ({ ...prev, userPhoto: undefined })); // Clear custom photo if emoji is picked
                  }}
                  className={`text-3xl p-2 rounded-lg transition-all duration-200 ${profile.avatar === avatar && !profile.userPhoto ? 'bg-saffron-dark/80 dark:bg-gold-dark/80 ring-2 ring-saffron-dark dark:ring-gold-light' : 'bg-gray-200 dark:bg-navy-DEFAULT hover:bg-gray-300 dark:hover:bg-navy-dark'}`}
                >
                  {avatar}
                </button>
              ))}
            </div>

            {/* Custom Photo Upload Frame */}
            <PhotoCaptureAndUpload
              language={language === Language.HI ? 'HI' : 'EN'}
              initialPhoto={profile.userPhoto}
              onPhotoChange={(photoUrl) => {
                setProfile(prev => ({ ...prev, userPhoto: photoUrl, avatar: '📸' }));
                if (errors.avatar) {
                  setErrors(prev => {
                    const next = { ...prev };
                    delete next.avatar;
                    return next;
                  });
                }
              }}
              onPhotoClear={() => {
                setProfile(prev => ({ ...prev, userPhoto: undefined, avatar: undefined }));
              }}
            />

            {errors.avatar && <p className="text-red-500 text-sm mt-1">{errors.avatar}</p>}
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="full-name" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
              {TEXTS.fullName[language]}
            </label>
            <input 
              id="full-name" 
              type="text" 
              placeholder={language === Language.HI ? "अपना पूरा नाम दर्ज करें" : "Enter your full name"}
              onChange={e => handleChange('name', e.target.value)} 
              className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-navy-DEFAULT border border-gray-350 dark:border-navy-light rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm ${currentFont}`} 
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* New Grid Row for Age & Preferred Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Preferred Language Input */}
            <div>
              <label htmlFor="preferred-language" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
                {language === Language.HI ? 'पसंदीदा भाषा' : 'Preferred Language'}
              </label>
              <select 
                id="preferred-language" 
                value={profile.preferredLanguage} 
                onChange={e => handleLanguageChange(e.target.value as Language)} 
                className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-navy-light focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm rounded-md bg-white dark:bg-navy-DEFAULT ${currentFont}`}
              >
                <option value={Language.EN}>English</option>
                <option value={Language.HI}>Hindi (हिन्दी)</option>
              </select>
            </div>

            {/* Date of Birth Input */}
            <div>
              <label htmlFor="dob" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
                {language === Language.HI ? 'जन्मतिथि / आयु' : 'Date of Birth / Age'}
              </label>
              <input 
                id="dob" 
                type="date" 
                max={new Date().toISOString().split('T')[0]}
                onChange={e => handleChange('dob', e.target.value)} 
                className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-navy-DEFAULT border border-gray-350 dark:border-navy-light rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm ${currentFont}`} 
              />
              {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
            </div>
          </div>

          {/* Gender and Location (City/Region) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Gender Selection */}
            <div>
              <label htmlFor="gender" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
                {TEXTS.gender[language]}
              </label>
              <select 
                id="gender" 
                value={profile.gender} 
                onChange={e => handleChange('gender', e.target.value as UserProfile['gender'])} 
                className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-navy-light focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm rounded-md bg-white dark:bg-navy-DEFAULT ${currentFont}`}
              >
                <option value="Male">{TEXTS.male[language]}</option>
                <option value="Female">{TEXTS.female[language]}</option>
                <option value="Other">{TEXTS.other[language]}</option>
                <option value="Prefer not to say">{TEXTS.preferNotToSay[language]}</option>
              </select>
            </div>

            {/* Location (City/Region) Input */}
            <div>
              <label htmlFor="city" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
                {language === Language.HI ? 'स्थान (शहर / क्षेत्र)' : 'Location (City/Region)'}
              </label>
              <input 
                id="city" 
                type="text" 
                placeholder={language === Language.HI ? "उदा. प्रयागराज, उत्तर प्रदेश" : "e.g., Prayagraj, UP"}
                onChange={e => handleChange('city', e.target.value)} 
                className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-navy-DEFAULT border border-gray-350 dark:border-navy-light rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm ${currentFont}`} 
              />
              {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
            </div>
          </div>

          {/* About You */}
          <div>
            <label htmlFor="about" className={`block text-md font-medium text-gray-700 dark:text-gray-200 ${currentFont}`}>
              {TEXTS.aboutYou[language]}
            </label>
            <textarea 
              id="about" 
              rows={3} 
              placeholder={language === Language.HI ? "अपने बारे में कुछ संक्षेप में बताएं..." : "Tell us a bit about yourself..."}
              onChange={e => handleChange('about', e.target.value)} 
              className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-navy-DEFAULT border border-gray-350 dark:border-navy-light rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark sm:text-sm ${currentFont}`} 
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-medium text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron-dark dark:from-gold-dark dark:to-gold-DEFAULT dark:hover:from-gold-DEFAULT dark:hover:to-gold-dark transition-all duration-300 transform hover:scale-105 ${currentFont}`}
          >
            {TEXTS.saveProfile[language]}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
