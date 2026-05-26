
import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import type { AppContextType } from '../types';
import { TEXTS, ICONS } from '../constants';

import Home from '../tabs/Home';
import Chat from '../tabs/Chat';
import Courses from '../tabs/Courses';
import BrahmaAI from '../tabs/BrahmaAI';
import Leaders from '../tabs/Leaders';
import Campaigns from '../tabs/Campaigns';
import Events from '../tabs/Events';

type TabName = 'home' | 'chat' | 'courses' | 'brahmaAI' | 'leaders' | 'campaigns' | 'events';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabName>('home');
  const [hoveredTab, setHoveredTab] = useState<TabName | null>(null);
  const { language } = useContext(AppContext) as AppContextType;

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'chat': return <Chat />;
      case 'courses': return <Courses />;
      case 'brahmaAI': return <BrahmaAI />;
      case 'leaders': return <Leaders />;
      case 'campaigns': return <Campaigns />;
      case 'events': return <Events />;
      default: return <Home />;
    }
  };

  const navItems: { id: TabName; labelKey: keyof typeof TEXTS; iconKey: string }[] = [
    { id: 'home', labelKey: 'home', iconKey: 'home' },
    { id: 'chat', labelKey: 'chat', iconKey: 'chat' },
    { id: 'courses', labelKey: 'courses', iconKey: 'courses' },
    { id: 'brahmaAI', labelKey: 'brahmaAI', iconKey: 'brahmaAI' },
    { id: 'leaders', labelKey: 'leaders', iconKey: 'leaders' },
    { id: 'campaigns', labelKey: 'campaigns', iconKey: 'campaigns' },
    { id: 'events', labelKey: 'events', iconKey: 'events' },
  ];

  return (
    <div className="flex flex-col h-screen">
      <main className="flex-1 overflow-y-auto pb-24 bg-gray-50 dark:bg-navy-dark">
        {renderContent()}
      </main>
      
      {/* Sleek Floating Dock Navigation Bar */}
      <div className="fixed bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 max-w-2xl bg-white/90 dark:bg-navy-light/95 border border-gray-150/80 dark:border-navy-DEFAULT/60 shadow-2xl rounded-2xl z-50 backdrop-blur-md px-3 py-2 animate-fade-in-up">
        <nav className="flex justify-between items-center gap-1.5 sm:gap-3">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <div 
                key={item.id} 
                className="relative flex-1 flex justify-center"
                onMouseEnter={() => setHoveredTab(item.id)}
                onMouseLeave={() => setHoveredTab(null)}
              >
                {/* Active Indicator Backdrop Dot */}
                {isActive && (
                  <span className="absolute -top-1 w-1 h-1 bg-saffron dark:bg-gold-light rounded-full animate-pulse" />
                )}

                <button
                  id={`nav_btn_${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center justify-center p-2.5 sm:p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-gradient-to-br from-saffron/10 to-amber-500/15 text-saffron-dark dark:text-gold-light scale-110 shadow-sm border border-saffron/20 dark:border-gold-DEFAULT/10' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-saffron dark:hover:text-gold-light hover:bg-gray-100/60 dark:hover:bg-navy-dark/40 hover:scale-105'
                  }`}
                  aria-label={TEXTS[item.labelKey][language]}
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6">
                    {ICONS[item.iconKey]}
                  </div>
                </button>

                {/* Micro Tooltip */}
                {(hoveredTab === item.id) && (
                  <div className="absolute bottom-full mb-2.5 px-2.5 py-1 text-[11px] font-bold tracking-tight rounded-md bg-navy-dark/95 dark:bg-white text-white dark:text-navy-dark shadow-md border border-gray-700/10 dark:border-gray-200/50 whitespace-nowrap pointer-events-none select-none z-50 animate-fade-in">
                    {TEXTS[item.labelKey][language]}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default MainLayout;

