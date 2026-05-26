import React, { useState, useContext, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { AppContext } from '../App';
import type { AppContextType, UserProfile } from '../types';
import { TEXTS, ICONS } from '../constants';
import { askBrahmaAI } from '../services/geminiService';
import SettingsModal from '../components/SettingsModal';
import EditProfileModal from '../components/EditProfileModal';
import { 
  Calendar, 
  Compass, 
  Loader2, 
  Share2, 
  Activity, 
  Flame, 
  Wind, 
  Droplets, 
  Copy, 
  Check,
  Sparkles,
  Info,
  Volume2,
  Sword,
  BookOpen,
  Heart
} from 'lucide-react';

// Panchanga Output Interface
interface PanchangaData {
  gregorianDate: string;
  englishDay: string;
  tithiName: string;
  masaName: string;
  vikramSamvat: string;
  shakaSamvat: string;
  englishYear: string;
}

// 1. Astro / Calendrical dynamic calculator (Panchanga)
const getPanchanga = (date: Date, language: 'EN' | 'HI'): PanchangaData => {
  const year = date.getFullYear();
  const month = date.getMonth(); 
  const day = date.getDate();

  // Helper for Devanagari numerals for pristine Hindi visual aesthetics
  const toDevanagari = (num: number | string): string => {
    if (language !== 'HI') return String(num);
    const hindiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return String(num).split('').map(char => {
      const idx = parseInt(char, 10);
      return isNaN(idx) ? char : hindiDigits[idx];
    }).join('');
  };

  const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAYS_HI = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  
  const dayName = language === 'HI' ? DAYS_HI[date.getDay()] : DAYS_EN[date.getDay()];
  
  const MONTHS_EN = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];
  const MONTHS_HI = [
    "जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", 
    "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"
  ];

  const gDateStr = language === 'HI' 
    ? `${dayName}, ${toDevanagari(day)} ${MONTHS_HI[month]} ${toDevanagari(year)}`
    : `${dayName}, ${MONTHS_EN[month]} ${day}, ${year}`;

  // Vikram Samvat & Shaka Samvat estimation
  // Official Vedic year boundary begins on Chaitra Shukla Pratipada (~March 18/22)
  let vsYear = year + 57;
  let ssYear = year - 78;
  
  const chaitraPratipada2026 = new Date(2026, 2, 18);
  if (date < chaitraPratipada2026) {
    vsYear -= 1;
    ssYear -= 1;
  }

  const vsStr = language === 'HI' 
    ? `विक्रम संवत् ${toDevanagari(vsYear)}`
    : `Vikram Samvat ${vsYear}`;
    
  const ssStr = language === 'HI' 
    ? `शक संवत् ${toDevanagari(ssYear)}`
    : `Shaka Samvat ${ssYear}`;

  // Vedic Astronomical Calculation: Days since March 18, 2026 (Base Chaitra New Moon)
  const baseNewMoon = new Date(2026, 2, 18, 17, 21, 0); 
  const diffTime = date.getTime() - baseNewMoon.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  const lunarCycleInDays = 29.530588853;
  let cyclesElapsed = Math.floor(diffDays / lunarCycleInDays);
  let remainderDays = diffDays % lunarCycleInDays;
  if (remainderDays < 0) {
    remainderDays += lunarCycleInDays;
  }

  const MASA_EN = [
    "Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", 
    "Ashwin", "Kartika", "Margashirsha", "Pausha", "Magha", "Phalguna"
  ];
  const MASA_HI = [
    "चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद", 
    "आश्विन", "कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"
  ];

  const currentMasaIdx = ((0 + cyclesElapsed) % 12 + 12) % 12;
  const masaName = language === 'HI' 
    ? `${MASA_HI[currentMasaIdx]} मास`
    : `${MASA_EN[currentMasaIdx]} Maas`;

  // Lunar days (Tithi) - 30 lunar phases
  const tithiValue = Math.floor(remainderDays / (lunarCycleInDays / 30)) + 1;
  const adjustedTithi = tithiValue > 30 ? 30 : tithiValue;

  const TITHI_NAMES_EN = [
    "Pratipada (1)", "Dwitiya (2)", "Tritiya (3)", "Chaturthi (4)", "Panchami (5)", "Shasthi (6)", 
    "Saptami (7)", "Ashtami (8)", "Navami (9)", "Dashami (10)", "Ekadashi (11)", "Dwadashi (12)", 
    "Trayodashi (13)", "Chaturdashi (14)", "Purnima (Full Moon)",
    "Pratipada (1)", "Dwitiya (2)", "Tritiya (3)", "Chaturthi (4)", "Panchami (5)", "Shasthi (6)", 
    "Saptami (7)", "Ashtami (8)", "Navami (9)", "Dashami (10)", "Ekadashi (11)", "Dwadashi (12)", 
    "Trayodashi (13)", "Chaturdashi (14)", "Amavasya (New Moon)"
  ];

  const TITHI_NAMES_HI = [
    "प्रतिपदा (१)", "द्वितीया (२)", "तृतीया (३)", "चतुर्थी (४)", "पंचमी (५)", "षष्ठी (६)", 
    "सप्तमी (७)", "अष्टमी (८)", "नवमी (९)", "दशमी (१०)", "एकादशी (११)", "द्वादशी (१२)", 
    "त्रयोदशी (१३)", "चतुर्दशी (१४)", "पूर्णिमा (पूर्ण चंद्र)",
    "प्रतिपदा (१)", "द्वितीया (२)", "तृतीया (३)", "चतुर्थी (४)", "पंचमी (५)", "षष्ठी (६)", 
    "सप्तमी (७)", "अष्टमी (८)", "नवमी (९)", "दशमी (१०)", "एकादशी (११)", "द्वादशी (१२)", 
    "त्रयोदशी (१३)", "चतुर्दशी (१४)", "अमावस्या (नया चंद्र)"
  ];

  const pakshaNameEN = adjustedTithi <= 15 ? "Shukla" : "Krishna";
  const pakshaNameHI = adjustedTithi <= 15 ? "शुक्ल" : "कृष्ण";

  const tithiNameEN = `${pakshaNameEN} ${TITHI_NAMES_EN[adjustedTithi - 1]}`;
  const tithiNameHI = `${pakshaNameHI} पक्ष - ${TITHI_NAMES_HI[adjustedTithi - 1]}`;

  return {
    gregorianDate: gDateStr,
    englishDay: dayName,
    tithiName: language === 'HI' ? tithiNameHI : tithiNameEN,
    masaName: language === 'HI' ? masaName : masaName,
    vikramSamvat: vsStr,
    shakaSamvat: ssStr,
    englishYear: toDevanagari(year)
  };
};

const LOCAL_TEXTS = {
  panchangaTitle: { EN: "Astronomical Panchanga", HI: "दैनिक वैदिक पंचांग" },
  gregorian: { EN: "Gregorian Date", HI: "ग्रेगोरियन तिथि" },
  tithi: { EN: "Lunar Tithi (Vidhithi)", HI: "तिथि और पक्ष" },
  mas: { EN: "Vedic Maas (Month)", HI: "वैदिक मास" },
  samvat: { EN: "Traditional Samvatsar", HI: "भारतीय संवत्सर प्रणाली" },
  rashiFalTitle: { EN: "Dainik Rashifal (Horoscope)", HI: "दैनिक राशिफल" },
  rashiFalSummary: { EN: "12 Cosmic Signs of Vedic Influence", HI: "१२ राशियों का आध्यात्मिक प्रभाव" },
  rashiFalDesc: { EN: "Click on your Rashi (Zodiac Sign) from the 12 divisions below to check live astral alignment and daily Vedic astrological guidance powered by Brahma AI.", HI: "नक्षत्रों की स्थिति और ब्रह्म AI द्वारा संचालित दैवीय दैनिक मार्गदर्शन जानने के लिए नीचे दी गई १२ राशियों में से अपनी राशि पर क्लिक करें।" },
  consultingStars: { EN: "Querying cosmic patterns via Brahma AI...", HI: "ब्रह्म AI के माध्यम से आज के राशिफल का संकलन..." },
  viewingResult: { EN: "Daily Astro Alignment", HI: "दैनिक नक्षत्र फल" },
  rashiRuler: { EN: "Ruling Planet", HI: "स्वामी ग्रह" },
  rashiElement: { EN: "Element", HI: "प्राकृतिक तत्व" },
  dateRange: { EN: "Birth Date Cycle", HI: "जन्म तिथि चक्र" },
  closeButton: { EN: "Close Alignment", HI: "मार्गदर्शन बंद करें" },
  copied: { EN: "Copied Rashifal text successfully!", HI: "राशिफल सफलतापूर्वक कॉपी किया गया!" },
  copyButton: { EN: "Copy Horoscope", HI: "फल विवरण कॉपी करें" },
  shareFallback: { EN: "Horoscope links shared!", HI: "राशिफल साझा किया गया!" },
  offlinePrediction: { EN: "Computed Local Astral Metrics", HI: "स्थानीय गणना द्वारा संचालित राशिफल प्राप्त हुआ" }
};

const PANCHANGA_EXPLANATIONS = {
  tithiTitle: { EN: "Lunar Tithi (Vidhithi) Mechanics", HI: "तिथि एवं पक्ष विज्ञान" },
  tithiBody: {
    EN: "A Tithi is a lunar day calculated from the elongation angle between the Sun and the Moon. Each 12° increase in separation marks one Tithi. Shukla Paksha indicates the waxing bright half (leading to Purnima / Full Moon), representing creation, expansion, and outward activity. Krishna Paksha indicates the waning dark half (leading to Amavasya / New Moon), representing inward reflection, purification, and spiritual absorption.",
    HI: "पंचांग में तिथि सूर्य और चंद्रमा के मध्य के कोणीय अंतर (Elongation) से निर्धारित होती है। प्रत्येक १२ अंश का अंतर एक तिथि कहलाता है। शुक्ल पक्ष का अर्थ चंद्रमा का बढ़ता चरण (पूर्णिमा की ओर) है, जिसे सृजन और सकारात्मक ऊर्जा का प्रतीक माना जाता है। कृष्ण पक्ष घटता चरण (अमावस्या की ओर) है, जो ध्यान, आंतरिक शुद्धि और आत्म-मंथन के लिए उत्तम है।"
  },
  masaTitle: { EN: "Vedic Maas (Lunar Month) Cycle", HI: "वैदिक मास (माह) का खगोलीय आधार" },
  masaBody: {
    EN: "A Vedic lunar month is named after the Nakshatra (lunar mansion) in which the Moon is located at the exact moment of the Purnima (Full Moon). For instance, Jyeshtha Maas is named so because the Moon resides near the Jyeshtha nakshatra on Purnima. Each month holds distinct astronomical energies, seasonal shifts, and cultural festivals linked directly to nature's biological rhythms.",
    HI: "वैदिक हिंदू पंचांग में बारह महीनों का नामकरण उस नक्षत्र (नक्षत्र मंडल) के आधार पर होता है जिसमें पूर्णिमा के दिन चंद्रमा स्थित होता है। उदाहरण के लिए, ज्येष्ठ मास की पूर्णिमा को चंद्रमा 'ज्येष्ठ' नक्षत्र के समीप होता है। प्रत्येक मास का अपना विशिष्ट खगोलीय प्रभाव, ऋतु परिवर्तन और जैविक महत्त्व होता है।"
  },
  samvatTitle: { EN: "Vedic Eras (Samvatsar Systems)", HI: "पारंपरिक संवत्सर और काल गणना" },
  samvatBody: {
    EN: "Vikram Samvat (+57 years over Gregorian) was established in 57 BCE by King Vikramaditya of Ujjain to honor sovereignty, dharma, and defense of the realm. Shaka Samvat (-78 years from Gregorian), initiated in 78 CE by King Shalivahana, is the highly precise astronomical standard of India used for astronomical and cosmic calculations.",
    HI: "विक्रम संवत् (ग्रेगोरियन से +५७ वर्ष आगे) की शुरुआत ईसा पूर्व ५५ या ५७ में उज्जैन के चक्रवर्ती सम्राट विक्रमादित्य ने धर्म, संप्रभुता और राष्ट्र रक्षा के उपलक्ष्य में की थी। शक संवत् (ग्रेगोरियन से -७८ वर्ष पीछे) की स्थापना ईस्वी सन् ७८ में राजा शालिवाहन ने की थी, जो अत्यधिक सटीक खगोलीय गणनाओं के लिए भारत का राष्ट्रीय संवत है।"
  }
};

const HAVAN_MANTRAS = [
  {
    name: { EN: "Agnihotra Prarthana", HI: "अग्निहोत्र आहुति" },
    text: "ॐ अग्नये स्वाहा, इदम् अग्नये इदम् न मम। ॐ प्रजापतये स्वाहा, इदम् प्रजापतये इदम् न मम स्वाहा॥",
    meaning: {
      EN: "This offering is dedicated to Agni (the divine sacred fire) and Prajapati (the cosmic creator of universe). It is for them, not for my ego.",
      HI: "यह पावन आहुति अग्नि देव तथा प्रजापति देव के निमित्त है। यह समूची आहुति ईश्वरीय शक्तियों को समर्पित है, मेरे अहंकार (ममत्व) के लिए नहीं।"
    }
  },
  {
    name: { EN: "Gayatri Mahamantra", HI: "गायत्री महामंत्र" },
    text: "ॐ भूर्भवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियों यो नः प्रचोदयात् स्वाहा॥",
    meaning: {
      EN: "We meditate on the supreme radiant, life-giving light of the divine sun of consciousness. May It guide and purify our intellect.",
      HI: "हम उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, तेजस्वी श्रेष्ठ परमात्मा के पावन तेज का ध्यान करते हैं जो हमारी बुद्धियों को सत्कर्मों में प्रेरित करे।"
    }
  },
  {
    name: { EN: "Mahamrityunjaya Mantra", HI: "महामृत्युंजय मंत्र" },
    text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् स्वाहा॥",
    meaning: {
      EN: "We worship the three-eyed Lord Shiva, fragrant and nourishing. May he release us from the bondage of mortality and bless us with immortality.",
      HI: "हम त्रिगुणमय त्रिनेत्रधारी सुगन्धित और पुष्टिदाता शिव जी की वंदना करते हैं। वे हमें मृत्यु के सांसारिक बंधनों से मुक्त कर अमृतत्व की ओर ले जाएं।"
    }
  }
];

