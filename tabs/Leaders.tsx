import React, { useState, useContext, useMemo } from 'react';
import { AppContext } from '../App';
import type { AppContextType, Leader } from '../types';
import { TEXTS, LEADERS_DATA } from '../constants';
import { 
  Search, 
  MapPin, 
  Globe, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight, 
  ShieldCheck, 
  Compass, 
  Tag 
} from 'lucide-react';

const Leaders: React.FC = () => {
  const { language } = useContext(AppContext) as AppContextType;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegionType, setSelectedRegionType] = useState<string>('ALL');

  // Multi-field search and region type filters
  const filteredLeaders = useMemo(() => {
    return LEADERS_DATA.filter(leader => {
      // Filter by Region Type
      if (selectedRegionType !== 'ALL' && leader.regionType.toUpperCase() !== selectedRegionType) {
        return false;
      }

      // Filter by Search Query
      const query = searchTerm.toLowerCase();
      if (!query) return true;

      return (
        leader.region.toLowerCase().includes(query) ||
        leader.leadersAndRoles.toLowerCase().includes(query) ||
        (leader.cityNames && leader.cityNames.toLowerCase().includes(query)) ||
        leader.notes.toLowerCase().includes(query)
      );
    });
  }, [searchTerm, selectedRegionType]);

  // Compute counts for badging
  const counts = useMemo(() => {
    const total = LEADERS_DATA.length;
    const national = LEADERS_DATA.filter(l => l.regionType === 'National').length;
    const state = LEADERS_DATA.filter(l => l.regionType === 'State').length;
    const ut = LEADERS_DATA.filter(l => l.regionType === 'Union Territory').length;
    const international = LEADERS_DATA.filter(l => l.regionType === 'International').length;
    return { ALL: total, NATIONAL: national, STATE: state, 'UNION TERRITORY': ut, INTERNATIONAL: international };
  }, []);

  const regionTypes = [
    { key: 'ALL', EN: 'All Chapters', HI: 'सभी अध्याय' },
    { key: 'NATIONAL', EN: 'National', HI: 'राष्ट्रीय' },
    { key: 'STATE', EN: 'States', HI: 'राज्य' },
    { key: 'UNION TERRITORY', EN: 'Union Territories', HI: 'केंद्र शासित प्रदेश' },
    { key: 'INTERNATIONAL', EN: 'International', HI: 'अंतर्राष्ट्रीय' }
  ];

  const currentFont = language === 'HI' ? 'font-sans' : 'font-sans'; // Normalized to standard sans for clean professional typography

  const getRegionIcon = (type: string) => {
    switch (type) {
      case 'National':
        return <ShieldCheck className="w-5 h-5 text-saffron dark:text-gold-DEFAULT" />;
      case 'International':
        return <Globe className="w-5 h-5 text-blue-500 dark:text-blue-400" />;
      case 'Union Territory':
        return <Compass className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      default:
        return <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Directory Controls */}
      <div className="bg-white dark:bg-navy-light rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-150/50 dark:border-navy-DEFAULT/30 space-y-4">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-450 dark:text-gray-400" />
          <input
            type="text"
            placeholder={
              language === 'HI' 
                ? 'नाम, राज्य, शहर या अधिकार क्षेत्र से खोजें...' 
                : 'Search by leader, state, city, notes, or jurisdiction...'
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-light/10 text-sm font-medium text-navy-dark dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-DEFAULT transition-all shadow-inner"
          />
        </div>

        {/* Region Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {regionTypes.map((type) => {
            const isSelected = selectedRegionType === type.key;
            return (
              <button
                key={type.key}
                onClick={() => setSelectedRegionType(type.key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-saffron hover:bg-saffron-dark text-white border-saffron dark:bg-gold-DEFAULT dark:hover:bg-gold-dark dark:text-navy-dark dark:border-gold-DEFAULT shadow-md'
                    : 'bg-gray-50 hover:bg-gray-100 dark:bg-navy-dark dark:hover:bg-navy-DEFAULT text-gray-600 dark:text-gray-300 border-gray-200 dark:border-navy-light/20'
                }`}
              >
                <span>{language === 'HI' ? type.HI : type.EN}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-sans font-bold ${
                  isSelected ? 'bg-white/20 text-white dark:bg-navy-dark/10 dark:text-navy-dark' : 'bg-gray-200 dark:bg-navy-light text-gray-500 dark:text-gray-450'
                }`}>
                  {counts[type.key as keyof typeof counts]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Cards Grid */}
      {filteredLeaders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLeaders.map((leader) => {
            const hasCityInfo = leader.cityNames && leader.cityNames !== '—';
            
            return (
              <div 
                key={leader.id} 
                className="group relative bg-white dark:bg-navy-light rounded-2xl p-5 border border-gray-100 dark:border-navy-DEFAULT/40 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between overflow-hidden"
              >
                {/* Decorative Side Marker based on Region Type */}
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                  leader.regionType === 'National' 
                    ? 'bg-saffron dark:bg-gold-DEFAULT' 
                    : leader.regionType === 'International' 
                    ? 'bg-blue-500 dark:bg-blue-400' 
                    : leader.regionType === 'Union Territory'
                    ? 'bg-teal-500'
                    : 'bg-emerald-500'
                }`} />

                <div className="space-y-4">
                  {/* Top Meta info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getRegionIcon(leader.regionType)}
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-navy-dark dark:text-gray-200">
                        {leader.region}
                      </span>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      leader.regionType === 'National'
                        ? 'bg-saffron/10 text-saffron-dark dark:bg-gold-DEFAULT/10 dark:text-gold-light'
                        : leader.regionType === 'International'
                        ? 'bg-blue-50/70 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300'
                        : leader.regionType === 'Union Territory'
                        ? 'bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300'
                        : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
                    }`}>
                      {language === 'HI' 
                        ? (leader.regionType === 'National' ? 'राष्ट्रीय' : leader.regionType === 'State' ? 'राज्य' : leader.regionType === 'Union Territory' ? 'केंद्र शासित' : 'अंतर्राष्ट्रीय')
                        : leader.regionType}
                    </span>
                  </div>

                  {/* Representative Leader(s) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      <Users className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      {language === 'HI' ? 'अधिकृत पदाधिकारी' : 'Authorized Leaders'}
                    </div>
                    <p className="text-base font-bold text-navy-dark dark:text-white leading-normal tracking-tight group-hover:text-saffron dark:group-hover:text-gold-DEFAULT transition-colors">
                      {leader.leadersAndRoles}
                    </p>
                  </div>

                  {/* City-level Units, if provided */}
                  {hasCityInfo && (
                    <div className="p-3 rounded-xl bg-gray-50 dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-light/10 space-y-1">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider">
                        <Tag className="w-3 h-3 text-saffron shrink-0" />
                        {language === 'HI' ? 'नगर-स्तरीय समितियां / प्रतिनिधि' : 'City‑level and local units'}
                      </div>
                      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                        {leader.cityNames}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer notes & verification status */}
                <div className="mt-5 pt-4 border-t border-gray-100 dark:border-navy-light/30 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-saffron dark:text-gold-DEFAULT mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans italic">
                    {leader.notes}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty Search State */
        <div className="text-center py-16 px-4 bg-white dark:bg-navy-light rounded-3xl border border-gray-150/50 dark:border-navy-DEFAULT/30 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-saffron/10 dark:bg-gold-DEFAULT/10 flex items-center justify-center mx-auto text-saffron dark:text-gold-light">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-navy-dark dark:text-white">
              {language === 'HI' ? 'कोई परिणाम नहीं मिला' : 'No Representatives Found'}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {language === 'HI' 
                ? 'आपकी खोज कुंजी के लिए कोई अधिकृत प्रतिनिधि नहीं मिला। कृपया भिन्न खोज शब्दों का परीक्षण करें।' 
                : 'Could not find any authorized chapters or leaders matching your query. Try searching for other keywords.'}
            </p>
          </div>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedRegionType('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-navy-DEFAULT hover:bg-navy-dark dark:bg-navy-dark dark:hover:bg-navy-DEFAULT text-white dark:text-gold-light text-xs font-bold transition-all cursor-pointer"
          >
            {language === 'HI' ? 'खोज रीसेट करें' : 'Reset Search filters'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Leaders;