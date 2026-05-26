import React, { useState, useEffect } from 'react';
import type { UserProfile } from '../types';
import { User, MapPin, Check, RefreshCw, Calendar, Globe, Wifi, WifiOff } from 'lucide-react';
import { Language } from '../types';
import PhotoCaptureAndUpload from './PhotoCaptureAndUpload';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onProfileUpdate: (updatedProfile: UserProfile) => void;
  language: 'EN' | 'HI';
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onProfileUpdate,
  language
}) => {
  const [profile, setProfile] = useState<UserProfile>({ ...userProfile });
  const [nameError, setNameError] = useState('');
  const [cityError, setCityError] = useState('');
  const [dobError, setDobError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    if (isOpen) {
      setProfile({ ...userProfile });
      setNameError('');
      setCityError('');
      setDobError('');
      setActiveTab('edit');
    }
  }, [isOpen, userProfile]);

  if (!isOpen) return null;

  const currentFont = language === 'HI' ? 'font-hindi' : 'font-sans';

  const LOCAL_TEXTS = {
    modalTitle: { EN: "Modifying Vedic Profile", HI: "वैदिक प्रोफ़ाइल संशोधन" },
    nameLabel: { EN: "First & Last Name", HI: "पूरा नाम" },
    cityLabel: { EN: "Current City/Place", HI: "स्थान (शहर / क्षेत्र)" },
    genderLabel: { EN: "Gender Axis", HI: "लिंग" },
    dobLabel: { EN: "Date of Birth / Age", HI: "जन्मतिथि / आयु" },
    languageLabel: { EN: "Preferred Language", HI: "पसंदीदा भाषा" },
    aboutLabel: { EN: "About / Spiritual Journey", HI: "अपने बारे में / आध्यात्मिक यात्रा" },
    internetLabel: { EN: "Celestial Grounding Consent", HI: "ब्रह्मांडीय डेटा संपर्क सहमति" },
    internetDesc: { 
      EN: "Connecting to online servers via Brahma AI for high-accuracy live celestial daily Rashifal. If disabled, local offline estimates will be used.", 
      HI: "सटीक दैनिक राशिफल प्राप्त करने के लिए ब्रह्म AI के माध्यम से ऑनलाइन डेटा संपर्क सक्रिय करें। बंद रखने पर स्थानीय गणितीय अनुमान का उपयोग होगा।" 
    },
    permGranted: { EN: "Celestial Internet Connected", HI: "ब्रह्मांडीय संपर्क सक्रिय है" },
    permDenied: { EN: "Local Offline Backup Only", HI: "केवल स्थानीय गणना (ऑफ़लाइन)" },
    saveBtn: { EN: "Commit Transformations", HI: "संशोधन सहेजें" },
    saving: { EN: "Updating aura...", HI: "आभा मंडल अद्यतित हो रहा है..." },
    fieldRequired: { EN: "This field cannot be empty", HI: "यह फ़ील्ड खाली नहीं हो सकती" },
    male: { EN: "Male", HI: "पुरुष" },
    female: { EN: "Female", HI: "महिला" },
    other: { EN: "Other", HI: "अन्य" },
    preferNotToSay: { EN: "Prefer not to say", HI: "बताना पसंद नहीं" }
  };

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setNameError('');
    setCityError('');
    setDobError('');

    let valid = true;
    if (!profile.name?.trim()) {
      setNameError(LOCAL_TEXTS.fieldRequired[language]);
      valid = false;
    }
    if (!profile.city?.trim()) {
      setCityError(LOCAL_TEXTS.fieldRequired[language]);
      valid = false;
    }
    if (!profile.dob?.trim()) {
      setDobError(LOCAL_TEXTS.fieldRequired[language]);
      valid = false;
    }

    if (!valid) return;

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

    const finalProfile = {
      ...profile,
      age: calculateAge(profile.dob)
    };

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      onProfileUpdate(finalProfile);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/75 backdrop-blur-sm animate-fade-in text-navy-dark dark:text-gray-150">
      <div 
        id="edit_profile_dialog"
        className="w-full max-w-lg rounded-2xl p-[1.5px] bg-gradient-to-br from-saffron via-amber-400 to-gold-DEFAULT dark:from-saffron dark:via-amber-500 dark:to-gold-DEFAULT shadow-2xl flex flex-col max-h-[90vh] animate-scale-up"
      >
        <div className="w-full h-full flex flex-col bg-white dark:bg-navy-light rounded-[15px] overflow-hidden max-h-[calc(90vh-3px)]">
          {/* Header decoration */}
        <header className="p-5 border-b border-gray-150 dark:border-navy-DEFAULT bg-gradient-to-r from-saffron/10 via-gold-DEFAULT/10 to-teal-DEFAULT/10 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl select-none">🪔</span>
            <div>
              <h3 className={`text-lg font-extrabold text-navy-dark dark:text-white ${currentFont}`}>
                {LOCAL_TEXTS.modalTitle[language]}
              </h3>
              <p className="text-[10px] font-mono text-saffron-dark dark:text-gold-light uppercase tracking-wider">
                {profile.phone ? `Verified Phone: +91 ${profile.phone}` : "Phone Not Verified"}
              </p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1 px-2.5 rounded-lg border border-gray-200 dark:border-navy-DEFAULT hover:bg-gray-100 dark:hover:bg-navy-DEFAULT text-gray-500 font-extrabold cursor-pointer"
          >
            ✕
          </button>
        </header>

        {/* Segmented Tab Selector */}
        <div className="px-6 pt-3.5 flex border-b border-gray-150 dark:border-navy-DEFAULT bg-gray-50/30 dark:bg-navy-dark/40 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`flex-1 pb-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 text-center cursor-pointer ${
              activeTab === 'edit'
                ? 'border-saffron dark:border-gold-DEFAULT text-saffron dark:text-gold-DEFAULT border-saffron dark:border-gold-DEFAULT'
                : 'border-transparent text-gray-400 dark:text-gray-450 hover:text-navy-dark dark:hover:text-white font-bold'
            }`}
          >
            {language === 'HI' ? '✍️ विवरण' : '✍️ Edit Info'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 pb-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 text-center cursor-pointer ${
              activeTab === 'preview'
                ? 'border-saffron dark:border-gold-DEFAULT text-saffron dark:text-gold-DEFAULT border-saffron dark:border-gold-DEFAULT'
                : 'border-transparent text-gray-400 dark:text-gray-450 hover:text-navy-dark dark:hover:text-white font-bold'
            }`}
          >
            {language === 'HI' ? '👁️ कार्ड पूर्वावलोकन' : '👁️ Live Card Preview'}
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {activeTab === 'edit' ? (
            <>
              {/* Reuse modular photo capturer and uploader */}
              <PhotoCaptureAndUpload
                language={language}
                initialPhoto={profile.userPhoto}
                onPhotoChange={(newPhoto) => setProfile(prev => ({ ...prev, userPhoto: newPhoto, avatar: '📸' }))}
                onPhotoClear={() => setProfile(prev => ({ ...prev, userPhoto: undefined, avatar: '🙏' }))}
              />

              <form onSubmit={handleSave} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label htmlFor="edit_name" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                    {LOCAL_TEXTS.nameLabel[language]}
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="edit_name"
                      type="text"
                      required
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="block w-full pl-10 pr-3 py-2.5 border border-gray-250 dark:border-navy-DEFAULT rounded-xl bg-gray-50/50 dark:bg-navy-dark text-navy-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark text-sm transition-all"
                    />
                  </div>
                  {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
                </div>

                {/* Date of Birth & Preferred Language */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="edit_dob" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                      {LOCAL_TEXTS.dobLabel[language]}
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        id="edit_dob"
                        type="date"
                        required
                        max={new Date().toISOString().split('T')[0]}
                        value={profile.dob || ''}
                        onChange={(e) => setProfile(prev => ({ ...prev, dob: e.target.value }))}
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-250 dark:border-navy-DEFAULT rounded-xl bg-gray-55 or dark:bg-navy-dark text-navy-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark text-sm transition-all"
                      />
                    </div>
                    {dobError && <p className="text-red-500 text-xs mt-1">{dobError}</p>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="edit_language" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                      {LOCAL_TEXTS.languageLabel[language]}
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Globe className="h-4 w-4 text-gray-400" />
                      </div>
                      <select
                        id="edit_language"
                        value={profile.preferredLanguage || Language.EN}
                        onChange={(e) => setProfile(prev => ({ ...prev, preferredLanguage: e.target.value as Language }))}
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-250 dark:border-navy-DEFAULT focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark rounded-xl bg-gray-50/50 dark:bg-navy-dark text-navy-dark dark:text-white text-sm"
                      >
                        <option value={Language.EN}>English</option>
                        <option value={Language.HI}>Hindi (हिन्दी)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* City & Gender */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="edit_city" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                      {LOCAL_TEXTS.cityLabel[language]}
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        id="edit_city"
                        type="text"
                        required
                        value={profile.city}
                        onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-250 dark:border-navy-DEFAULT rounded-xl bg-gray-50/50 dark:bg-navy-dark text-navy-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark text-sm transition-all"
                      />
                    </div>
                    {cityError && <p className="text-red-550 text-xs mt-1">{cityError}</p>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="edit_gender" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                      {LOCAL_TEXTS.genderLabel[language]}
                    </label>
                    <select
                      id="edit_gender"
                      value={profile.gender}
                      onChange={(e) => setProfile(prev => ({ ...prev, gender: e.target.value as UserProfile['gender'] }))}
                      className="block w-full px-3 py-2.5 border border-gray-250 dark:border-navy-DEFAULT focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark rounded-xl bg-gray-55 or dark:bg-navy-dark text-navy-dark dark:text-white text-sm"
                    >
                      <option value="Male">{LOCAL_TEXTS.male[language]}</option>
                      <option value="Female">{LOCAL_TEXTS.female[language]}</option>
                      <option value="Other">{LOCAL_TEXTS.other[language]}</option>
                      <option value="Prefer not to say">{LOCAL_TEXTS.preferNotToSay[language]}</option>
                    </select>
                  </div>
                </div>

                {/* About bio */}
                <div className="space-y-1">
                  <label htmlFor="edit_about" className={`block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450 ${currentFont}`}>
                    {LOCAL_TEXTS.aboutLabel[language]}
                  </label>
                  <textarea
                    id="edit_about"
                    rows={3}
                    value={profile.about}
                    onChange={(e) => setProfile(prev => ({ ...prev, about: e.target.value }))}
                    className="block w-full px-3 py-2 border border-gray-250 dark:border-navy-DEFAULT rounded-xl bg-gray-50/50 dark:bg-navy-dark text-navy-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark text-sm"
                  />
                </div>

                {/* Celestial Consent Switch (Ask user for internet access to fetch accurate Rashifal detail) */}
                <div className="p-4 rounded-xl border border-saffron/10 dark:border-gold-DEFAULT/15 bg-gradient-to-r from-orange-50/30 to-amber-50/35 dark:from-navy-DEFAULT/30 dark:to-navy-DEFAULT/50 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg ${profile.internetPermissionGranted ? 'bg-orange-100 text-saffron-dark dark:bg-gold-light/10 dark:text-gold-light' : 'bg-gray-100 text-gray-400 dark:bg-navy-dark'}`}>
                        {profile.internetPermissionGranted ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
                      </div>
                      <div>
                        <h4 className={`text-sm font-bold text-navy-dark dark:text-white ${currentFont}`}>
                          {LOCAL_TEXTS.internetLabel[language]}
                        </h4>
                        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                          {profile.internetPermissionGranted ? LOCAL_TEXTS.permGranted[language] : LOCAL_TEXTS.permDenied[language]}
                        </span>
                      </div>
                    </div>

                    {/* Consent slide checkbox toggle slider */}
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={profile.internetPermissionGranted || false}
                        onChange={(e) => setProfile(prev => ({ ...prev, internetPermissionGranted: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-255 dark:bg-navy-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-saffron dark:peer-checked:bg-gold-dark"></div>
                    </label>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed pl-1">
                    {LOCAL_TEXTS.internetDesc[language]}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className={`w-full py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-md font-extrabold text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron dark:from-gold-dark dark:to-gold-DEFAULT disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform hover:scale-102 ${currentFont}`}
                >
                  {isSaving ? (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>{LOCAL_TEXTS.saveBtn[language]}</span>
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            /* Card Live Community Preview */
            <div className="space-y-5 animate-scale-up text-left">
              <p className="text-[10.5px] text-center font-mono uppercase tracking-wider text-gray-400 dark:text-gray-450">
                {language === 'HI' 
                  ? 'वैदिक सत्संग मंडल में आपका सदस्य स्वरूप' 
                  : 'How other community members see your profile'}
              </p>

              {/* Verified Community Card representation */}
              <div className="relative rounded-3xl overflow-hidden border border-saffron/20 dark:border-gold-DEFAULT/20 bg-gradient-to-br from-orange-50/40 via-white to-amber-50/30 dark:from-navy-dark dark:via-navy-light/40 dark:to-navy-dark/80 p-6 shadow-xl space-y-5 text-center transition-all duration-300">
                {/* Spiritual spark elements */}
                <div className="absolute top-3 right-3 text-xl animate-pulse">✨</div>
                <div className="absolute top-3 left-3 text-xs text-saffron font-bold opacity-60">🕉️</div>
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-saffron via-gold-DEFAULT to-teal-DEFAULT" />

                {/* Avatar / Photo */}
                <div className="flex justify-center mt-3">
                  <div className="relative">
                    {profile.userPhoto ? (
                      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-saffron dark:border-gold-DEFAULT shadow-lg p-0.5 bg-white dark:bg-navy-dark">
                        <img 
                          src={profile.userPhoto} 
                          alt="Devotee Aura" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-saffron to-amber-500 text-white flex items-center justify-center text-5xl shadow-lg border-2 border-amber-100 dark:border-navy-dark select-none">
                        {profile.avatar || '🙏'}
                      </div>
                    )}

                    {/* Aura badge overlay */}
                    <div className="absolute -bottom-1 -right-1 flex gap-1">
                      {profile.phone && (
                        <span 
                          className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-white shadow-md text-xs font-black"
                          title="Verified Devotee"
                        >
                          ✓
                        </span>
                      )}
                      {profile.internetPermissionGranted && (
                        <span 
                          className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-500 text-white shadow-md text-[10px]"
                          title="Online Sync Active"
                        >
                          🌐
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Member Identity Heading */}
                <div className="space-y-1">
                  <h4 className={`text-xl font-black text-navy-dark dark:text-white tracking-tight ${currentFont}`}>
                    {profile.name || (language === 'HI' ? 'अनाम साधक' : 'Anonymous Devotee')}
                  </h4>
                  <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-black bg-gradient-to-r from-saffron/10 to-amber-500/10 text-saffron-dark dark:from-gold-DEFAULT/10 dark:to-gold-light/10 dark:text-gold-light border border-saffron/15 dark:border-gold-DEFAULT/15">
                    <span>🕉️</span>
                    <span>{language === 'HI' ? 'सत्संग सदस्य' : 'SANGHA MEMBER'}</span>
                  </div>
                </div>

                {/* Profiling facts */}
                <div className="grid grid-cols-3 gap-2.5 pt-1.5 text-center">
                  <div className="p-2.5 rounded-2xl bg-white/80 dark:bg-navy-dark/50 border border-gray-150/50 dark:border-white/5 shadow-3xs">
                    <p className="text-[8.5px] uppercase tracking-wider text-gray-400 dark:text-gray-450 font-extrabold mb-0.5">
                      {language === 'HI' ? 'स्थान' : 'City'}
                    </p>
                    <p className="text-xs font-bold text-navy-dark dark:text-white truncate">
                      {profile.city || '—'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-white/80 dark:bg-navy-dark/50 border border-gray-150/50 dark:border-white/5 shadow-3xs">
                    <p className="text-[8.5px] uppercase tracking-wider text-gray-400 dark:text-gray-450 font-extrabold mb-0.5">
                      {language === 'HI' ? 'लिंग' : 'Gender'}
                    </p>
                    <p className="text-xs font-bold text-navy-dark dark:text-white truncate">
                      {profile.gender === 'Male' ? (language === 'HI' ? 'पुरुष' : 'Male') :
                       profile.gender === 'Female' ? (language === 'HI' ? 'महिला' : 'Female') :
                       profile.gender === 'Other' ? (language === 'HI' ? 'अन्य' : 'Other') : (language === 'HI' ? 'रहस्य' : 'N/A')}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-white/80 dark:bg-navy-dark/50 border border-gray-150/50 dark:border-white/5 shadow-3xs">
                    <p className="text-[8.5px] uppercase tracking-wider text-gray-400 dark:text-gray-450 font-extrabold mb-0.5">
                      {language === 'HI' ? 'संभावित आयु' : 'Estimated Age'}
                    </p>
                    <p className="text-xs font-bold text-navy-dark dark:text-white">
                      {profile.dob ? (
                        (() => {
                          const dobDate = new Date(profile.dob);
                          const today = new Date();
                          let calculatedAge = today.getFullYear() - dobDate.getFullYear();
                          const m = today.getMonth() - dobDate.getMonth();
                          if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
                            calculatedAge--;
                          }
                          return calculatedAge >= 0 ? `${calculatedAge} yrs` : '—';
                        })()
                      ) : '—'}
                    </p>
                  </div>
                </div>

                {/* About Journal Quote block */}
                {profile.about ? (
                  <div className="p-4 rounded-2xl bg-amber-500/[0.02] dark:bg-white/[0.01] border border-dashed border-saffron/20 dark:border-gold-DEFAULT/20 text-center relative">
                    <span className="absolute top-1 left-2 text-saffron/20 dark:text-gold-DEFAULT/20 text-3xl font-serif select-none leading-none">“</span>
                    <p className="text-xs text-gray-550 dark:text-gray-350 leading-relaxed italic relative z-10 px-2.5 font-sans">
                      {profile.about}
                    </p>
                    <span className="absolute bottom-1 right-2 text-saffron/20 dark:text-gold-DEFAULT/20 text-3xl font-serif select-none leading-none">”</span>
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 dark:text-gray-450 italic py-2">
                    {language === 'HI' ? '"अभी तक कोई आध्यात्मिक यात्रा का वृतांत दर्ज नहीं किया गया है"' : '"No spiritual journey details shared yet"'}
                  </p>
                )}

                {/* Language / Footer sync */}
                <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-450 px-1 pt-1 border-t border-gray-150/65 dark:border-white/5">
                  <span className="flex items-center gap-1">
                    <span className="text-saffron">🌐</span>
                    <span>{language === 'HI' ? 'संवाद भाषा:' : 'Interface language:'} <strong className="text-navy-dark dark:text-white font-black">{profile.preferredLanguage || 'EN'}</strong></span>
                  </span>
                  <span className="text-[9.5px] font-mono text-emerald-500 dark:text-emerald-400 font-bold uppercase">
                    ● Real-Time Card
                  </span>
                </div>
              </div>

              {/* Action Buttons for Preview State */}
              <div className="flex gap-4.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('edit')}
                  className={`flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-navy-DEFAULT hover:bg-gray-50 dark:hover:bg-navy-DEFAULT/50 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 cursor-pointer transition-all ${currentFont}`}
                >
                  {language === 'HI' ? '✍️ विवरण बदलें' : '✍️ Back to Edit'}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave()}
                  disabled={isSaving}
                  className={`flex-1 py-3 px-4 rounded-xl shadow-lg text-xs font-black uppercase tracking-widest text-white bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron dark:from-gold-dark dark:to-gold-DEFAULT disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-102 ${currentFont}`}
                >
                  {isSaving ? (
                    <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                  ) : (
                    <>
                      <Check className="w-4.5 h-4.5" />
                      <span>{LOCAL_TEXTS.saveBtn[language]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