interface Rashi {
  id: string;
  name: { EN: string; HI: string };
  sanskritName: { EN: string; HI: string };
  symbol: string;
  dateRange: { EN: string; HI: string };
  ruler: { EN: string; HI: string };
  element: { EN: string; HI: string };
  elementId: 'fire' | 'earth' | 'air' | 'water';
  colorRef: string;
}

const RASHIS: Rashi[] = [
  {
    id: 'aries',
    name: { EN: "Aries", HI: "मेष" },
    sanskritName: { EN: "Mesha", HI: "मेष" },
    symbol: "♈",
    dateRange: { EN: "Mar 21 - Apr 19", HI: "२१ मार्च - १९ अप्रैल" },
    ruler: { EN: "Mars (Mangal)", HI: "मंगल" },
    element: { EN: "Fire (Agni)", HI: "अग्नि" },
    elementId: 'fire',
    colorRef: "from-orange-500/10 to-transparent border-orange-500/20 hover:border-orange-500 text-orange-600 dark:text-orange-400"
  },
  {
    id: 'taurus',
    name: { EN: "Taurus", HI: "वृषभ" },
    sanskritName: { EN: "Vrishabha", HI: "वृषभ" },
    symbol: "♉",
    dateRange: { EN: "Apr 20 - May 20", HI: "२० अप्रैल - २० मई" },
    ruler: { EN: "Venus (Shukra)", HI: "शुक्र" },
    element: { EN: "Earth (Prithvi)", HI: "पृथ्वी" },
    elementId: 'earth',
    colorRef: "from-emerald-500/10 to-transparent border-emerald-500/20 hover:border-emerald-500 text-emerald-600 dark:text-emerald-400"
  },
  {
    id: 'gemini',
    name: { EN: "Gemini", HI: "मिथुन" },
    sanskritName: { EN: "Mithuna", HI: "मिथुन" },
    symbol: "♊",
    dateRange: { EN: "May 21 - Jun 20", HI: "२१ मई - २० जून" },
    ruler: { EN: "Mercury (Budh)", HI: "बुध" },
    element: { EN: "Air (Vayu)", HI: "वायु" },
    elementId: 'air',
    colorRef: "from-sky-500/10 to-transparent border-sky-500/20 hover:border-sky-500 text-sky-600 dark:text-sky-450"
  },
  {
    id: 'cancer',
    name: { EN: "Cancer", HI: "कर्क" },
    sanskritName: { EN: "Karka", HI: "कर्क" },
    symbol: "♋",
    dateRange: { EN: "Jun 21 - Jul 22", HI: "२१ जून - २२ जुलाई" },
    ruler: { EN: "Moon (Chandra)", HI: "चंद्र" },
    element: { EN: "Water (Jal)", HI: "जल" },
    elementId: 'water',
    colorRef: "from-blue-500/10 to-transparent border-blue-500/20 hover:border-blue-500 text-blue-600 dark:text-blue-450"
  },
  {
    id: 'leo',
    name: { EN: "Leo", HI: "सिंह" },
    sanskritName: { EN: "Simha", HI: "सिंह" },
    symbol: "♌",
    dateRange: { EN: "Jul 23 - Aug 22", HI: "२३ जुलाई - २२ अगस्त" },
    ruler: { EN: "Sun (Surya)", HI: "सूर्य" },
    element: { EN: "Fire (Agni)", HI: "अग्नि" },
    elementId: 'fire',
    colorRef: "from-amber-500/10 to-transparent border-amber-500/20 hover:border-amber-500 text-amber-600 dark:text-amber-400"
  },
  {
    id: 'virgo',
    name: { EN: "Virgo", HI: "कन्या" },
    sanskritName: { EN: "Kanya", HI: "कन्या" },
    symbol: "♍",
    dateRange: { EN: "Aug 23 - Sep 22", HI: "२३ अगस्त - २२ सितंबर" },
    ruler: { EN: "Mercury (Budh)", HI: "बुध" },
    element: { EN: "Earth (Prithvi)", HI: "पृथ्वी" },
    elementId: 'earth',
    colorRef: "from-teal-500/10 to-transparent border-teal-500/20 hover:border-teal-500 text-teal-600 dark:text-teal-400"
  },
  {
    id: 'libra',
    name: { EN: "Libra", HI: "तुला" },
    sanskritName: { EN: "Tula", HI: "तुला" },
    symbol: "♎",
    dateRange: { EN: "Sep 23 - Oct 22", HI: "२३ सितंबर - २२ अक्टूबर" },
    ruler: { EN: "Venus (Shukra)", HI: "शुक्र" },
    element: { EN: "Air (Vayu)", HI: "वायु" },
    elementId: 'air',
    colorRef: "from-indigo-500/10 to-transparent border-indigo-500/20 hover:border-indigo-500 text-indigo-600 dark:text-indigo-400"
  },
  {
    id: 'scorpio',
    name: { EN: "Scorpio", HI: "वृश्चिक" },
    sanskritName: { EN: "Vrishchika", HI: "वृश्चिक" },
    symbol: "♏",
    dateRange: { EN: "Oct 23 - Nov 21", HI: "२३ अक्टूबर - २१ नवंबर" },
    ruler: { EN: "Mars & Ketu", HI: "मंगल और केतु" },
    element: { EN: "Water (Jal)", HI: "जल" },
    elementId: 'water',
    colorRef: "from-cyan-500/10 to-transparent border-cyan-500/20 hover:border-cyan-500 text-cyan-600 dark:text-cyan-450"
  },
  {
    id: 'sagittarius',
    name: { EN: "Sagittarius", HI: "धनु" },
    sanskritName: { EN: "Dhanu", HI: "धनु" },
    symbol: "♐",
    dateRange: { EN: "Nov 22 - Dec 21", HI: "२२ नवंबर - २१ दिसंबर" },
    ruler: { EN: "Jupiter (Guru)", HI: "गुरु" },
    element: { EN: "Fire (Agni)", HI: "अग्नि" },
    elementId: 'fire',
    colorRef: "from-rose-500/10 to-transparent border-rose-500/20 hover:border-rose-500 text-rose-600 dark:text-rose-400"
  },
  {
    id: 'capricorn',
    name: { EN: "Capricorn", HI: "मकर" },
    sanskritName: { EN: "Makara", HI: "मकर" },
    symbol: "♑",
    dateRange: { EN: "Dec 22 - Jan 19", HI: "२२ दिसंबर - १९ जनवरी" },
    ruler: { EN: "Saturn (Shani)", HI: "शनि" },
    element: { EN: "Earth (Prithvi)", HI: "पृथ्वी" },
    elementId: 'earth',
    colorRef: "from-stone-500/10 to-transparent border-stone-500/20 hover:border-stone-500 text-stone-600 dark:text-stone-400"
  },
  {
    id: 'aquarius',
    name: { EN: "Aquarius", HI: "कुंभ" },
    sanskritName: { EN: "Kumbha", HI: "कुंभ" },
    symbol: "♒",
    dateRange: { EN: "Jan 20 - Feb 18", HI: "२० जनवरी - १८ फरवरी" },
    ruler: { EN: "Saturn & Rahu", HI: "शनि और राहु" },
    element: { EN: "Air (Vayu)", HI: "वायु" },
    elementId: 'air',
    colorRef: "from-violet-500/10 to-transparent border-violet-500/20 hover:border-violet-500 text-violet-600 dark:text-violet-400"
  },
  {
    id: 'pisces',
    name: { EN: "Pisces", HI: "मीन" },
    sanskritName: { EN: "Meena", HI: "मीन" },
    symbol: "♓",
    dateRange: { EN: "Feb 19 - Mar 20", HI: "१९ फरवरी - २० मार्च" },
    ruler: { EN: "Jupiter (Guru)", HI: "गुरु" },
    element: { EN: "Water (Jal)", HI: "जल" },
    elementId: 'water',
    colorRef: "from-purple-500/10 to-transparent border-purple-500/20 hover:border-purple-500 text-purple-600 dark:text-purple-400"
  }
];

// Offline Astro Generator (Graceful degradation backup)
const getOfflineRashifal = (rashi: Rashi, dateStr: string, language: 'EN' | 'HI'): string => {
  const dIndex = new Date().getDate();
  
  const SUVICHARS_EN = [
    "Concentrate on your duty, not on its fruits. True strength lies in peaceful focus.",
    "A quiet mind is the best sanctuary. Practice dhyana for 10 minutes today.",
    "Perform every action with a heart centered on the divine, yielding attachment to results.",
    "Purity of speech and harmony of thoughts bring prosperity to all aspects of life.",
    "The divine spark resides within you. Trust your higher intellect (Buddhi) in times of doubt."
  ];

  const SUVICHARS_HI = [
    "कर्म पर ध्यान दें, उसके फल पर नहीं। सच्ची शक्ति शांत एकाग्रता में निहित है।",
    "शांत मन सबसे बड़ा मंदिर है। आज १० मिनट के लिए ध्यान (ध्यान) का अभ्यास करें।",
    "सभी कर्मों को परमात्मा में केंद्रित होकर करें, फल की इच्छा का त्याग करें।",
    "वाणी की पवित्रता और विचारों की समरसता जीवन के सभी क्षेत्रों में समृद्धि लाती है।",
    "दिव्य प्रकाश आपके भीतर है। संदेह के समय अपनी उच्च बुद्धि (बुद्धि) पर विश्वास करें।"
  ];

  const templatesEN = [
    `The planetary configurations today bring immense spiritual clarity and focus to your sign, ${rashi.sanskritName.EN}. It is an auspicious day for learning sacred scriptures or commencing new ritual practices. In your professional sphere, your intelligence and calm composure will draw praise. Keep hydrated and practice deep breathing during periods of high mental load. Your spiritual connections with family members will grow deeper.`,
    `A powerful divine grace surrounds your actions today, ${rashi.sanskritName.EN}. The cosmic alignment indicates an excellent phase for clearing old mental clutter and focusing on self-realization (Atma-Jnana). Financial gains or positive career developments are on the cards; stay steadfast and truth-oriented in dealings. Health-wise, take care of your alignment during sitting and meditation. Pay special attention to listening to elders with reverence.`,
    `Today requires balanced action (Sattva). Refrain from hasty decisions in relationships or finance. An ancient wisdom or guidance from a spiritual mentor (Guru) will illuminate your path for ${rashi.sanskritName.EN} and resolve an ongoing dilemma. Work-life-spirit balance is highly favorable today. Your focus on spiritual chanting or Stotra recitation will yield absolute inner peace and dissolve stress. Share a warm meal with loved ones.`,
    `The transit of planets indicates a period of auspicious growth and creative expansion for ${rashi.sanskritName.EN}. Your throat chakra is energized (Saraswati energy)—perfect for presenting ideas, debating, or writing. Maintain a humble and gentle tone. Dedicate some evening hours to lighting a ghee lamp and sitting in silent introspection. Rest well to maintain your physical vitality and glowing energy.`
  ];

  const templatesHI = [
    `आज ग्रहों की स्थिति आपकी राशि ${rashi.sanskritName.HI} के चक्रों में अत्यधिक आध्यात्मिक स्पष्टता और एकाग्रता ला रही है। पवित्र शास्त्रों का अध्ययन करने या नए अनुर्णों को शुरू करने के लिए यह एक अत्यंत शुभ दिन है। आपके कार्यक्षेत्र में, आपकी बुद्धि और शांत व्यवहार की सराहना होगी। शरीर में जलीकरण बनाए रखें और मानसिक दबाव के समय गहरी सांस लेने का अभ्यास करें। पारिवारिक संबंधों में स्नेह बढ़ेगा।`,
    `आपके सभी प्रयासों में आज दैवीय कृपा स्पष्ट है, जो ${rashi.sanskritName.HI} राशि पर सकारात्मक प्रभाव डाल रही है। ब्रह्मांडीय संरेखण दर्शाते हैं कि आज पुराने विचारों के कोलाहल को दूर करने और आत्म-ज्ञान पर ध्यान केंद्रित करने का सर्वोत्तम अवसर है। आर्थिक लाभ या करियर में सकारात्मक विकास के योग हैं; सच्चाई और ईमानदारी बनाए रखें। ध्यान में बैठते समय मेरुदंड सीधा रखें। बड़ों की बातों को श्रद्धापूर्वक सुनने पर विशेष ध्यान दें।`,
    `आज का दिन संतुलन (सत्व गुण) की मांग करता है। रिश्तों या आर्थिक मामलों में जल्दबाजी में निर्णय लेने से बचें। किसी आध्यात्मिक संरक्षक (गुरु) का मार्गदर्शन ${rashi.sanskritName.HI} राशि के मार्ग को आलोकित करेगा। कार्यक्षेत्र में प्रगति होगी। मंत्रोच्चार या स्तोत्र पाठ करने से आपको परम मानसिक शांति मिलेगी और तनाव दूर होगा। आज शाम को परिवार के साथ मंदिर अवश्य जाएं।`,
    `ग्रहों का गोचर आज ${rashi.sanskritName.HI} राशि के जातक के जीवन में मांगलिक ऊर्जा और रचनात्मक विस्तार का मार्ग प्रशस्त कर रहा है। आज आपकी वाणी में माँ सरस्वती का वास रहेगा—विचारों को प्रस्तुत करने या संवाद के लिए सर्वोत्तम समय है। सदैव विनम्र और मधुर वाणी का प्रयोग करें। संध्या काल में घर में घी का दीपक जलाएं और कुछ समय मौन ध्यान लगाएं। आरोग्य उत्तम रहेगा।`
  ];

  const rawPred = language === 'HI' 
    ? templatesHI[dIndex % templatesHI.length] 
    : templatesEN[dIndex % templatesEN.length];

  const suvichar = language === 'HI'
    ? SUVICHARS_HI[dIndex % SUVICHARS_HI.length]
    : SUVICHARS_EN[dIndex % SUVICHARS_EN.length];

  return `${rawPred}\n\n🌟 **${language === 'HI' ? 'अमृत विचार' : 'Daily Wisdom'}:** "${suvichar}"`;
};

