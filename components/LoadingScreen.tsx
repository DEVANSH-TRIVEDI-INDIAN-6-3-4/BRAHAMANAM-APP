
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-saffron-light via-white to-teal-light dark:from-navy-dark dark:via-navy-DEFAULT dark:to-teal-dark">
      <div className="relative flex flex-col items-center">
        <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-32 h-32 text-saffron dark:text-gold-light animate-pulse" viewBox="0 0 100 100">
                <defs>
                    <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--tw-color-saffron-light)" />
                    <stop offset="100%" stopColor="var(--tw-color-gold-light)" />
                    </linearGradient>
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                    </filter>
                </defs>
                <circle cx="50" cy="50" r="40" fill="none" stroke="url(#glowGradient)" strokeWidth="1.5" style={{ filter: 'url(#glow)' }} />
            </svg>
        </div>
        <svg className="w-32 h-32 text-saffron-dark dark:text-gold-light" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--tw-color-saffron-dark)" />
              <stop offset="100%" stopColor="var(--tw-color-gold-DEFAULT)" />
            </linearGradient>
          </defs>
          <text x="50" y="68" fontSize="50" textAnchor="middle" fontFamily="sans-serif" fill="url(#logoGradient)" className="animate-pulse">ॐ</text>
        </svg>
      </div>
      <div className="mt-8 text-center space-y-2 animate-fade-in-up">
        <p className="text-4xl font-hindi text-saffron-dark dark:text-saffron-light">नमस्ते</p>
        <p className="text-3xl font-serif text-teal-dark dark:text-teal-light">Namaste</p>
        <p className="text-2xl font-serif text-gray-500 dark:text-gray-400">🙏</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
