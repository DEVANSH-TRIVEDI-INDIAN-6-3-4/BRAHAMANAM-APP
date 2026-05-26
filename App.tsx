import React, { useState, useEffect, createContext, useMemo, useRef } from 'react';
import type { AppContextType, UserProfile } from './types';
import { Language, Theme } from './types';
import LoginScreen from './components/LoginScreen';
import LoadingScreen from './components/LoadingScreen';
import MainLayout from './components/MainLayout';
import CodeScreen from './components/CodeScreen';
import PhoneVerificationScreen from './components/PhoneVerificationScreen';
import { parseEventStartDateTime, playSacredBellSound, requestNotificationPermission, triggerSystemNotification } from './services/notificationService';
import { EVENTS_DATA } from './tabs/Events';
import GlobalEventToast from './components/GlobalEventToast';

export const AppContext = createContext<AppContextType | null>(null);

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true); // For initial load and transitions
  const [theme, setTheme] = useState<Theme>(Theme.Light);
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [scriptureFontSize, setScriptureFontSizeState] = useState<string>('base');
  const [sacredSoundsEnabled, setSacredSoundsEnabledState] = useState<boolean>(true);
  const isFirstRender = useRef<boolean>(true);

  const setScriptureFontSize = (size: string) => {
    setScriptureFontSizeState(size);
    localStorage.setItem('scripture_font_size', size);
  };

  const setSacredSoundsEnabled = (enabled: boolean) => {
    setSacredSoundsEnabledState(enabled);
    localStorage.setItem('sacred_sounds_enabled', String(enabled));
  };
  const [globalEventToast, setGlobalEventToast] = useState<{ 
    title: string; 
    desc: string; 
    time: string;
    startEpoch: number;
  } | null>(null);

  // Background checking service that triggers local push notification 1 hour before saved event
  useEffect(() => {
    requestNotificationPermission();

    const checkInterval = setInterval(() => {
      try {
        const storedSaved = localStorage.getItem('events_saved');
        if (!storedSaved) return;
        const savedIds: string[] = JSON.parse(storedSaved);
        if (savedIds.length === 0) return;

        const storedTriggered = localStorage.getItem('triggered_notifications');
        const triggered = storedTriggered ? JSON.parse(storedTriggered) : {};

        let updatedTriggered = false;

        savedIds.forEach((id) => {
          const event = EVENTS_DATA.find((e) => e.id === id);
          if (!event) return;

          const startDateTime = parseEventStartDateTime(event.date, event.time.EN);
          if (!startDateTime) return;

          const diffMs = startDateTime.getTime() - Date.now();
          const diffMins = diffMs / (1000 * 60);

          const triggeredKey = `${id}_1hour`;
          // Trigger persistent alert exactly 1 hour before start
          if (diffMins > 0 && diffMins <= 61 && diffMins >= 50 && !triggered[triggeredKey]) {
            triggered[triggeredKey] = true;
            updatedTriggered = true;

            // Trigger beautiful visual in-app glow banner
            setGlobalEventToast({
              title: language === Language.HI ? event.title.HI : event.title.EN,
              desc: language === Language.HI ? event.description.HI : event.description.EN,
              time: language === Language.HI ? "शीघ्र प्रारंभ: १ घंटा शेष" : "Starts in 1 hour",
              startEpoch: startDateTime.getTime(),
            });

            // Play the organic temple bell gongs
            playSacredBellSound();

            const notifyTitle = language === Language.HI
              ? `🔔 पावन अनुष्ठान अनुस्मारक`
              : `🔔 Saved Event Reminder`;
            const notifyBody = language === Language.HI
              ? `"${event.title.HI}" ठीक १ घंटे में प्रारंभ होने जा रहा है!`
              : `"${event.title.EN}" begins in 1 hour on ${event.time.EN}.`;

            triggerSystemNotification(notifyTitle, notifyBody);
          }
        });

        if (updatedTriggered) {
          localStorage.setItem('triggered_notifications', JSON.stringify(triggered));
        }
      } catch (err) {
        console.error("Background checking events alert error:", err);
      }
    }, 20000); // 20 seconds loop check

    return () => clearInterval(checkInterval);
  }, [language]);

  useEffect(() => {
    // Load persisted data
    try {
      const storedProfile = localStorage.getItem('userProfile');
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }
      const storedOnboardingComplete = localStorage.getItem('onboardingComplete');
      if (storedOnboardingComplete === 'true') {
        setOnboardingComplete(true);
      }
      const storedTheme = localStorage.getItem('theme') as Theme;
      if (storedTheme && Object.values(Theme).includes(storedTheme)) {
        setTheme(storedTheme);
      }
      const storedLang = localStorage.getItem('language') as Language;
       if (storedLang && Object.values(Language).includes(storedLang)) {
        setLanguage(storedLang);
      }
      const storedFontSize = localStorage.getItem('scripture_font_size');
      if (storedFontSize) {
        setScriptureFontSizeState(storedFontSize);
      }
      const storedSounds = localStorage.getItem('sacred_sounds_enabled');
      if (storedSounds !== null) {
        setSacredSoundsEnabledState(storedSounds !== 'false');
      }
    } catch (e) {
        console.error("Failed to parse from localStorage", e);
    } finally {
        setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const applyTheme = () => {
      if (theme === Theme.Dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    if (isFirstRender.current) {
      applyTheme();
      isFirstRender.current = false;
    } else {
      if ((document as any).startViewTransition) {
        try {
          const transition = (document as any).startViewTransition(() => {
            applyTheme();
          });
          if (transition && transition.ready) {
            transition.ready.catch((err: any) => {
              console.warn("View transition ready aborted:", err);
            });
          }
          if (transition && transition.finished) {
            transition.finished.catch((err: any) => {
              console.warn("View transition finished aborted:", err);
            });
          }
        } catch (e) {
          console.warn("startViewTransition call failed synchronously:", e);
          applyTheme();
        }
      } else {
        applyTheme();
      }
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);


  const handleProfileCreate = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
    if (profile.preferredLanguage) {
      setLanguage(profile.preferredLanguage);
      localStorage.setItem('language', profile.preferredLanguage);
    }
  };

  const handlePhoneVerified = (phoneNumber: string) => {
    if (userProfile) {
      const updated = { ...userProfile, phone: phoneNumber, phoneVerified: true };
      setUserProfile(updated);
      localStorage.setItem('userProfile', JSON.stringify(updated));
    }
  };

  const handleCodeSuccess = () => {
    setIsLoading(true);
    setOnboardingComplete(true);
    localStorage.setItem('onboardingComplete', 'true');
    setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Show loading screen for 2.5s
  };

  const appContextValue = useMemo(() => ({
    theme,
    setTheme,
    language,
    setLanguage,
    userProfile,
    setUserProfile,
    scriptureFontSize,
    setScriptureFontSize,
    sacredSoundsEnabled,
    setSacredSoundsEnabled,
  }), [theme, language, userProfile, scriptureFontSize, sacredSoundsEnabled]);

  const CurrentView = () => {
    if (isLoading) {
      return <LoadingScreen />;
    }
    if (!userProfile) {
      return <LoginScreen onProfileCreate={handleProfileCreate} />;
    }
    if (!userProfile.phoneVerified) {
      return <PhoneVerificationScreen onVerificationSuccess={handlePhoneVerified} />;
    }
    if (!onboardingComplete) {
      return <CodeScreen onCodeSuccess={handleCodeSuccess} />;
    }
    return <MainLayout />;
  };

  return (
    <AppContext.Provider value={appContextValue}>
      <div className={`w-full min-h-screen font-sans transition-colors duration-300 bg-gray-50 dark:bg-navy-dark text-navy-dark dark:text-gray-200`}>
        {globalEventToast && (
          <GlobalEventToast 
            toast={globalEventToast}
            onClose={() => setGlobalEventToast(null)}
            language={language}
          />
        )}
        <CurrentView />
      </div>
    </AppContext.Provider>
  );
};

export default App;