const VEDIC_QUOTES = {
  EN: [
    "The truth is one, but the wise refer to it by many names.",
    "Let noble thoughts come to us from all sides.",
    "The non-permanent appearance of happiness and distress, and their disappearance in due course, are like the appearance and disappearance of winter and summer seasons.",
  ],
  HI: [
    "सत्य एक है, परन्तु ज्ञानी उसे अनेक नामों से जानते हैं।",
    "हमारे पास चारों ओर से कल्याणकारी विचार आते रहें।",
    "सुख-दुःख का आना-जाना सर्दी-गर्मी के आने-जाने के समान है, इसलिए इन्हें सहन करना सीखना चाहिए।",
  ]
};

const RashiElementIcon = ({ element }: { element: 'fire' | 'earth' | 'air' | 'water' }) => {
  switch (element) {
    case 'fire': return <Flame className="w-4 h-4 text-orange-500" />;
    case 'earth': return <Activity className="w-4 h-4 text-emerald-500" />;
    case 'air': return <Wind className="w-4 h-4 text-sky-400" />;
    case 'water': return <Droplets className="w-4 h-4 text-blue-400" />;
  }
};

const getRashiGlowClass = (rashiId: string) => {
  switch (rashiId) {
    case 'aries': return 'hover:shadow-[0_0_25px_-4px_rgba(249,115,22,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(249,115,22,0.3)]';
    case 'taurus': return 'hover:shadow-[0_0_25px_-4px_rgba(16,185,129,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(16,185,129,0.3)]';
    case 'gemini': return 'hover:shadow-[0_0_25px_-4px_rgba(14,165,233,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(14,165,233,0.3)]';
    case 'cancer': return 'hover:shadow-[0_0_25px_-4px_rgba(59,130,246,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(59,130,246,0.3)]';
    case 'leo': return 'hover:shadow-[0_0_25px_-4px_rgba(245,158,11,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(245,158,11,0.3)]';
    case 'virgo': return 'hover:shadow-[0_0_25px_-4px_rgba(20,184,166,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(20,184,166,0.3)]';
    case 'libra': return 'hover:shadow-[0_0_25px_-4px_rgba(79,70,229,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(79,70,229,0.3)]';
    case 'scorpio': return 'hover:shadow-[0_0_25px_-4px_rgba(6,182,212,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(6,182,212,0.3)]';
    case 'sagittarius': return 'hover:shadow-[0_0_25px_-4px_rgba(244,63,94,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(244,63,94,0.3)]';
    case 'capricorn': return 'hover:shadow-[0_0_25px_-4px_rgba(120,113,108,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(120,113,108,0.3)]';
    case 'aquarius': return 'hover:shadow-[0_0_25px_-4px_rgba(139,92,246,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(139,92,246,0.3)]';
    case 'pisces': return 'hover:shadow-[0_0_25px_-4px_rgba(168,85,247,0.45)] dark:hover:shadow-[0_0_25px_-4px_rgba(168,85,247,0.3)]';
    default: return 'hover:shadow-[0_0_25px_-4px_rgba(245,158,11,0.4)]';
  }
};

interface RashiCardItemProps {
  rashi: Rashi;
  index: number;
  language: 'EN' | 'HI';
  currentFont: string;
  isFetching: boolean;
  selectedRashi: Rashi | null;
  activeTooltipId: string | null;
  setActiveTooltipId: (id: string | null) => void;
  handleRashiClick: (rashi: Rashi) => void;
  startPress: (rashiId: string) => void;
  endPress: () => void;
  getTooltipPositionClass: (index: number) => string;
}

const RashiCardItem: React.FC<RashiCardItemProps> = ({
  rashi,
  index,
  language,
  currentFont,
  isFetching,
  selectedRashi,
  activeTooltipId,
  setActiveTooltipId,
  handleRashiClick,
  startPress,
  endPress,
  getTooltipPositionClass,
}) => {
  const isThisCardFetching = selectedRashi?.id === rashi.id && isFetching;

  // 3D Motion values for tilt relative to element center
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth transform mappings with spring constraints
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  
  // Dynamic scale/shadow effects integrated into the tilt motion
  const scale = useSpring(1, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isFetching) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseEnter = () => {
    setActiveTooltipId(rashi.id);
    if (!isFetching) {
      scale.set(1.04);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    scale.set(1);
    setActiveTooltipId(null);
    endPress();
  };

  return (
    <motion.div
      id={`rashi_card_${rashi.id}`}
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.93 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: "spring",
            stiffness: 110,
            damping: 15
          }
        }
      }}
      role="button"
      tabIndex={0}
      onClick={() => !isFetching && handleRashiClick(rashi)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isFetching) handleRashiClick(rashi);
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={() => startPress(rashi.id)}
      onTouchEnd={endPress}
      onMouseDown={() => startPress(rashi.id)}
      onMouseUp={endPress}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={`relative group p-4 sm:p-5 rounded-2xl border flex flex-col items-center justify-center text-center cursor-pointer bg-gradient-to-b transition-all duration-300 shadow-sm hover:shadow-xl ${getRashiGlowClass(rashi.id)} ${
        isThisCardFetching
          ? 'ring-2 ring-saffron border-saffron-dark scale-95 dark:ring-gold-DEFAULT/70'
          : rashi.colorRef
      } ${isFetching && !isThisCardFetching ? 'opacity-40 cursor-not-allowed filter grayscale-[10%]' : ''}`}
      whileHover={isFetching ? {} : { 
        y: [0, -4, -1, -4, 0],
        transition: {
          y: {
            repeat: Infinity,
            duration: 2.8,
            ease: "easeInOut"
          }
        }
      }}
    >
      {/* Loader Overlay directly on the clicked card */}
      {isThisCardFetching && (
        <div className="absolute inset-0 bg-white/75 dark:bg-navy-dark/85 backdrop-blur-[1.5px] rounded-2xl z-20 flex flex-col items-center justify-center space-y-1">
          <Loader2 className="w-5 h-5 text-saffron-dark dark:text-gold-light animate-spin" />
          <span className="text-[8px] font-black tracking-widest text-saffron-dark dark:text-gold-light uppercase font-sans animate-pulse">
            {language === 'HI' ? "संरेखण..." : "SYNCING..."}
          </span>
        </div>
      )}

      {/* Floating Detailed Astro Info Tooltip */}
      <div 
        className={`${getTooltipPositionClass(index)} ${
          activeTooltipId === rashi.id && !isFetching
            ? 'opacity-100 scale-100 translate-y-0 visible pointer-events-auto' 
            : 'opacity-0 scale-95 translate-y-2 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-hover:visible'
        }`}
        onClick={(e) => e.stopPropagation()}
        style={{ transform: 'translateZ(30px)' }}
      >
        {/* Visual Gold Crest accent bar */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-saffron via-gold-DEFAULT to-teal-DEFAULT rounded-t-2xl" />
        
        {/* Tooltip Header */}
        <div className="flex justify-between items-center pb-2 mb-2.5 border-b border-gray-150 dark:border-navy-DEFAULT">
          <span className="font-bold text-navy-dark dark:text-white flex items-center gap-1 select-none">
            <span>{rashi.symbol}</span>
            <span className={`${currentFont}`}>
              {language === 'HI' ? rashi.name.HI : rashi.name.EN}
            </span>
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider bg-saffron-light dark:bg-navy-dark px-1.5 py-0.5 rounded text-saffron-dark dark:text-gold-light select-none">
            {language === 'HI' ? rashi.sanskritName.EN : rashi.sanskritName.HI}
          </span>
        </div>

        {/* Tooltip details list */}
        <div className="space-y-3">
          {/* Date Cycle */}
          <div className="flex items-start gap-2">
            <Calendar className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 dark:text-gray-500 leading-none">
                {language === 'HI' ? "तिथि सीमा" : "Date Range"}
              </p>
              <p className="text-xs font-bold leading-normal mt-0.5 text-navy-dark dark:text-gray-100">
                {language === 'HI' ? rashi.dateRange.HI : rashi.dateRange.EN}
              </p>
            </div>
          </div>

          {/* Ruling Planet */}
          <div className="flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 dark:text-gray-500 leading-none">
                {language === 'HI' ? "स्वामी ग्रह" : "Ruling Planet"}
              </p>
              <p className="text-xs font-bold leading-normal mt-0.5 text-navy-dark dark:text-gray-100">
                {language === 'HI' ? rashi.ruler.HI : rashi.ruler.EN}
              </p>
            </div>
          </div>

          {/* Element */}
          <div className="flex items-start gap-2">
            <div className="shrink-0 mt-0.5">
              <RashiElementIcon element={rashi.elementId} />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 dark:text-gray-500 leading-none">
                {language === 'HI' ? "तत्व" : "Element"}
              </p>
              <p className="text-xs font-bold leading-normal mt-0.5 text-navy-dark dark:text-gray-100">
                {language === 'HI' ? rashi.element.HI : rashi.element.EN}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Micro Info Trigger Button (helps mobile access & explicit trigger) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!isFetching) {
            setActiveTooltipId(activeTooltipId === rashi.id ? null : rashi.id);
          }
        }}
        className="absolute top-1.5 left-1.5 p-0.5 rounded-full hover:bg-gray-100/60 dark:hover:bg-navy-dark/60 text-gray-400 dark:text-gray-500 hover:text-saffron dark:hover:text-gold-light z-20 cursor-pointer transition-colors"
        title={language === 'HI' ? 'विवरण' : 'Details'}
        disabled={isFetching}
        style={{ transform: 'translateZ(20px)' }}
      >
        <Info className="w-3.5 h-3.5" />
      </button>

      {/* Rashi Emblem Symbol */}
      <div 
        className="text-4.5xl select-none mb-1.5 group-hover:scale-115 transition-transform duration-300"
        style={{ transform: 'translateZ(15px)' }}
      >
        {rashi.symbol}
      </div>
      
      {/* Rashi English & Hindi Names */}
      <span 
        className={`text-[15px] font-extrabold ${currentFont} tracking-tight`}
        style={{ transform: 'translateZ(10px)' }}
      >
        {language === 'HI' ? rashi.name.HI : rashi.name.EN}
      </span>
      
      {/* Sanskrit transliterated name */}
      <span 
        className="text-[10px] font-mono opacity-80 uppercase tracking-widest block mt-0.5"
        style={{ transform: 'translateZ(8px)' }}
      >
        {language === 'HI' ? rashi.sanskritName.EN : rashi.sanskritName.HI}
      </span>

      {/* Micro element badge */}
      <div 
        className="absolute top-1.5 right-1.5 opacity-80"
        style={{ transform: 'translateZ(10px)' }}
      >
        <RashiElementIcon element={rashi.elementId} />
      </div>
      
      {/* Birth ranges tooltip text */}
      <span 
        className="text-[9px] text-gray-400 dark:text-gray-400 mt-1 block font-medium"
        style={{ transform: 'translateZ(5px)' }}
      >
        {language === 'HI' ? rashi.dateRange.HI : rashi.dateRange.EN}
      </span>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const { language, setLanguage, userProfile, setUserProfile, scriptureFontSize } = useContext(AppContext) as AppContextType;
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isEditProfileOpen, setEditProfileOpen] = useState(false);
  const [selectedRashi, setSelectedRashi] = useState<Rashi | null>(null);
  const [isRashifalModalOpen, setRashifalModalOpen] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [rashifalResult, setRashifalResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [isOfflineResult, setIsOfflineResult] = useState(false);
  const [activeTeaching, setActiveTeaching] = useState<'dharma' | 'vachana' | 'bhakti'>('dharma');
  const [isMantraChanting, setIsMantraChanting] = useState(false);
  const [isGregorianInfoOpen, setIsGregorianInfoOpen] = useState(false);
  const [isPanchangaInfoOpen, setIsPanchangaInfoOpen] = useState(false);

  // 🧘 Interactive Dainik Sadhana (Daily Spiritual Core) State Engines
  const [sadhanaTab, setSadhanaTab] = useState<'pranayama' | 'havan'>('pranayama');
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathState, setBreathState] = useState<'idle' | 'inhale' | 'hold_in' | 'exhale' | 'hold_out'>('idle');
  const [breathSecondsLeft, setBreathSecondsLeft] = useState(4);
  const [completedBreathRounds, setCompletedBreathRounds] = useState(0);
  const [havanGheeCount, setHavanGheeCount] = useState(0);
  const [isHavanFlaring, setIsHavanFlaring] = useState(false);
  const [selectedHavanMantra, setSelectedHavanMantra] = useState(0);

  // Dynamic Pranayama Breathing State Machine Hook
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isBreathing) {
      interval = setInterval(() => {
        setBreathSecondsLeft((prev) => {
          if (prev <= 1) {
            setBreathState((currentState) => {
              switch (currentState) {
                case 'idle':
                  setBreathSecondsLeft(4);
                  return 'inhale';
                case 'inhale':
                  setBreathSecondsLeft(4);
                  return 'hold_in';
                case 'hold_in':
                  setBreathSecondsLeft(4);
                  return 'exhale';
                case 'exhale':
                  setBreathSecondsLeft(4);
                  return 'hold_out';
                case 'hold_out':
                  setBreathSecondsLeft(4);
                  setCompletedBreathRounds((rounds) => rounds + 1);
                  return 'inhale';
                default:
                  setBreathSecondsLeft(4);
                  return 'idle';
              }
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setBreathState('idle');
      setBreathSecondsLeft(4);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isBreathing]);

  // Rich Rashi Info Tooltips States (for hover, long-press, and mobile gestures)
  const [activeTooltipId, setActiveTooltipId] = useState<string | null>(null);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);

  // Dynamic Outside Click & Scroll Register to dismiss any open tooltips seamlessly
  useEffect(() => {
    const dismissTooltips = () => {
      setActiveTooltipId(null);
    };
    window.addEventListener('click', dismissTooltips);
    window.addEventListener('scroll', dismissTooltips, { passive: true });
    return () => {
      window.removeEventListener('click', dismissTooltips);
      window.removeEventListener('scroll', dismissTooltips);
    };
  }, []);

  const startPress = (rashiId: string) => {
    if (longPressTimer) clearTimeout(longPressTimer);
    const timer = setTimeout(() => {
      setActiveTooltipId(rashiId);
    }, 450); // 450ms hold triggers the descriptive info overlay
    setLongPressTimer(timer);
  };

  const endPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  // Safe Tooltip alignment calculations to prevent viewport border clipping across breakpoints
  const getTooltipPositionClass = (index: number) => {
    let positionClass = "absolute bottom-full mb-3.5 w-52 p-3.5 rounded-2xl border border-saffron/20 dark:border-gold-DEFAULT/25 bg-white/98 dark:bg-navy-dark/98 backdrop-blur-md shadow-2xl text-left z-35 transition-all duration-300 pointer-events-none ";
    
    // Mobile alignment (3 cols)
    if (index % 3 === 0) {
      positionClass += "left-0 translate-x-0 origin-bottom-left ";
    } else if (index % 3 === 2) {
      positionClass += "right-0 translate-x-0 origin-bottom-right ";
    } else {
      positionClass += "left-1/2 -translate-x-1/2 origin-bottom ";
    }
    
    // Responsive overrides for 4-column alignment
    if (index % 4 === 0) {
      positionClass += "sm:left-0 sm:translate-x-0 sm:right-auto sm:origin-bottom-left ";
    } else if (index % 4 === 3) {
      positionClass += "sm:right-0 sm:translate-x-0 sm:left-auto sm:origin-bottom-right ";
    } else {
      positionClass += "sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:origin-bottom ";
    }
    
    // Responsive overrides for 6-column alignment
    if (index % 6 === 0) {
      positionClass += "md:left-0 md:translate-x-0 md:right-auto md:origin-bottom-left ";
    } else if (index % 6 === 5) {
      positionClass += "md:right-0 md:translate-x-0 md:left-auto md:origin-bottom-right ";
    } else {
      positionClass += "md:left-1/2 md:-translate-x-1/2 md:right-auto md:origin-bottom ";
    }
    
    return positionClass;
  };

  // Panchanga hook (Connected dynamically to users system clock)
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Keep internal clock synced perfectly to provide real-time updates
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const panchanga = getPanchanga(currentTime, language);
  const dailyQuote = VEDIC_QUOTES[language][currentTime.getDate() % VEDIC_QUOTES[language].length];
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';
  const welcomeMessage = language === 'HI' ? `${userProfile?.name || 'भक्त'}` : `${userProfile?.name || 'Bhakta'}`;

  // Dynamic Gregorian Details calculations
  const isLeapYear = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  const getDayOfYear = (d: Date): number => {
    const start = new Date(d.getFullYear(), 0, 0);
    const diff = (d.getTime() - start.getTime()) + ((start.getTimezoneOffset() - d.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
  };

  const gYear = currentTime.getFullYear();
  const gMonth = currentTime.getMonth();
  const gDayOfWeek = currentTime.getDay();
  const isLeap = isLeapYear(gYear);
  const totalDays = isLeap ? 366 : 365;
  const numDayOfYear = getDayOfYear(currentTime);
  const percentProgress = Math.round((numDayOfYear / totalDays) * 100);

  const WEEKDAY_ASTRONOMY_DETAILS = [
    {
      EN: {
        body: "Sunday is named after the Sun (Surya in Sanskrit / Sol in Latin). Physically, the Sun is a G-type main-sequence star containing 99.8% of the Solar System's mass, generating light that sustains all life on Earth.",
        origin: "Sunday"
      },
      HI: {
        body: "रविवार का नाम सूर्य देव के नाम पर स्थापित है। विज्ञान में सूर्य हमारे सौरमंडल का केंद्र और ऊर्जा का मुख्य स्रोत है। यह जीवन, तेज और प्रकाश का आधार है।",
        origin: "रविवार"
      }
    },
    {
      EN: {
        body: "Monday is named after the Moon (Chandra in Sanskrit / Luna in Latin). The Earth's only natural satellite, it influences ocean tides and stabilizes Earth's axial wobble, governing natural biological biorhythms.",
        origin: "Monday"
      },
      HI: {
        body: "सोमवार का नाम चंद्र देव (सोम) के नाम पर है। चंद्रमा पृथ्वी का एकमात्र उपग्रह है, जो गुरुत्वाकर्षण द्वारा समुद्र में ज्वार-भाटा और पृथ्वी के ऋतु चक्र को संतुलित करता है।",
        origin: "सोमवार"
      }
    },
    {
      EN: {
        body: "Tuesday is Mars's Day (Mangala in Sanskrit). Mars is the fourth planet from the Sun, known as the Red Planet due to iron oxide deposits on its surface. It symbolizes dynamic physical drive and cosmic fire.",
        origin: "Tuesday"
      },
      HI: {
        body: "मंगलवार का नाम मंगल ग्रह और मंगल देव के नाम पर है। इसे सौरमंडल का 'लाल ग्रह' कहा जाता है क्योंकि इसकी सतह पर भारी मात्रा में आयरन ऑक्साइड पाया जाता है। यह साहस और उत्साह का द्योतक है।",
        origin: "मंगलवार"
      }
    },
    {
      EN: {
        body: "Wednesday is Mercury's Day (Budha in Sanskrit). Mercury is the closest planet to the Sun and the smallest in our Solar System, possessing no atmosphere and a swift 88-day orbit representing swift intellect, wisdom, and speech.",
        origin: "Wednesday"
      },
      HI: {
        body: "बुधवार का नाम बुद्धिमत्ता और वाणी के अधिपति बुध ग्रह के नाम पर है। बुध सूरज के सबसे निकटीय और हमारे सौरमंडल का सबसे छोटा अंतर्सतह वाला ग्रह है, जो केवल 88 दिनों में सूर्य की परिक्रमा करता है।",
        origin: "बुधवार"
      }
    },
    {
      EN: {
        body: "Thursday is Jupiter's Day (Guru Brihaspati in Sanskrit). Jupiter is the largest planet in our Solar System—a gas giant twice as massive as all other planets combined, radiating high-frequency magnetospheric protection.",
        origin: "Thursday"
      },
      HI: {
        body: "गुरुवार का नाम बृहस्पति देव (देवगुरु) के नाम पर है। बृहस्पति हमारे सौरमंडल का सबसे बड़ा और विशालकाय गैस ग्रह है, जो पृथ्वी को बाहरी उल्कापिंडों से सुरक्षा प्रदान करता है।",
        origin: "गुरुवार"
      }
    },
    {
      EN: {
        body: "Friday is Venus's Day (Shukra in Sanskrit). Venus is Earth’s sister planet in size, but has a runaway greenhouse atmosphere keeping it exceptionally bright, representing beauty, romance, aesthetic harmony, and devotion.",
        origin: "Friday"
      },
      HI: {
        body: "शुक्रवार का नाम सुख और कलात्मकता के प्रदाता शुक्र ग्रह के नाम पर है। शुक्र सौरमंडल का सबसे चमकीला और गर्म ग्रह है, जहाँ घना कार्बन डाइऑक्साइड का वायुमंडल सूर्य के ताप को कैद करके रखता है।",
        origin: "शुक्रवार"
      }
    },
    {
      EN: {
        body: "Saturday is Saturn's Day (Shani in Sanskrit). Saturn is famous for its extensive, majestic concentric rings made of ice, dust, and rock fragments. It represents discipline, long cycles of time, karma, and cosmic limits.",
        origin: "Saturday"
      },
      HI: {
        body: "शनिवार का नाम कर्मफलदाता शनि देव के नाम पर है। यह अनुशासन, धैर्य, न्याय और कर्तव्यपरायणता का संदेश देता है।",
        origin: "शनिवार"
      }
    }
  ];

  const MONTH_ORIGINS = [
    {
      EN: "Named after Janus, the ancient Roman double-faced guardian deity of transitions, gates, beginnings, and endings.",
      HI: "दोहरे मुख वाले रोमन देवता जेनस (शुरुआत और संक्रमण के प्रतीक) के नाम पर रखा गया है।"
    },
    {
      EN: "Derived from Februa, an ancient spring purification festival, advocating renewal and shedding of past impurities.",
      HI: "प्राचीन काल के शुद्धि उत्सव 'फेब्रुआ' से प्रेरित, जो आंतरिक नवजीवन और शुद्धि का प्रतीक है।"
    },
    {
      EN: "Named after Mars, representing action, dynamic initiative, and the bold spring renewal after dark winter hours.",
      HI: "रोमन युद्ध और ऊर्जा के देवता मार्स के नाम पर, जो नवीन ऊर्जा और सक्रियता का द्योतक है।"
    },
    {
      EN: "Derived from 'aperire' meaning 'to open', representing the gentle unfolding of spring blossoms and nature's womb.",
      HI: "लातिन शब्द 'एपेरियर' से जिसका अर्थ है 'खुलना', यह वसंत ऋतु में कलियों के खिलने का सूचक है।"
    },
    {
      EN: "Named after Maia, the majestic Greek goddess of growth, fertility, spring, and the nurturing Earth mother.",
      HI: "ग्रीक देवी 'माया' (विकास, वसंत और ऊर्जा की अधिष्ठात्री) के नाम पर रखा गया है।"
    },
    {
      EN: "Named after Juno, queen of heaven, patron of marriage, relationships, family bonding, and midsummer fertility.",
      HI: "देवी जूनो (स्वर्ग की महारानी, संबंध और परिवार की संरक्षिका) के नाम पर रखा गया है।"
    },
    {
      EN: "Named in honor of Julius Caesar, representing solar leadership and midsummer warmth.",
      HI: "रोमन सम्राट जूलियस सीज़र के सम्मान में रखा गया, जो मध्य ग्रीष्म की चमक को दर्शाता है।"
    },
    {
      EN: "Named after Emperor Augustus, signifying grandeur, harvest abundance, and mature natural wisdom.",
      HI: "सम्राट ऑगस्टस के नाम पर, जो प्रचुरता, अच्छी फसल और संचित प्राकृतिक ऊर्जा का सूचक है।"
    },
    {
      EN: "From 'septem' (seven) in the original Roman calendar, now representing the balance of autumn equinox.",
      HI: "लातिन शब्द 'सेप्टम' (सातवें) से, जो मूल रोमन कैलेंडर का ७वां महीना था और अब शरद ऋतु को दिखाता है।"
    },
    {
      EN: "From 'octo' (eight), representing harvest culmination and the transition of natural energy inwards.",
      HI: "लातिन 'ऑक्टो' (आठवें) से, जो प्रकृति के विश्राम और अंतर्मुखी ऊर्जा का प्रतीक है।"
    },
    {
      EN: "From 'novem' (nine), symbolizing quiet reflection, shedding leaves, and deep spiritual rest.",
      HI: "लातिन 'नोवेम' (नौवें) से, जो ध्यान, मौन और शुद्धि का सुंदर समय है।"
    },
    {
      EN: "From 'decem' (ten), marking the winter solstice, inner contemplation, and rebirth of the solar flame.",
      HI: "लातिन 'डेसिम' (दसवें) से, जो साल के समापन और आत्मिक प्रकाश के पुनर्जन्म का समय है।"
    }
  ];

  // Fetch or Compute daily horoscope
  const handleRashiClick = async (rashi: Rashi) => {
    setSelectedRashi(rashi);
    setRashifalModalOpen(true);
    setCopied(false);
    setRashifalResult('');

    // Ask user for internet toggle check to secure accurate details
    if (!userProfile?.internetPermissionGranted) {
      setIsOfflineResult(true);
      setIsFetching(true);
      setTimeout(() => {
        const offlineData = getOfflineRashifal(rashi, panchanga.gregorianDate, language);
        setRashifalResult(offlineData);
        setIsFetching(false);
      }, 800);
      return;
    }

    setIsFetching(true);
    setIsOfflineResult(false);

    const formattedVedicDate = `${panchanga.tithiName}, ${panchanga.masaName}, ${panchanga.vikramSamvat}`;
    const rashiPrompt = `Generate the authentic daily horoscope (Dainik Rashifal) for the zodiac sign ${rashi.name.EN} (${rashi.sanskritName.EN}) for Gregorian Date: ${panchanga.gregorianDate}, and Hindu Vedic Date: ${formattedVedicDate}.
    Write a beautifully detailed, peaceful, and spiritually comforting astrological horoscope in ${language === 'HI' ? 'Hindi / देवनागरी' : 'English'}.
    Please structure the generated daily horoscope in the following format so it represents professional craftsmanship:
    
    💫 **SPIRITUAL ENERGY & MIND (आध्यात्मिक ऊर्जा एवं मन):** [Write 1-2 positive inspiring sentences detail meditation focus / dhyana]
    
    💼 **CAREER & STUDIES (कर्म एवं कार्यक्षेत्र):** [Write 1-2 encouraging sentences focused on duty, focus, and dharma]
    
    🌿 **HEALTH & HARMONY (स्वास्थ्य एवं आरोग्यता):** [Write 1-2 gentle guiding sentences regarding diet, yoga, or mental peace]
    
    ❤️ **RELATIONSHIPS & DEVOTION (संबंध एवं श्रद्धा):** [Write 1-2 heartwarming sentences about family and devotional connectivity]
    
    🌟 **DAILY SUVICHAR (आज का सुविचार):** "[Write a magnificent spiritual quote from ancient texts or general wisdom in ${language === 'HI' ? 'Hindi' : 'English'}]"
    
    Make the tone gentle, encouraging, and deeply respectful of Hindu Vedic philosophies. Avoid negative doomsday statements, focus entirely on positive and alert directions.`;

    try {
      const response = await askBrahmaAI(rashiPrompt);
      if (response && response.trim().length > 50 && !response.includes("establishing") && !response.includes("unable to process")) {
        setRashifalResult(response);
      } else {
        // Fallback to offline computed templates if the service replies with a placeholder/error
        const offlineData = getOfflineRashifal(rashi, panchanga.gregorianDate, language);
        setRashifalResult(offlineData);
        setIsOfflineResult(true);
      }
    } catch (err) {
      console.warn("Gemini fetch failed, loading offline panchanga predictions instead.");
      const offlineData = getOfflineRashifal(rashi, panchanga.gregorianDate, language);
      setRashifalResult(offlineData);
      setIsOfflineResult(true);
    } finally {
      setIsFetching(false);
    }
  };

  const handleCopyText = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChantMantra = () => {
    if (isMantraChanting) {
      window.speechSynthesis.cancel();
      setIsMantraChanting(false);
      return;
    }

    const mantra = "ॐ जामदग्न्याय विद्महे महावीराय धीमहि। तन्नो रामः प्रचोदयात्॥";
    const utterance = new SpeechSynthesisUtterance(mantra);
    utterance.lang = "hi-IN";
    utterance.rate = 0.72; // deep, meditative, slow temple cadence
    utterance.pitch = 0.75; // resonant baritone

    utterance.onend = () => {
      setIsMantraChanting(false);
    };
    utterance.onerror = () => {
      setIsMantraChanting(false);
    };

    setIsMantraChanting(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleHavanOffer = (mantraText: string) => {
    if (isHavanFlaring) return;
    
    setIsHavanFlaring(true);
    setHavanGheeCount((prev) => prev + 1);

    // Speak "Svāhā" for immersive temple resonance!
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance("स्वाहा");
      utterance.lang = "hi-IN";
      utterance.rate = 0.85;
      utterance.pitch = 0.8;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis inactive:", e);
    }

    setTimeout(() => {
      setIsHavanFlaring(false);
    }, 1250);
  };

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <header className="flex justify-between items-center bg-white dark:bg-navy-light/40 p-4 sm:p-5 rounded-3xl border border-gray-150/60 dark:border-navy-light/30 shadow-sm">
        <div className="flex items-center gap-3">
          {userProfile?.userPhoto ? (
            <button
              onClick={() => setEditProfileOpen(true)}
              className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-saffron/40 hover:border-saffron transition-all shrink-0 cursor-pointer shadow-md group animate-fade-in"
              title={language === 'HI' ? 'प्रोफ़ाइल संपादित करें' : 'Edit Profile'}
            >
              <img
                src={userProfile.userPhoto}
                alt="Profile Avatar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-108 transition-all duration-300"
              />
            </button>
          ) : (
            <button
              onClick={() => setEditProfileOpen(true)}
              className="relative w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-saffron text-white flex items-center justify-center text-2xl hover:scale-105 transition-all shrink-0 cursor-pointer shadow-md group"
              title={language === 'HI' ? 'प्रोफ़ाइल संपादित करें' : 'Edit Profile'}
            >
              <span className="group-hover:rotate-12 transition-all">{userProfile?.avatar || '🙏'}</span>
            </button>
          )}
          
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className={`text-xl font-bold text-navy-dark dark:text-white tracking-tight leading-none ${currentFont}`}>
                {welcomeMessage}
              </h1>
              <span className="text-[9px] font-bold bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 px-1.5 py-0.5 rounded-full uppercase tracking-wider select-none leading-none">
                {language === 'HI' ? 'सत्यापित' : 'VERIFIED'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            id="home_settings_btn"
            onClick={() => setSettingsOpen(true)} 
            className="p-2.5 rounded-full text-gray-655 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-navy-light/50 dark:hover:bg-navy-light transition-all cursor-pointer shadow-sm"
          >
            {ICONS.settings}
          </button>
        </div>
      </header>
      
      {/* Dynamic Calendars Section (Gregorian & Hindu Panchanga side-by-side) */}
      <div className="space-y-3">
        <h2 className={`text-xl font-bold text-navy-dark dark:text-white flex items-center gap-2 ${currentFont}`}>
          <span>🌸</span> {LOCAL_TEXTS.panchangaTitle[language]}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Gregorian Calendar connected directly to users calendar/clock */}
          <div 
            onClick={() => setIsGregorianInfoOpen(!isGregorianInfoOpen)}
            className="p-5 rounded-2xl border border-gray-150 dark:border-navy-light bg-white dark:bg-navy-light shadow-md flex flex-col gap-4 hover:shadow-lg transition-all cursor-pointer select-none group relative overflow-hidden"
          >
            {/* Top row with initial info */}
            <div className="flex items-start gap-4 w-full">
              <div className="p-3.5 rounded-xl bg-orange-50 dark:bg-navy-dark text-saffron-dark dark:text-gold-light shrink-0 group-hover:scale-105 transition-transform duration-150">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between gap-1 w-full">
                  <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-450">
                    {LOCAL_TEXTS.gregorian[language]}
                  </p>
                  <span className="text-[9px] font-bold text-saffron dark:text-gold-DEFAULT uppercase tracking-wider flex items-center gap-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    {isGregorianInfoOpen 
                      ? (language === 'HI' ? 'संक्षिप्त करें ▲' : 'COLLAPSE ▲') 
                      : (language === 'HI' ? 'विवरण देखें ▼' : 'DETAILS ▼')
                    }
                  </span>
                </div>
                <h3 className={`text-md sm:text-lg font-bold text-navy-dark dark:text-white ${currentFont}`}>{panchanga.gregorianDate}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-350 font-mono">
                  {language === 'HI' ? 'अँग्रेजी वर्ष :' : 'Gregorian Calendar :' } {panchanga.englishYear} AD
                </p>
              </div>
            </div>

            {/* Collapsible Info Panel using motion.div */}
            {isGregorianInfoOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                onClick={(e) => e.stopPropagation()} // stop click bubbling
                className="w-full pt-4 border-t border-dashed border-gray-150 dark:border-navy-DEFAULT/60 space-y-3.5 text-left"
              >
                {/* 1. Day of the Year & Year progress */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-gray-550 dark:text-gray-400 font-mono">
                    <span>
                      {language === 'HI' ? `वर्ष का दिन: ${numDayOfYear} / ${totalDays}` : `Day of Year: ${numDayOfYear} / ${totalDays}`}
                    </span>
                    <span className="font-bold text-saffron dark:text-gold-light">{percentProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-navy-DEFAULT rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-saffron dark:bg-gold-DEFAULT h-1.5 rounded-full transition-all duration-500" 
                      style={{ width: `${percentProgress}%` }}
                    />
                  </div>
                </div>

                {/* 2. Leap year status & Month origin info */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-xl bg-gray-50 dark:bg-navy-dark/40 border border-gray-100 dark:border-navy-DEFAULT/20">
                    <span className="font-bold text-[9px] text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-0.5">
                      {language === 'HI' ? 'लीप वर्ष स्थिति' : 'Leap Year Status'}
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-200">
                      {isLeap 
                        ? (language === 'HI' ? 'हाँ (लीप वर्ष)' : 'Yes (Leap Year)') 
                        : (language === 'HI' ? `नहीं (${gYear} साधारण)` : `No (${gYear} common)`)
                      }
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-gray-50 dark:bg-navy-dark/40 border border-gray-100 dark:border-navy-DEFAULT/20">
                    <span className="font-bold text-[9px] text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-0.5">
                      {language === 'HI' ? 'अँग्रेजी संवत्' : 'Gregorian Era'}
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-200">
                      {language === 'HI' ? `${panchanga.englishYear} ईस्वी (AD)` : `${panchanga.englishYear} AD / CE`}
                    </span>
                  </div>
                </div>

                {/* 3. Cosmic/Astro weekday name origin & story */}
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-50/30 to-amber-50/20 dark:from-navy-dark/30 dark:to-navy-dark/50 border border-saffron/10 dark:border-gold-DEFAULT/15 space-y-1.5">
                  <span className="font-extrabold text-[10px] text-saffron dark:text-gold-light uppercase tracking-wider block">
                    {language === 'HI' 
                      ? `🗓️ ${WEEKDAY_ASTRONOMY_DETAILS[gDayOfWeek]?.HI.origin || 'दिन की महिमा'}` 
                      : `🗓️ ${WEEKDAY_ASTRONOMY_DETAILS[gDayOfWeek]?.EN.origin || 'Day Origin & Astro Fact'}`
                    }
                  </span>
                  <p className={`text-[12px] leading-relaxed text-gray-650 dark:text-gray-300 font-normal`}>
                    {language === 'HI' 
                      ? WEEKDAY_ASTRONOMY_DETAILS[gDayOfWeek]?.HI.body 
                      : WEEKDAY_ASTRONOMY_DETAILS[gDayOfWeek]?.EN.body
                    }
                  </p>
                </div>

                {/* 4. Month Name Origin */}
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-navy-dark/60 border border-gray-150 dark:border-navy-DEFAULT/40 space-y-1">
                  <span className="font-bold text-[10px] text-gray-450 dark:text-gray-400 uppercase tracking-widest block">
                    {language === 'HI' ? 'महीने की ऐतिहासिक उत्पत्ति' : 'Month Name History'}
                  </span>
                  <p className="text-[12px] leading-relaxed text-gray-650 dark:text-gray-300">
                    {language === 'HI' ? MONTH_ORIGINS[gMonth]?.HI : MONTH_ORIGINS[gMonth]?.EN}
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Hindu Astronomical Planetary Alignments */}
          <div 
            onClick={() => setIsPanchangaInfoOpen(!isPanchangaInfoOpen)}
            className="p-5 rounded-2xl border border-saffron/10 dark:border-gold-DEFAULT/15 bg-gradient-to-r from-orange-50/20 to-amber-50/20 dark:from-navy-light/40 dark:to-navy-light/60 shadow-md flex flex-col gap-4 hover:shadow-lg transition-all cursor-pointer select-none group relative overflow-hidden"
          >
            {/* Top row with initial info and a state indicator */}
            <div className="flex items-start gap-4 w-full">
              <div className="p-3.5 rounded-xl bg-saffron-light dark:bg-navy-dark text-saffron dark:text-gold-DEFAULT shrink-0 group-hover:scale-105 transition-transform duration-150">
                <Compass className="w-6 h-6 animate-pulse" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between gap-1 w-full border-b border-black/5 dark:border-white/5 pb-1">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-saffron-dark dark:text-gold-light">
                    {language === 'HI' ? 'वैदिक पंचांग गणना' : 'Vedic Panchanga Coordinates'}
                  </span>
                  <span className="text-[9px] font-bold text-saffron dark:text-gold-DEFAULT uppercase tracking-wider flex items-center gap-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    {isPanchangaInfoOpen 
                      ? (language === 'HI' ? 'संक्षिप्त करें ▲' : 'COLLAPSE ▲') 
                      : (language === 'HI' ? 'विवरण देखें ▼' : 'DETAILS ▼')
                    }
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.tithi[language]}</p>
                    <span className={`text-[14px] sm:text-[15px] font-bold text-saffron-dark dark:text-gold-light block leading-snug ${currentFont}`}>
                      {panchanga.tithiName}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.mas[language]}</p>
                    <span className={`text-[14px] sm:text-[15px] font-bold text-navy-dark dark:text-white block leading-snug ${currentFont}`}>
                      {panchanga.masaName}
                    </span>
                  </div>
                  <div className="col-span-2 border-t border-gray-150/50 dark:border-navy-DEFAULT/20 pt-1.55">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.samvat[language]}</p>
                    <span className={`text-xs font-semibold font-mono text-saffron-dark dark:text-gold-light block mt-0.5`}>
                      {panchanga.vikramSamvat} &nbsp;|&nbsp; {panchanga.shakaSamvat}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Collapsible Info Panel using motion.div */}
            {isPanchangaInfoOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                onClick={(e) => e.stopPropagation()} // stop click bubbling
                className="w-full pt-4 border-t border-dashed border-gray-150 dark:border-white/10 space-y-4 text-left"
              >
                {/* 1. Lunar Tithi definition */}
                <div className="p-3 rounded-xl bg-white/70 dark:bg-navy-dark/45 border border-gray-100 dark:border-navy-DEFAULT/20 space-y-1">
                  <span className="font-extrabold text-[10px] text-saffron-dark dark:text-gold-light uppercase tracking-wider block">
                    🌑 {PANCHANGA_EXPLANATIONS.tithiTitle[language]}
                  </span>
                  <p className="text-[12px] leading-relaxed text-gray-650 dark:text-gray-300">
                    {PANCHANGA_EXPLANATIONS.tithiBody[language]}
                  </p>
                </div>

                {/* 2. Vedic Month meaning */}
                <div className="p-3 rounded-xl bg-white/70 dark:bg-navy-dark/45 border border-gray-100 dark:border-navy-DEFAULT/20 space-y-1">
                  <span className="font-extrabold text-[10px] text-saffron-dark dark:text-gold-light uppercase tracking-wider block">
                    🌙 {PANCHANGA_EXPLANATIONS.masaTitle[language]}
                  </span>
                  <p className="text-[12px] leading-relaxed text-gray-650 dark:text-gray-300">
                    {PANCHANGA_EXPLANATIONS.masaBody[language]}
                  </p>
                </div>

                {/* 3. traditional Samvatsars explanation */}
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-50/20 to-amber-50/30 dark:from-navy-dark/40 dark:to-navy-dark/60 border border-saffron/10 dark:border-gold-DEFAULT/10 space-y-1">
                  <span className="font-extrabold text-[10px] text-saffron-dark dark:text-gold-light uppercase tracking-wider block">
                    🔱 {PANCHANGA_EXPLANATIONS.samvatTitle[language]}
                  </span>
                  <p className="text-[12px] leading-relaxed text-gray-650 dark:text-gray-300">
                    {PANCHANGA_EXPLANATIONS.samvatBody[language]}
                  </p>
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </div>

      {/* Daily Vedic Quote Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-saffron-light to-gold-light dark:from-saffron-dark/40 dark:to-gold-dark/40 border border-saffron/20 dark:border-gold-DEFAULT/20 shadow">
        <h2 className={`text-lg font-bold text-saffron-dark dark:text-gold-light mb-1.5 flex items-center gap-1.5 ${currentFont}`}>
          <Sparkles className="w-4 h-4 text-saffron" />
          {TEXTS.dailyQuote[language]}
        </h2>
        <p className={`italic text-navy-dark dark:text-gray-150 ${currentFont} transition-all ${
          scriptureFontSize === 'sm' ? 'text-sm' :
          scriptureFontSize === 'base' ? 'text-lg' :
          scriptureFontSize === 'lg' ? 'text-xl' : 'text-2xl font-bold'
        }`}>"{dailyQuote}"</p>
      </div>

      {/* 🔱 Lord Parashurama Devotional Sanctuary Widget */}
      <div className="p-6 rounded-3xl bg-white dark:bg-navy-light/40 border-2 border-saffron/25 dark:border-gold-DEFAULT/20 shadow-xl relative overflow-hidden space-y-6">
        {/* Sacred light background glows */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-saffron via-gold-DEFAULT to-amber-500" />
        <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-saffron/5 dark:bg-gold-DEFAULT/5 blur-3xl pointer-events-none select-none" />

        <div className="flex flex-col md:flex-row items-center gap-5 sm:gap-6">
          {/* Logo Frame with Aura Ring */}
          <div className="relative shrink-0">
            {/* Pulsing aura rings */}
            <div className="absolute inset-0 rounded-full bg-saffron/25 dark:bg-gold-light/20 blur animate-ping pointer-events-none select-none" />

            {/* Sacred Image container */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-amber-500 to-saffron p-1.5 shadow-2.5xl border-2 border-saffron">
              <img 
                src="/src/assets/images/parashurama_logo_1779468528064.png"
                alt="Lord Parashurama Sacred Emblem"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Interactive Portal Header */}
          <div className="flex-1 text-center md:text-left space-y-3.5">
            <div>
              <span className="inline-block text-[10px] font-black bg-saffron-light/50 text-saffron-dark dark:bg-navy-dark dark:text-gold-light px-2.5 py-1 rounded-full uppercase tracking-widest border border-saffron/25 mb-1.5 font-sans">
                {language === 'HI' ? 'षड् अवतार संकीर्तन' : '6th Divine Avatar Portal'}
              </span>
              <h2 className={`text-2.5xl font-black text-navy-dark dark:text-white tracking-tight ${currentFont}`}>
                {language === 'HI' ? 'भगवान परशुराम bhakti पीठ' : 'Lord Parashurama Sanctuary'}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans mt-1">
                {language === 'HI' 
                  ? 'अनादि काल के दिव्य स्पंदनों का अनुभव करें। परशुराम महामंत्रो और भक्ति सूत्रों द्वारा अपनी चेतना शुद्ध करें।'
                  : 'Experience the primordial vibrations of eternity. Purify your spiritual intent and focus using sacred mantras.'}
              </p>
            </div>
          </div>
        </div>

        {/* Mantra card block */}
        <div className="p-4.5 rounded-2xl bg-gradient-to-br from-saffron-light/10 to-gold-light/10 dark:from-navy-dark dark:to-navy-dark/60 border border-saffron/15 dark:border-gold-DEFAULT/10 space-y-3 relative">
          <div className="flex justify-between items-center border-b border-saffron/10 pb-2">
            <h3 className={`text-xs font-black text-saffron-dark dark:text-gold-light uppercase tracking-widest flex items-center gap-2 ${currentFont}`}>
              <span>🔱</span> {language === 'HI' ? 'परशुराम गायत्री महामंत्र' : 'Parashurama Gayatri Mantra'}
            </h3>
            
            <button
              onClick={handleChantMantra}
              className={`p-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                isMantraChanting 
                  ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
                  : 'bg-saffron/10 text-saffron-dark hover:bg-saffron/20 dark:bg-gold-DEFAULT/10 dark:text-gold-light dark:hover:bg-gold-DEFAULT/20'
              }`}
            >
              <span>{isMantraChanting ? '⏹️' : '🔊'}</span>
              <span>{isMantraChanting ? (language === 'HI' ? 'रोकें' : 'Stop') : (language === 'HI' ? 'मंत्रोच्चार' : 'Chant')}</span>
            </button>
          </div>

          <div className="text-center py-2 space-y-2">
            <p className={`font-black text-navy-dark dark:text-white leading-relaxed tracking-wide font-hindi transition-all ${
              scriptureFontSize === 'sm' ? 'text-base' :
              scriptureFontSize === 'base' ? 'text-lg sm:text-xl' :
              scriptureFontSize === 'lg' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}>
              ॐ जामदग्न्याय विद्महे महावीराय धीमहि। तन्नो रामः प्रचोदयात्॥
            </p>
            <p className={`max-w-xl mx-auto italic leading-normal text-gray-500 dark:text-gray-450 transition-all ${
              scriptureFontSize === 'sm' ? 'text-[10px]' :
              scriptureFontSize === 'base' ? 'text-xs' :
              scriptureFontSize === 'lg' ? 'text-sm' : 'text-base'
            }`}>
              {language === 'HI' 
                ? 'अनुवाद: हम ऋषि जमदग्नि के तेजस्वी पुत्र, चक्रधर भगवान परशुराम का ध्यान करते हैं। वे हमारी बुद्धि को शुद्ध ज्ञान और धर्म की ओर प्रेरित करें।'
                : 'Translation: We meditate on the glorious son of Sage Jamadagni, the great warrior of truth. May He inspire and guide our intellect towards pure wisdom.'}
            </p>
          </div>
        </div>

        {/* Divine Teachings Accordion/Tabs */}
        <div className="space-y-4 pt-1.5 border-t border-gray-150/55 dark:border-navy-DEFAULT/40">
          <h3 className={`text-sm font-bold text-navy-dark dark:text-white tracking-tight flex items-center gap-1.5 ${currentFont}`}>
            <BookOpen className="w-4 h-4 text-saffron" />
            <span>{language === 'HI' ? 'परम अवतार के पावन उपदेश और गाथाएं' : 'Wisdom & Teachings of Parashurama'}</span>
          </h3>

          {/* Tab headers */}
          <div className="flex border border-gray-200 dark:border-navy-light/40 rounded-xl p-1 gap-1 bg-gray-50/50 dark:bg-navy-dark">
            <button
              onClick={() => setActiveTeaching('dharma')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 text-center ${
                activeTeaching === 'dharma'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow'
                  : 'text-gray-500 hover:text-navy-dark dark:hover:text-white'
              } ${currentFont}`}
            >
              {language === 'HI' ? 'धर्म एवं शौर्य' : 'Dharma & Courage'}
            </button>
            <button
              onClick={() => setActiveTeaching('vachana')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 text-center ${
                activeTeaching === 'vachana'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow'
                  : 'text-gray-500 hover:text-navy-dark dark:hover:text-white'
              } ${currentFont}`}
            >
              {language === 'HI' ? 'वचन शुद्धि (वाणी)' : 'Speech Purity'}
            </button>
            <button
              onClick={() => setActiveTeaching('bhakti')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 text-center ${
                activeTeaching === 'bhakti'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow'
                  : 'text-gray-500 hover:text-navy-dark dark:hover:text-white'
              } ${currentFont}`}
            >
              {language === 'HI' ? 'समर्पण एवं भक्ति' : 'Commitment'}
            </button>
          </div>

          {/* Active Teaching Description Card */}
          <motion.div
            key={activeTeaching}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-gray-50/50 dark:bg-navy-DEFAULT/30 border border-gray-150 dark:border-navy-DEFAULT shadow-inner space-y-2 text-left"
          >
            {activeTeaching === 'dharma' && (
              <>
                <h4 className={`text-md font-extrabold text-navy-dark dark:text-white flex items-center gap-1.5 ${currentFont}`}>
                  <Sword className="w-4 h-4 text-saffron" />
                  <span>{language === 'HI' ? 'शस्त्र और शास्त्र का संतुलन' : 'Mastery of Weaponry & Scripture'}</span>
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'भगवान परशुराम केवल अद्भुत योद्धा ही नहीं थे, वरन वे परम वैदिक ज्ञानी और वेदों के ज्ञाता भी थे। वे सिखाते हैं कि समाज की रक्षा के लिए शौर्य और बौद्धिक ज्ञान (दोनों) परम आवश्यक हैं। ज्ञानहीन शौर्य क्रूरता की ओर ले जाता है और शौर्यहीन ज्ञान निरुपाय बन जाता है।'
                    : 'The Sixth Avatar stands as the supreme master of Sastra (weaponry) and Sastra (sacred scriptures). He represents the absolute parity of spiritual intellect with courageous action. Courage without wisdom degrades into cruelty, while wisdom without courage becomes powerless.'}
                </p>
              </>
            )}

            {activeTeaching === 'vachana' && (
              <>
                <h4 className={`text-md font-extrabold text-navy-dark dark:text-white flex items-center gap-1.5 ${currentFont}`}>
                  <Heart className="w-4 h-4 text-saffron" />
                  <span>{language === 'HI' ? 'वचन शुद्धि : सत्य और पावन वाणी' : 'Vachana Shuddhi: Sacred Pure Speech'}</span>
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'वाणी मानव की सबसे पवित्र और शक्तिशाली धरोहर है। भगवान परशुराम के आशीर्वाद से हमारी वाणी में सत्य का प्रवाह होना चाहिए। इसी उपदेश को जीवंत करने हेतु "ब्राह्मणम्" की लाइव चैट में "वचन शुद्धि" एआई द्वारपाल सक्रिय है जो अभद्र, हिंसक या अमर्यादित भाषा को तुरंत दूर कर केवल दिव्य और कल्याणकारी शब्दों को प्रवाहित होने देता है।'
                    : 'Word is the most sacred vessel of divine intent. From the blessings of the ancestors, our words should run pure, true, and beneficial to all. Mirroring this eternal truth, the live chat inside Brahmanam features an AI Vachana Shuddhi guardian (powered by Gemini AI) checking all messages for purity to block offensive tones and maintain absolute sanctuary standards.'}
                </p>
              </>
            )}

            {activeTeaching === 'bhakti' && (
              <>
                <h4 className={`text-md font-extrabold text-navy-dark dark:text-white flex items-center gap-1.5 ${currentFont}`}>
                  <Sparkles className="w-4 h-4 text-saffron" />
                  <span>{language === 'HI' ? 'महादेव के प्रति गुरु प्रेम एवं अथक पुरुषार्थ' : 'Unyielding Penance & Devotion to Lord Shiva'}</span>
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'भगवान परशुराम ने भगवान शिव की कठोर तपस्या की, जिससे प्रसन्न होकर महादेव ने उन्हें अक्षय "परशु" (दिव्य कुल्हाड़ी) वरदान में दी। वे परिश्रम, नियमनिष्ठा और परम गुरुभक्ति के अनूठे उदाहरण हैं। यह उपदेश जीवन में अथक तप (प्रतिबद्धता) करने की प्रेरणा देता है।'
                    : 'Lord Parashurama performed rigorous, unyielding penance (tapasya) dedicated to his Guru Lord Shiva, who ultimately blessed him with the legendary celestial Parashu. His path is a profound statement of absolute commitment to discipline, self-realization, and devotion to the cosmic Guru.'}
                </p>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* 🧘 Interactive Dainik Sadhana & Yajna Altar (Premium Community Feature) */}
      <div className="p-6 rounded-3xl bg-white dark:bg-navy-light/40 border bg-gradient-to-br from-orange-50/5 via-white to-amber-50/5 dark:from-navy-light/20 dark:to-navy-dark border-saffron/20 dark:border-gold-DEFAULT/15 shadow-xl relative overflow-hidden space-y-6">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-saffron to-gold-DEFAULT" />
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150/50 dark:border-white/5 pb-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-saffron dark:text-gold-light">
              {language === 'HI' ? 'दैनिक आध्यात्मिक कार्यशाला' : 'DAILY SPIRITUAL WORKSHOP'}
            </span>
            <h2 className={`text-xl sm:text-2xl font-black text-navy-dark dark:text-white flex items-center gap-2 ${currentFont}`}>
              <span>🧘</span> {language === 'HI' ? 'वैदिक साधना एवं यज्ञ वेदी' : 'Dainik Sadhana & Yajna Altar'}
            </h2>
          </div>

          {/* Tab Selection */}
          <div className="flex border border-gray-200 dark:border-navy-light/30 rounded-xl p-1 gap-1 bg-gray-50/50 dark:bg-navy-dark sm:w-auto">
            <button
              onClick={() => {
                setSadhanaTab('pranayama');
                setIsBreathing(false);
              }}
              className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5 ${
                sadhanaTab === 'pranayama'
                  ? 'bg-gradient-to-r from-saffron to-amber-500 text-white shadow-md'
                  : 'text-gray-500 hover:text-navy-dark dark:hover:text-white'
              } ${currentFont}`}
            >
              <Wind className="w-3.5 h-3.5" />
              <span>{language === 'HI' ? 'प्राणायाम साधना' : 'Pranayama'}</span>
            </button>
            <button
              onClick={() => {
                setSadhanaTab('havan');
                setIsBreathing(false);
              }}
              className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5 ${
                sadhanaTab === 'havan'
                  ? 'bg-gradient-to-r from-amber-500 to-saffron text-white shadow-md'
                  : 'text-gray-500 hover:text-navy-dark dark:hover:text-white'
              } ${currentFont}`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{language === 'HI' ? 'मंत्र यज्ञ अग्नि' : 'Yajna Homa'}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Pranayama Engine */}
        {sadhanaTab === 'pranayama' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual Breath Sphere */}
            <div className="flex flex-col items-center justify-center p-4">
              <div className="relative w-44 h-44 flex items-center justify-center">
                {/* Visual pulse ring */}
                <motion.div
                  animate={{
                    scale: 
                      breathState === 'inhale' ? [1, 1.35] :
                      breathState === 'hold_in' ? 1.35 :
                      breathState === 'exhale' ? [1.35, 1] : 1,
                    opacity: 
                      breathState === 'hold_in' || breathState === 'inhale' ? 0.8 : 0.4
                  }}
                  transition={{
                    duration: breathState === 'hold_in' || breathState === 'hold_out' ? 0.3 : 4,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-saffron/20 via-gold-DEFAULT/15 to-amber-500/10 blur-md border-2 border-dashed border-saffron/40"
                />

                {/* Inner central core sphere */}
                <motion.div
                  animate={{
                    scale: 
                      breathState === 'inhale' ? [1, 1.25] :
                      breathState === 'hold_in' ? 1.25 :
                      breathState === 'exhale' ? [1.25, 1] : 1
                  }}
                  transition={{
                    duration: breathState === 'hold_in' || breathState === 'hold_out' ? 0.3 : 4,
                    ease: "easeInOut"
                  }}
                  className="w-28 h-28 rounded-full bg-white dark:bg-navy-dark border-4 border-saffron flex flex-col items-center justify-center shadow-lg z-10"
                >
                  <span className="text-3xl font-bold font-mono text-saffron-dark dark:text-gold-light mt-1 animate-pulse">
                    {isBreathing ? `${breathSecondsLeft}s` : "ॐ"}
                  </span>
                  
                  {/* Phase translation indicator inside sphere */}
                  <span className="text-[9px] uppercase tracking-wider font-extrabold text-navy-dark dark:text-gray-350 mt-1 px-1.5 py-0.5 bg-gray-100 dark:bg-navy-light rounded-md">
                    {breathState === 'idle' && (language === 'HI' ? 'निष्क्रिय' : 'IDLE')}
                    {breathState === 'inhale' && (language === 'HI' ? 'पूरक ↗' : 'INHALE ↗')}
                    {breathState === 'hold_in' && (language === 'HI' ? 'कुम्भक ⊙' : 'HOLD ⊙')}
                    {breathState === 'exhale' && (language === 'HI' ? 'रेचक ↘' : 'EXHALE ↘')}
                    {breathState === 'hold_out' && (language === 'HI' ? 'शून्यक ⊚' : 'SUSPEND ⊚')}
                  </span>
                </motion.div>
              </div>

              {/* Rounds Tracker */}
              <div className="mt-4 flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-450">
                  {language === 'HI' ? 'पूर्ण चक्र:' : 'Completed Cycles:'}
                </span>
                <span className="text-sm font-extrabold bg-saffron-light/60 dark:bg-navy-dark px-2.5 py-0.5 rounded-full text-saffron-dark dark:text-gold-light">
                  {completedBreathRounds}
                </span>
              </div>
            </div>

            {/* Instruction Desk */}
            <div className="space-y-4 text-left">
              <div className="space-y-1">
                <h3 className={`text-md sm:text-lg font-black text-navy-dark dark:text-white ${currentFont}`}>
                  {language === 'HI' ? 'वैदिक नाड़ी शोधन चक्र (४ सेकंड नियम)' : 'Vedic Nadi Shodhana (Purification)'}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'प्राचीन शास्त्रों के अनुसार, वायु ही प्राण की जननी है। सांस के प्रत्येक चक्र को ४ पवित्र चरणों में बांटा गया है: श्वास खींचना (पूरक), अंदर रोकना (अन्तः कुम्भक), छोड़ना (रेचक), और बाहर खाली रोकना (बाह्य शून्यक)। इससे प्राण तंत्र संतुलित होता है।'
                    : 'A mystical breathing system designed to balance the physical flow of Ida & Pingala nadis. Synchronized breathing with standard 4-second intervals brings cosmic focus and clears stress from mental channels.'}
                </p>
              </div>

              {/* Staggered explanation grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className={`p-2.5 rounded-xl border border-gray-150 dark:border-white/5 ${breathState === 'inhale' ? 'bg-amber-500/10 border-saffron/40' : 'bg-gray-50/50 dark:bg-navy-dark/40'}`}>
                  <span className="font-extrabold text-[10px] text-saffron uppercase block">1. Puraka (पूरक)</span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-300 leading-snug block">{language === 'HI' ? '४ सेकंड सांस भीतर खींचें' : 'Inhale for 4 seconds'}</span>
                </div>
                <div className={`p-2.5 rounded-xl border border-gray-150 dark:border-white/5 ${breathState === 'hold_in' ? 'bg-amber-500/10 border-saffron/40' : 'bg-gray-50/50 dark:bg-navy-dark/40'}`}>
                  <span className="font-extrabold text-[10px] text-saffron uppercase block">2. Antar Kumbhaka (अन्तः)</span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-300 leading-snug block">{language === 'HI' ? '४ सेकंड सांस अंदर थामें' : 'Retain inside for 4s'}</span>
                </div>
                <div className={`p-2.5 rounded-xl border border-gray-150 dark:border-white/5 ${breathState === 'exhale' ? 'bg-amber-500/10 border-saffron/40' : 'bg-gray-50/50 dark:bg-navy-dark/40'}`}>
                  <span className="font-extrabold text-[10px] text-saffron uppercase block">3. Rechaka (रेचक)</span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-300 leading-snug block">{language === 'HI' ? '४ सेकंड सांस बाहर छोड़ें' : 'Exhale slowly for 4s'}</span>
                </div>
                <div className={`p-2.5 rounded-xl border border-gray-150 dark:border-white/5 ${breathState === 'hold_out' ? 'bg-amber-500/10 border-saffron/40' : 'bg-gray-50/50 dark:bg-navy-dark/40'}`}>
                  <span className="font-extrabold text-[10px] text-saffron uppercase block">4. Bahya Kumbhaka (बाह्य)</span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-300 leading-snug block">{language === 'HI' ? '४ सेकंड खाली फेफड़े रोकें' : 'Hold empty for 4s'}</span>
                </div>
              </div>

              {/* Start Stop Button */}
              <button
                onClick={() => setIsBreathing(!isBreathing)}
                className={`w-full py-3 rounded-2xl font-bold transition-all shadow-md cursor-pointer text-center text-sm ${
                  isBreathing
                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                    : 'bg-gradient-to-r from-saffron to-amber-500 hover:from-saffron-dark hover:to-amber-600 text-white'
                } ${currentFont}`}
              >
                {isBreathing 
                  ? (language === 'HI' ? '🔴 साधना चक्र समाप्त करें' : '🔴 Stop Divine Breathing') 
                  : (language === 'HI' ? '🧘 प्राणायाम साधना आरंभ करें' : '🧘 Start Pranayama Sadhana')
                }
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Cosmic Yajna Altar */}
        {sadhanaTab === 'havan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Havan Kund Visual Representation */}
            <div className="flex flex-col items-center justify-center p-3.5 relative">
              
              {/* Outer Sacred square limits represent cosmic threshold */}
              <div className="w-52 h-52 border-4 border-amber-600/30 rounded-2xl flex items-center justify-center p-4 bg-gray-500/5 relative shadow-inner">
                {/* Multi-layered nested square Havan step boundaries */}
                <div className="w-40 h-40 border-4 border-amber-500/50 bg-gradient-to-b from-amber-700/10 to-amber-900/10 flex items-center justify-center rounded-xl p-3 shadow-md relative">
                  <div className="w-28 h-28 border-4 border-saffron/60 bg-gradient-to-tr from-saffron/10 via-amber-600/20 to-gold-DEFAULT/10 flex items-center justify-center rounded-lg shadow-lg relative overflow-hidden">
                    
                    {/* Living fire element glowing */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={isHavanFlaring ? {
                          scale: [1, 1.4, 1.25],
                          rotate: [0, 5, -5, 0],
                          filter: ["brightness(1) contrast(1)", "brightness(1.4) contrast(1.15)", "brightness(1.15)"]
                        } : {
                          scale: [1, 1.05, 0.98, 1.02, 1],
                          rotate: [0, 2, -2, 0]
                        }}
                        transition={{
                          duration: isHavanFlaring ? 1 : 1.8,
                          repeat: isHavanFlaring ? 0 : Infinity,
                          ease: "easeInOut"
                        }}
                        className="text-5xl select-none"
                      >
                        🔥
                      </motion.div>
                    </div>

                    {/* Flaring sacred steam animations */}
                    {isHavanFlaring && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.8 }}
                        animate={{ opacity: [0, 1, 0], y: -25, scale: 1.3 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="absolute text-white font-black text-[10px] font-hindi z-20 bg-gradient-to-r from-saffron to-amber-600 px-2.5 py-1 rounded-full border border-gold-DEFAULT text-center shadow-xl select-none"
                      >
                        स्वाहा! (Svāhā)
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Ladle visual ornament indicators */}
                <div className="absolute -bottom-2 -right-2 p-1.5 bg-amber-50 rounded-full border border-amber-500 text-sm select-none shadow">
                  🥄
                </div>
              </div>

              {/* Core Havan Counter */}
              <div className="mt-4 flex items-center justify-between w-full max-w-xs border border-gray-150 dark:border-white/5 rounded-xl p-2 px-3 bg-white/55 dark:bg-navy-dark/55 shadow-sm text-[11px] select-none">
                <span className="font-bold text-gray-500 dark:text-gray-400">
                  {language === 'HI' ? 'अग्निदेव को अर्पित आहुतियां (स्वाहा!):' : 'Offerings to Sacred Fire (Svāhā!):'}
                </span>
                <span className="font-black text-saffron-dark dark:text-gold-light bg-saffron-light/45 dark:bg-navy-dark px-2 rounded font-mono">
                  {havanGheeCount}
                </span>
              </div>
            </div>

            {/* Core Instruction Block for Havan */}
            <div className="space-y-4 text-left">
              <div className="space-y-1">
                <h3 className={`text-md sm:text-lg font-black text-navy-dark dark:text-white ${currentFont}`}>
                  {language === 'HI' ? 'डिजिटल अग्निहोत्र हवन कुंड' : 'Interactive Agnihotra Fire Altar'}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
                  {language === 'HI'
                    ? 'यज्ञ साक्षात् ब्रह्मांडीय ऊर्जा का मार्ग है। अपनी वांछित वैदिक महामंत्र को चुनें, आहुति चम्मच अर्पण कर "स्वाहा!" समर्पित करें। प्रत्येक आहुति से आंतरिक दोष शांत होते हैं।'
                    : 'Yajna connects physical offering with cosmic light. Choose an auspicious Vedic mantra below, click the Arpanam button to pour a ladle of virtual ghee with an interactive voice element.'}
                </p>
              </div>

              {/* Mantra Selector Cards */}
              <div className="space-y-1.5">
                <p className="text-[9px] uppercase font-extrabold text-gray-400 tracking-wider">
                  {language === 'HI' ? 'आहुति मंत्र चयन :' : 'MANTRA SELECTOR :'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {HAVAN_MANTRAS.map((m, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (!isHavanFlaring) {
                          setSelectedHavanMantra(idx);
                        }
                      }}
                      disabled={isHavanFlaring}
                      className={`text-left p-2.5 rounded-xl border text-xs transition-colors cursor-pointer flex justify-between items-center ${
                        selectedHavanMantra === idx
                          ? 'bg-saffron/10 border-saffron dark:bg-gold-DEFAULT/15 dark:border-gold-DEFAULT text-saffron-dark dark:text-gold-light font-black mb-0'
                          : 'bg-gray-50 dark:bg-navy-dark/40 text-gray-500 dark:text-gray-350 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <span className={currentFont}>{m.name[language]}</span>
                      <span className="text-[10px] opacity-70 font-mono">#{idx+1}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Mantra Translation Box */}
              <div className="p-3 bg-gray-50 dark:bg-navy-dark/50 rounded-xl border border-gray-150 dark:border-white/5 space-y-1.5">
                <p className="text-[12.5px] font-black text-center text-navy-dark dark:text-white leading-relaxed font-hindi">
                  {HAVAN_MANTRAS[selectedHavanMantra].text}
                </p>
                <p className="text-[10.5px] italic text-gray-450 dark:text-gray-400 leading-snug">
                  {HAVAN_MANTRAS[selectedHavanMantra].meaning[language]}
                </p>
              </div>

              {/* Trigger Spoon Ghee button */}
              <button
                onClick={() => handleHavanOffer(HAVAN_MANTRAS[selectedHavanMantra].text)}
                disabled={isHavanFlaring}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-saffron text-white hover:from-amber-600 hover:to-saffron-dark font-black text-xs sm:text-sm tracking-wide shadow-md transition-all active:scale-98 disabled:opacity-75 cursor-pointer text-center flex items-center justify-center gap-2"
              >
                <span>🥄 आहुति समर्पित करें (स्वाहा!)</span>
                <span>{isHavanFlaring ? '🔥' : '⏵'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Dainik Rashifal Board */}
      <div 
        id="dainik_rashifal_container" 
        className="space-y-5 p-6 sm:p-7 rounded-[2rem] bg-gradient-to-b from-[#fffef0] to-[#fdf6e3] border-2 border-[#d4af37] shadow-[0_10px_25px_-5px_rgba(212,175,55,0.2)] relative overflow-hidden"
      >
        {/* Subtle decorative gold-accent aura in background */}
        <div className="absolute -left-16 -bottom-16 w-36 h-36 rounded-full bg-saffron/5 dark:bg-gold-DEFAULT/5 blur-3xl pointer-events-none" />

        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150/60 dark:border-navy-DEFAULT/40 pb-4">
          <div className="space-y-1">
            <h2 className={`text-2.5xl font-black text-navy-dark dark:text-white tracking-tight flex items-center gap-2 ${currentFont}`}>
              <span>✨</span>
              <span>{LOCAL_TEXTS.rashiFalTitle[language]}</span>
            </h2>
            <p className="text-xs text-saffron-dark dark:text-gold-light font-black tracking-widest uppercase font-sans flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-ping" />
              {LOCAL_TEXTS.rashiFalSummary[language]}
            </p>
          </div>

          {/* Real-time Astrological Alignment Status Pin */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            {isFetching ? (
              <div className="flex items-center gap-2 bg-saffron/10 dark:bg-gold-DEFAULT/10 px-3 py-1.5 rounded-full border border-saffron/30 dark:border-gold-DEFAULT/30 animate-pulse">
                <Loader2 className="w-3.5 h-3.5 text-saffron-dark dark:text-gold-light animate-spin" />
                <span className="text-[10px] font-black uppercase tracking-widest text-saffron-dark dark:text-gold-light font-sans">
                  {language === 'HI' ? "गणना प्रगत..." : "CALCULATING..."}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-500/10 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30 dark:border-emerald-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-sans">
                  {language === 'HI' ? "ग्रह स्थिति संरेखित" : "ASTRAL SYNCED"}
                </span>
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500 dark:text-gray-350 leading-relaxed font-sans">
            {LOCAL_TEXTS.rashiFalDesc[language]}
          </p>
        </div>

        {/* Global Loading status bar for Horoscopes if fetching */}
        {isFetching && selectedRashi && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 rounded-2xl bg-saffron-light/30 dark:bg-navy-dark/60 border border-saffron/20 dark:border-gold-DEFAULT/20 flex items-center gap-3.5 shadow-sm"
          >
            <div className="relative w-9 h-9 rounded-full bg-saffron/10 dark:bg-gold-DEFAULT/10 flex items-center justify-center text-xl select-none shrink-0 border border-saffron/25 dark:border-gold-DEFAULT/25">
              <span>{selectedRashi.symbol}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-navy-dark dark:text-white truncate">
                {language === 'HI' 
                  ? `ऋषि-मुनियों द्वारा ${selectedRashi.name.HI} राशि का सजीव चक्र विश्लेषित हो रहा है...` 
                  : `Analyzing celestial transit for ${selectedRashi.name.EN}...`}
              </p>
              {/* Dynamic shining loader progress bar */}
              <div className="w-full bg-gray-250 dark:bg-navy-light/60 h-1.5 rounded-full mt-2 overflow-hidden relative">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                  className="bg-gradient-to-r from-saffron via-gold-DEFAULT to-teal-DEFAULT h-full rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* 12 Rashi Grid with Stagger-In Animation using Framer Motion */}
        <motion.div 
          className="grid grid-cols-2 min-[460px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-5 pt-2"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.1
              }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          {RASHIS.map((rashi, index) => (
            <RashiCardItem
              key={rashi.id}
              rashi={rashi}
              index={index}
              language={language}
              currentFont={currentFont}
              isFetching={isFetching}
              selectedRashi={selectedRashi}
              activeTooltipId={activeTooltipId}
              setActiveTooltipId={setActiveTooltipId}
              handleRashiClick={handleRashiClick}
              startPress={startPress}
              endPress={endPress}
              getTooltipPositionClass={getTooltipPositionClass}
            />
          ))}
        </motion.div>
      </div>

      {/* Rashifal Detail Modal Overlay */}
      {isRashifalModalOpen && selectedRashi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/75 backdrop-blur-sm animate-fade-in">
          <div 
            id="rashifal_detail_modal_dialog"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-saffron/10 dark:border-gold-DEFAULT/20 bg-white dark:bg-navy-light shadow-2xl flex flex-col max-h-[90vh] animate-scale-up"
          >
            {/* Modal Header */}
            <header className="p-5 border-b border-gray-150 dark:border-navy-DEFAULT bg-gradient-to-r from-saffron/10 to-gold-DEFAULT/10 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-4xl select-none">{selectedRashi.symbol}</span>
                <div>
                  <h3 className={`text-xl font-bold text-navy-dark dark:text-white ${currentFont}`}>
                    {LOCAL_TEXTS.viewingResult[language]} - {language === 'HI' ? selectedRashi.name.HI : selectedRashi.name.EN}
                  </h3>
                  <p className="text-[10px] text-saffron-dark dark:text-gold-light font-extrabold tracking-wider uppercase">
                    ({selectedRashi.sanskritName.EN} Rashi)
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setRashifalModalOpen(false)}
                className="p-1 px-2.5 rounded-lg border border-gray-200 dark:border-navy-DEFAULT hover:bg-gray-100 dark:hover:bg-navy-DEFAULT text-gray-500 dark:text-gray-300 font-extrabold"
              >
                ✕
              </button>
            </header>

            {/* Modal Body Container */}
            <div className="p-6 overflow-y-auto space-y-4">
              
              {/* Astro Sign Metadata Block */}
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border border-gray-150 dark:border-navy-DEFAULT/60">
                <div className="text-center">
                  <p className="text-[9px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.rashiRuler[language]}</p>
                  <p className="text-xs font-bold text-navy-dark dark:text-white mt-0.5">{selectedRashi.ruler[language]}</p>
                </div>
                <div className="text-center border-x border-gray-250 dark:border-navy-light px-2">
                  <p className="text-[9px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.rashiElement[language]}</p>
                  <p className="text-xs font-bold text-saffron-dark dark:text-gold-light mt-0.5 flex justify-center items-center gap-1">
                    <RashiElementIcon element={selectedRashi.elementId} />
                    {selectedRashi.element[language]}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[9px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-400">{LOCAL_TEXTS.dateRange[language]}</p>
                  <p className="text-[11px] font-bold text-navy-dark dark:text-white mt-0.5">{language === 'HI' ? selectedRashi.dateRange.HI : selectedRashi.dateRange.EN}</p>
                </div>
              </div>

              {/* Dynamic Content Renderer */}
              {isFetching ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
                  <Loader2 className="w-10 h-10 text-saffron-dark dark:text-gold-light animate-spin" />
                  <p className={`text-md text-gray-600 dark:text-gray-350 ${currentFont}`}>{LOCAL_TEXTS.consultingStars[language]}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {isOfflineResult && (
                    <div className="p-3.5 rounded-xl border border-amber-300/40 bg-amber-500/10 text-amber-700 dark:text-amber-450 text-xs space-y-1.5 select-none leading-relaxed">
                      <div className="flex items-center gap-1.5 font-bold">
                        <Info className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>{LOCAL_TEXTS.offlinePrediction[language]}</span>
                      </div>
                      <p className="text-[11.5px] text-gray-600 dark:text-gray-350">
                        {language === 'HI' 
                          ? "ब्रह्मांडीय डेटा संपर्क (इंटरनेट सहमति) सक्रिय नहीं है। सजीव एवं अत्यंत परिशुद्ध दैनिक ग्रहों का गोचर फल प्राप्त करने के लिए कृपया प्रोफ़ाइल सेटिंग्स में 'ब्रह्मांडीय डेटा संपर्क' सहमति सक्रिय करें।" 
                          : "Celestial internet grounding consent is not enabled. To secure high-accuracy live daily astrological alignments, please toggle the 'Celestial Grounding Consent' in your Profile settings."}
                      </p>
                    </div>
                  )}
                  
                  {/* The Horoscope Prediction Content Block */}
                  <div className="p-5 rounded-xl border border-gray-150 dark:border-navy-DEFAULT/80 bg-white dark:bg-navy-DEFAULT/50 shadow-inner whitespace-pre-wrap leading-relaxed text-[15px] text-gray-700 dark:text-gray-150 font-sans">
                    {rashifalResult}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Action Controls footer */}
            <footer className="p-4 border-t border-gray-150 dark:border-navy-DEFAULT bg-gray-50 dark:bg-navy-DEFAULT/50 flex justify-between gap-3 shrink-0">
              <button
                onClick={() => handleCopyText(rashifalResult)}
                disabled={isFetching || !rashifalResult}
                className="flex-1 py-2.5 px-4 rounded-xl border border-gray-250 dark:border-navy-DEFAULT bg-white dark:bg-navy-light text-navy-dark dark:text-gray-200 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:bg-gray-100 dark:hover:bg-navy-DEFAULT transition-all disabled:opacity-50"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-gray-500" />}
                <span>{copied ? LOCAL_TEXTS.copied[language] : LOCAL_TEXTS.copyButton[language]}</span>
              </button>

              <button
                onClick={() => setRashifalModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-saffron-dark hover:bg-saffron-dark/95 text-white text-xs font-bold flex items-center justify-center shadow-md transition-all"
              >
                {LOCAL_TEXTS.closeButton[language]}
              </button>
            </footer>

          </div>
        </div>
      )}

      {/* Announcements */}
      <div className="space-y-4">
        <h2 className={`text-xl font-bold text-navy-dark dark:text-white ${currentFont}`}>{TEXTS.announcements[language]}</h2>
        <div className="p-4 rounded-lg bg-white dark:bg-navy-light shadow">
          <h3 className="font-bold text-saffron-dark dark:text-gold-light">Annual Community Puja</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Next Sunday, 9 AM at the main temple. All are invited.</p>
        </div>
         <div className="p-4 rounded-lg bg-white dark:bg-navy-light shadow">
          <h3 className="font-bold text-saffron-dark dark:text-gold-light">New Course Added</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">Check out the 'Introduction to Sanskrit' course in the Courses tab!</p>
        </div>
      </div>
      
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setSettingsOpen(false)} />
      
      {userProfile && (
        <EditProfileModal
          isOpen={isEditProfileOpen}
          onClose={() => setEditProfileOpen(false)}
          userProfile={userProfile}
          onProfileUpdate={(updated) => {
            setUserProfile(updated);
            localStorage.setItem('userProfile', JSON.stringify(updated));
            if (updated.preferredLanguage) {
              setLanguage(updated.preferredLanguage);
              localStorage.setItem('language', updated.preferredLanguage);
            }
          }}
          language={language === 'HI' ? 'HI' : 'EN'}
        />
      )}
    </div>
  );
};

export default Home;
