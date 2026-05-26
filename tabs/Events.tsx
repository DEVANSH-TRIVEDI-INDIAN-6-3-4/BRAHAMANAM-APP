import React, { useState, useEffect, useMemo, useContext } from 'react';
import { AppContext } from '../App';
import type { AppContextType, UserProfile } from '../types';
import { Language } from '../types';
import { TEXTS } from '../constants';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Bell, 
  BellOff, 
  Bookmark, 
  Search, 
  Check, 
  Sparkles, 
  User, 
  Plus, 
  X,
  Trash2,
  AlertCircle,
  HelpCircle,
  Globe,
  Tag,
  Key
} from 'lucide-react';

export interface EventItem {
  id: string;
  title: { EN: string; HI: string };
  date: string; // YYYY-MM-DD
  time: { EN: string; HI: string };
  location: { EN: string; HI: string };
  description: { EN: string; HI: string };
  host: { EN: string; HI: string };
  category: 'yajna' | 'workshop' | 'meditation' | 'seminary';
  isOnline: boolean;
}

const getRelativeDateStr = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'evt_1',
    title: {
      EN: '184th Weekly Collective Hanuman Chalisa Recitation',
      HI: '184वां साप्ताहिक सामूहिक हनुमान चालीसा पाठ'
    },
    date: '2026-05-23',
    time: {
      EN: 'Saturday @ 07:00 PM (IST)',
      HI: 'दिन: शनिवार, समय: सायं ठीक 7 बजे'
    },
    location: {
      EN: 'Shri Balaji Hanuman Temple, Behind Goyal Press, Manpura, Harda',
      HI: 'श्री बालाजी हनुमान मंदिर, गोयल प्रेस के पीछे, मानपुरा, हरदा'
    },
    description: {
      EN: 'Jai Parshuram 🙏 Respected Vipra brethren, cordial invitation. Under the aegis of Brahmin Samaj Harda, for the resolve of Vipra Social Unity & propagation of Dharma, the 184th recitation of the weekly collective Hanuman Chalisa (continuously ongoing since 2022) has been organized. All Sanatanis are requested to kindly come with family and acquaintances. Contact: 9111272345, 9826797517, 9993288268. Applicant: Brahmin Samaj Welfare Society Harda, Reg. No. 01/08/02/33264/18.',
      HI: 'जय परशुराम🙏\nआदरणीय विप्रजन\n           सादर आमंत्रण \n\nब्राह्मण समाज हरदा के तत्वाधान में विप्र सामाजिक एकता एवं धर्म लो प्रचार के संकल्प के तहत 2022 से सतत जारी साप्ताहिक सामूहिक हनुमान चालीसा का \n184 वां पाठ \nदिनांक 23 मई 2026 \n दिन   -  शनिवार\nसमय - सायं ठीक 7 बजे\nअनुष्ठानकर्ता पं. राजेंद्र जोशी एवं मोनू यादव\nद्वारा - श्री बालाजी हनुमान मंदिर, गोयल प्रेस के पीछे, मानपुरा, हरदा\nपर रखा गया है ।\n\nआप सभी सनातनियों से निवेदन है कि आप सपरिवार एवं परिचितों सहित पधारने की कृपा करें। \nसम्पर्क- 9111272345, 9826797517  \n9993288268\n\nनिवेदक --- ब्राह्मण समाज वेलफेयर सोसायटी हरदा \nरजि.क्र.--01/08/02/33264/18'
    },
    host: {
      EN: 'Pt. Rajendra Joshi & Monu Yadav',
      HI: 'पं. राजेंद्र जोशी एवं मोनू यादव'
    },
    category: 'meditation',
    isOnline: false
  }
];

const LOCAL_TEXTS = {
  eventsTitle: { EN: "Vedic Community Events", HI: "वैदिक समुदाय आयोजन" },
  eventsSub: { EN: "Discover upcoming sacred ceremonies, virtual skill camps, and interactive Vedic discourses.", HI: "आगामी पवित्र अनुष्ठानों, आभासी कौशल शिविरों और परस्पर संवादात्मक वैदिक व्याख्यानों की खोज करें।" },
  searchPlaceholder: { EN: "Search events by title, host, or venue...", HI: "शीर्षक, आयोजक या स्थान द्वारा आयोजन खोजें..." },
  allTab: { EN: "All Schedule", HI: "सभी अनुसूची" },
  savedTab: { EN: "Saved / Interested", HI: "सहेजे गए / रुचि" },
  remindersTab: { EN: "Reminders Active", HI: "सक्रिय अनुस्मारक" },
  host: { EN: "Host / Acharya", HI: "आयोजक / आचार्य" },
  registerInterest: { EN: "Interested", HI: "रुचि है" },
  interestRegistered: { EN: "Saved", HI: "सहेजा गया" },
  setReminder: { EN: "Set Reminder", HI: "रिमाइंडर लगाएं" },
  reminderActive: { EN: "Reminder Set", HI: "रिमाइंडर सक्रिय" },
  noEvents: { EN: "No events found matching your search.", HI: "आपकी खोज से मेल खाने वाला कोई आयोजन नहीं मिला।" },
  online: { EN: "Online Webinar", HI: "ऑनलाइन वेबिनार" },
  inPerson: { EN: "In-Person Sanctuary", HI: "प्रत्यक्ष स्थल" },
  category: { EN: "Category", HI: "श्रेणी" },
  yajna: { EN: "Yajnas & Pujas", HI: "यज्ञ एवं पूजा" },
  workshop: { EN: "Skills & Camps", HI: "कौशल एवं शिविर" },
  meditation: { EN: "Dhyana & Chants", HI: "ध्यान एवं भजन" },
  seminary: { EN: "Gyan & Philosophy", HI: "ज्ञान एवं दर्शन" },
  reminderConsole: { EN: "Notifications & Alarms Desk", HI: "अधिसूचना एवं अलार्म डेस्क" },
  reminderConsoleSub: { EN: "Simulate system notifications for events registered below.", HI: "नीचे पंजीकृत आयोजनों के लिए सिस्टम सूचना सिम्युलेट करें।" },
  triggerTest: { EN: "Test Reminder Toast", HI: "अनुस्मारक परीक्षण करें" },
  testSuccess: { EN: "🔔 Sacred Bell Ring: Upcoming Event Reminder active! Tune into your inner stillness.", HI: "🔔 पावन शंखनाद: आगामी आयोजन की अनुस्मारक सूचना सक्रिय है! ध्यानमग्न रहें।" },
  clearAll: { EN: "Clear Reminders", HI: "सभी रिमाइंडर हटाएं" },
  reminderModalTitle: { EN: "Configure Alert Offset", HI: "अलार्म का समय चुनें" },
  reminderModalSub: { EN: "Set how early you would like to be alerted about", HI: "चुनें कि आप कब सचेत होना चाहते हैं" },
  offset1: { EN: "15 Minutes Before", HI: "15 मिनट पहले" },
  offset2: { EN: "1 Hour Before", HI: "1 घंटा पहले" },
  offset3: { EN: "1 Day Before", HI: "1 दिन पहले" },
  saveOffset: { EN: "Confirm Offset", HI: "अलार्म सेट करें" },
  successBadge: { EN: "Notification Saved Successfully!", HI: "अधिसूचना सफलतापूर्वक सहेजी गई!" },
  statsTotal: { EN: "Listed Events", HI: "कुल आयोजन" },
  statsSaved: { EN: "Saved", HI: "सहेजे गए" },
  statsActive: { EN: "Reminders", HI: "रिमाइंडर" },
  addToCalendar: { EN: "Add to Calendar", HI: "कैलेंडर में जोड़ें" },
  upcomingStatus: { EN: "Upcoming", HI: "आगामी" },
  ongoingStatus: { EN: "Ongoing Today", HI: "आज सक्रिय है" },
  pastStatus: { EN: "Concluded", HI: "सम्पन्न" },
  endedStatus: { EN: "Ended", HI: "समाप्त विवरण" }
};

interface VenueMiniProps {
  eventId: string;
  language: 'EN' | 'HI';
}

const VenueMiniMap: React.FC<VenueMiniProps> = ({ eventId, language }) => {
  return (
    <div className="mt-2.5 relative w-full sm:max-w-md h-24 rounded-xl overflow-hidden border border-gray-150 dark:border-navy-DEFAULT bg-gray-50 dark:bg-navy-DEFAULT/40 flex select-none group/map">
      {/* Micro Grid Background */}
      <svg className="absolute inset-0 w-full h-full text-gray-200/50 dark:text-navy-light/10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${eventId}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${eventId})`} />
      </svg>

      {/* Abstract geography vectors customized for Harda */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Abstract river/road/hills in Harda location */}
        <path d="M -10,30 Q 100,20 180,60 T 330,40" fill="none" stroke="#e0f2fe" strokeWidth="16" strokeLinecap="round" opacity="0.4" />
        <path d="M -10,30 Q 100,20 180,60 T 330,40" fill="none" stroke="#bae6fd" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
        {/* Temple design or location roads */}
        <line x1="140" y1="0" x2="140" y2="100" stroke="currentColor" strokeWidth="1.5" className="text-gray-300 dark:text-navy-light/45" strokeDasharray="3 3" />
        <circle cx="140" cy="50" r="16" fill="#f59e0b" opacity="0.1" />
        <circle cx="140" cy="50" r="8" fill="#f59e0b" opacity="0.2" />
      </svg>

      {/* Pulsing Target locator pin */}
      <div className="absolute top-1/2 left-[120px] sm:left-[140px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
        <span className="absolute w-7 h-7 bg-saffron/30 dark:bg-gold-DEFAULT/30 rounded-full animate-ping" />
        <span className="absolute w-12 h-12 bg-saffron/10 dark:bg-gold-DEFAULT/10 rounded-full scale-75 animate-pulse" />
        <div className="relative bg-gradient-to-br from-saffron to-gold-DEFAULT text-white dark:text-navy-dark rounded-full p-1.5 shadow-md border-2 border-white dark:border-navy-light transform group-hover/map:scale-110 transition-transform duration-300">
          <MapPin className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Floating coordinates stamp container */}
      <div className="absolute bottom-1.5 right-2 bg-white/90 dark:bg-navy-light/95 backdrop-blur px-2 py-0.5 rounded-lg border border-gray-150 dark:border-navy-DEFAULT text-[9px] font-mono font-bold tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1 shadow-sm">
        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
        <span>22.3392° N, 77.0989° E</span>
      </div>

      {/* Floating tag header overlay */}
      <div className="absolute top-1.5 left-2 bg-gradient-to-r from-saffron/90 to-gold-DEFAULT/95 text-white text-[8.5px] font-bold px-2 py-0.5 rounded shadow-sm border border-white/5 uppercase tracking-widest font-sans">
        {language === 'HI' ? 'पावन केंद्र मार्ग' : 'Sanctuary Map'}
      </div>
    </div>
  );
};

const Events: React.FC = () => {
  const { language, userProfile } = useContext(AppContext) as AppContextType & { userProfile: UserProfile | null };
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';

  const generatedRecommendations = useMemo(() => {
    if (!userProfile) return [];

    const list: Array<{
      id: string;
      title: { EN: string; HI: string };
      type: { EN: string; HI: string };
      reason: { EN: string; HI: string };
      actionLabel: { EN: string; HI: string };
      icon: string;
      badge: { EN: string; HI: string };
      details: { EN: string; HI: string };
    }> = [];

    const cityLower = (userProfile.city || "").toLowerCase();
    const ageVal = userProfile.age || 25; 
    const prefLang = userProfile.preferredLanguage || (language === 'HI' ? Language.HI : Language.EN);
    const gender = userProfile.gender || 'Male';

    // 1. Location-based Suggestions (Regional Vedic Content)
    if (cityLower.includes('harda') || cityLower.includes('manpura') || cityLower.includes('mp') || cityLower.includes('madhya')) {
      list.push({
        id: 'rec_loc_harda',
        title: {
          EN: "Narmada River ghats Evening Sandhya & Vedic Recitation",
          HI: "नर्मदा मैया संध्या आरती एवं वैदिक वेदपाठ स्वाध्याय"
        },
        type: { EN: "Regional Vedic Ritual", HI: "क्षेत्रीय वैदिक अनुष्ठान" },
        reason: {
          EN: `Tailored for your location in ${userProfile.city}`,
          HI: `आपके निवास स्थान (${userProfile.city}) के आधार पर निर्देशित`
        },
        actionLabel: { EN: "Learn Procedure", HI: "पद्धति जानें" },
        icon: "🌊",
        badge: { EN: "Harda Spiritual Hub", HI: "हरडा पावन क्षेत्र" },
        details: {
          EN: "Special evening ritual instructions and mantra lists organized during shukla paksha on Narmada Ghats.",
          HI: "नर्मदा तट पर होने वाली नियमित वेद सभाओं में प्रयुक्त होने वाले शुक्त तथा शांति पाठ संग्रह।"
        }
      });
    } else if (cityLower.includes('prayagraj') || cityLower.includes('allahabad') || cityLower.includes('up') || cityLower.includes('uttar')) {
      list.push({
        id: 'rec_loc_prayagraj',
        title: {
          EN: "Kumbha Mela Seva & Triveni Sangam Kalpavasa Guide",
          HI: "त्रिवेणी संगम स्नान, कल्पवास व्रत एवं वेद कथा संगोष्ठी"
        },
        type: { EN: "Regional Heritage Study", HI: "क्षेत्रीय पावन धरोहर स्वाध्याय" },
        reason: {
          EN: `Suggested for Prayagraj / UP residents (${userProfile.city})`,
          HI: `चूंकि आप प्रयागराज/उत्तर प्रदेश (${userProfile.city}) से जुड़े हैं`
        },
        actionLabel: { EN: "Explore Sangam Rituals", HI: "संगम अनुष्ठान देखें" },
        icon: "🪔",
        badge: { EN: "Prayagraj Sacred", HI: "प्रयागराज पावन क्षेत्र" },
        details: {
          EN: "Vedic snan guidelines, astrological tithis adjusted for local sunset times in Prayagraj region.",
          HI: "प्रयागराज के स्थानीय पंचांग के अनुसार वेदोक्त स्नान मुहूर्त, मंत्र और संकल्प विधि।"
        }
      });
    } else if (cityLower.includes('mumbai') || cityLower.includes('maharashtra') || cityLower.includes('pune')) {
      list.push({
        id: 'rec_loc_maharashtra',
        title: {
          EN: "Ganesh Atharvashirsha Vedic Chanting & Swara Study",
          HI: "श्री गणेश अथर्वशीर्ष वैदिक सस्वर पाठ एवं संस्कृत व्याकरण कक्षा"
        },
        type: { EN: "Vedic Phonetic Study", HI: "वैदिक सस्वर पाठ" },
        reason: {
          EN: `Tailored for Maharashtra/Mumbai region (${userProfile.city})`,
          HI: `आपके मुंबई/महाराष्ट्र (${userProfile.city}) क्षेत्र के मंडल के अनुकूल`
        },
        actionLabel: { EN: "Learn Swara Chants", HI: "सस्वर पाठ विधि सीखें" },
        icon: "🐘",
        badge: { EN: "Maharashtra Tradition", HI: "महाराष्ट्र परंपरा" },
        details: {
          EN: "Master Ganesha Atharvashirsha according to the rigorous Rigvedic rules of Udatta, Anudatta, and Svarita.",
          HI: "उदात्त, अनुदात्त और स्वरित के कठिन वैदिक नियमों के अनुसार प्रामाणिक अथर्वशीर्ष पाठ विधि।"
        }
      });
    } else {
      // General region fallback
      list.push({
        id: 'rec_loc_general',
        title: {
          EN: "Universal Daily Agnihotra & Sandhya Chanting Guides",
          HI: "सार्वभौमिक दैनिक अग्निहोत्र, पंचमहायज्ञ एवं त्रिकाल संध्या पद्धति"
        },
        type: { EN: "Universal Daily Sadhana", HI: "सार्वभौमिक नित्य कर्म" },
        reason: {
          EN: `Optimized for your place (${userProfile.city})`,
          HI: `आपके वर्तमान नगर वातावरण (${userProfile.city}) के अनुसार श्रेष्ठ योग`
        },
        actionLabel: { EN: "Get Rules", HI: "दिशानिर्देश प्राप्त करें" },
        icon: "🌅",
        badge: { EN: "Daily Vedic Way", HI: "दैनिक वेदोक्त दिनचर्या" },
        details: {
          EN: "Learn the scientific process of daily fire purification (Homa) based on your coordinates.",
          HI: "अपने स्थानीय सूर्योदय काल के आधार पर घरों में लघु अग्निहोत्र यज्ञ करने की सरल वैज्ञानिक विधि।"
        }
      });
    }

    // 2. Age-based Suggestions
    if (ageVal < 25) {
      list.push({
        id: 'rec_age_youth',
        title: {
          EN: "Youth Brahmacharya & Concentration enhancement study",
          HI: "विद्यार्थी ब्रह्मचर्य सूत्र, मेधा जनन मन्त्र एवं एकाग्रता संवर्धन"
        },
        type: { EN: "Youth Spiritual Guidance", HI: "युवा प्रज्ञा जाग्रति" },
        reason: {
          EN: `Matching your dynamic age of ${ageVal} years`,
          HI: `आपकी ऊर्जावान प्रखर युवा अवस्था (${ageVal} वर्ष) के उपयुक्त`
        },
        actionLabel: { EN: "View Concentration Tips", HI: "एकाग्रता सूत्र देखें" },
        icon: "🚀",
        badge: { EN: "Youth Focus", HI: "युवा संकल्प" },
        details: {
          EN: "Overcome digital distractions, build physical vitality, and learn the Saraswati intelligence mantra.",
          HI: "स्मरण शक्ति को तीव्र करने वाले वेदोक्त प्राणायाम और मां सरस्वती मेधा जनन मंत्र साधना विधि।"
        }
      });
    } else if (ageVal >= 55) {
      list.push({
        id: 'rec_age_senior',
        title: {
          EN: "Vedant Darshan & Upanishadic Peace Contemplation",
          HI: "वेदांत दर्शन, ईशावास्य उपनिषद स्वाध्याय एवं मोक्ष कल्याण साधना"
        },
        type: { EN: "Advanced Spiritual Study", HI: "गहन दार्शनिक स्वाध्याय" },
        reason: {
          EN: `Matching your serene age of ${ageVal} years`,
          HI: `आपकी वरिष्ठ परिपक्व आयु (${ageVal} वर्ष) के गौरव स्वरूप`
        },
        actionLabel: { EN: "Read Darshana Notes", HI: "दर्शन ज्ञान प्राप्त करें" },
        icon: "🧘‍♂️",
        badge: { EN: "Advanced Jñāna", HI: "गहन ज्ञान मार्ग" },
        details: {
          EN: "Dwell into absolute stillness of mind, self-examination, and lessons on the transience of life.",
          HI: "भगवद्गीता के सांख्य योग और आत्मबोध के सूत्रों पर आधारित मानसिक विश्रांति मार्ग।"
        }
      });
    } else {
      list.push({
        id: 'rec_age_mid',
        title: {
          EN: "Karma Yoga Mastery: Managing Stress with the Gita",
          HI: "निष्काम कर्मयोग: व्यावसायिक तनाव से मुक्ति एवं गृहस्थ धर्म सूत्र"
        },
        type: { EN: "Practical Vedanta", HI: "व्यावहारिक वेदांत अभ्यास" },
        reason: {
          EN: `Aided for your active phase of life (${ageVal} years)`,
          HI: `आपके उत्तरदायित्वपूर्ण जीवन चक्र (${ageVal} वर्ष) के मार्गदर्शक उपदेश`
        },
        actionLabel: { EN: "Explore Gita Strategies", HI: "प्रबन्धन सूत्र जानें" },
        icon: "🛡️",
        badge: { EN: "Professional Focus", HI: "व्यावसायिक कर्तव्य" },
        details: {
          EN: "Handle complex corporate/societal workloads without sacrificing mental calmness and devotion.",
          HI: "कठिन पारिवारिक तथा सामाजिक कर्तव्यों के बीच मानसिक संतुलन और आनंदमय अवस्था बनाए रखने की कला।"
        }
      });
    }

    // 3. Gender-based Content Suggestions
    if (gender === 'Female') {
      list.push({
        id: 'rec_gen_female',
        title: {
          EN: "Sri Suktam Recitation & Goddess Power Assembly",
          HI: "श्री सूक्तम पाठ शिविर एवं वेदों में नारी विदुषी परंपरा"
        },
        type: { EN: "Mother Divine Invocation", HI: "मातृशक्ति शक्ति संवर्धन" },
        reason: {
          EN: "Grounded to empower feminine spiritual practitioners",
          HI: "शक्ति संवर्धन तथा विदुषी जीवन शैली के मार्गदर्शन हेतु"
        },
        actionLabel: { EN: "Unlock Chanting Files", HI: "पाठ विधान खोलें" },
        icon: "🌺",
        badge: { EN: "Shakti Rituals", HI: "देवी शक्ति स्वाध्याय" },
        details: {
          EN: "Recite Rigveda's core Hymn of Lakshmi (Sri Suktam) with right voice pitch for abundance and peace.",
          HI: "सकारात्मक गृह ऊर्जा, सौभाग्य और शांति हेतु ऋग्वेदीय श्री सूक्त पाठ का सस्वर अभ्यास।"
        }
      });
    } else if (gender === 'Male') {
      list.push({
        id: 'rec_gen_male',
        title: {
          EN: "Rudra Chants, Shiva Tandava & Brahmanya Dharma Study",
          HI: "रुद्राष्टाध्यायी पाठ विधि एवं शिव ताण्डव वीर रस संकल्प पाठ"
        },
        type: { EN: "Spiritual Vitality Camp", HI: "आध्यात्मिक तेज संवर्धन" },
        reason: {
          EN: "Curated to build confidence & protective aura",
          HI: "विप्र पुरुष संकल्पबल, सदाचार और रक्षक ऊर्जा संवर्धन हेतु"
        },
        actionLabel: { EN: "Learn Energy Chants", HI: "ऊर्जा पाठ सीखें" },
        icon: "🔱",
        badge: { EN: "Rudra Worship", HI: "रुद्र आराधना" },
        details: {
          EN: "Incorporate regular recite of pure Sanskrit shielding mantras like Shiva Kavacha with discipline.",
          HI: "आत्मबल और मानसिक सुरक्षा हेतु महाशक्तिशाली शिव कवच एवं तांडव स्तोत्र का सटीक विधि पाठ।"
        }
      });
    }

    // 4. Preferred Language specific regional study
    if (prefLang === Language.HI) {
      list.push({
        id: 'rec_lang_hi',
        title: {
          EN: "Vedic Sanskrit Pronunciation Masterclass (Hindi Medium)",
          HI: "मंत्रोच्चार त्रुटि निवारण: पाणिनीय वर्णमाला सस्वर उच्चारण वर्ग"
        },
        type: { EN: "Language & Phonological Mastery", HI: "भाषा एवं स्वर शुद्धि" },
        reason: {
          EN: "Created because your preferred language is Hindi",
          HI: "चूंकि आपकी प्राथमिक भाषा हिन्दी है, इसलिए यह विशेष रूप से अनुकूलित है"
        },
        actionLabel: { EN: "Start Lessons", HI: "व्याकरण पाठ खोलें" },
        icon: "📚",
        badge: { EN: "Vedic Phonetics", HI: "वेदवाणी स्वर शुद्धि" },
        details: {
          EN: "Detailed pronunciation guides in easy Hindi to ensure your chanting yields the desired spiritual impact.",
          HI: "संस्कृत संधियों, विसर्ग तथा अनुस्वारों के उच्चारण संबंधी सूक्ष्म त्रुटियों को दूर करने की सरल कुंजी।"
        }
      });
    }

    return list;
  }, [userProfile, language]);

  // Helper to determine event status relative to today's date
  const getEventStatus = (eventDate: string): 'upcoming' | 'ongoing' | 'past' => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;

    if (eventDate === todayStr) {
      return 'ongoing';
    } else if (eventDate < todayStr) {
      return 'past';
    } else {
      return 'upcoming';
    }
  };

  // Search & Category Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentViewTab, setCurrentViewTab] = useState<'all' | 'saved' | 'reminders'>('all');

  // States for user events storage loaded from server
  const [userEvents, setUserEvents] = useState<EventItem[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState<boolean>(true);

  // Modals visibility states
  const [showEventPasskeyModal, setShowEventPasskeyModal] = useState<boolean>(false);
  const [showEventFormModal, setShowEventFormModal] = useState<boolean>(false);

  // Form input states for security
  const [eventPasskeyInput, setEventPasskeyInput] = useState<string>('');
  const [eventPasskeyError, setEventPasskeyError] = useState<string | null>(null);

  // Form fields states for new event
  const [evtTitleEn, setEvtTitleEn] = useState<string>('');
  const [evtTitleHi, setEvtTitleHi] = useState<string>('');
  const [evtDate, setEvtDate] = useState<string>('');
  const [evtTimeEn, setEvtTimeEn] = useState<string>('');
  const [evtTimeHi, setEvtTimeHi] = useState<string>('');
  const [evtLocationEn, setEvtLocationEn] = useState<string>('');
  const [evtLocationHi, setEvtLocationHi] = useState<string>('');
  const [evtDescriptionEn, setEvtDescriptionEn] = useState<string>('');
  const [evtDescriptionHi, setEvtDescriptionHi] = useState<string>('');
  const [evtHostEn, setEvtHostEn] = useState<string>('');
  const [evtHostHi, setEvtHostHi] = useState<string>('');
  const [evtCategory, setEvtCategory] = useState<'yajna' | 'workshop' | 'meditation' | 'seminary'>('meditation');
  const [evtIsOnline, setEvtIsOnline] = useState<boolean>(false);

  const [isPostingEvent, setIsPostingEvent] = useState<boolean>(false);
  const [postEventError, setPostEventError] = useState<string | null>(null);

  // Persistence State
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [reminders, setReminders] = useState<{ [eventId: string]: string }>({}); // eventId -> offset (string)
  
  // Dialog / Toast state
  const [activeToast, setActiveToast] = useState<string | null>(null);
  const [showConfigModal, setShowConfigModal] = useState<string | null>(null); // contains eventId
  const [selectedOffset, setSelectedOffset] = useState<string>('1hour');

  const fetchUserEvents = async () => {
    setIsLoadingEvents(true);
    try {
      const res = await fetch('/api/events');
      if (res.ok) {
        const data = await res.json();
        setUserEvents(data);
      }
    } catch (err) {
      console.error("Failed to fetch user events", err);
    } finally {
      setIsLoadingEvents(false);
    }
  };

  const handleVerifyEventPasskey = (e: React.FormEvent) => {
    e.preventDefault();
    if (eventPasskeyInput === '789456' || eventPasskeyInput === '6769071') {
      setEventPasskeyError(null);
      setEventPasskeyInput('');
      setShowEventPasskeyModal(false);
      setShowEventFormModal(true); // Open actual creation form
    } else {
      setEventPasskeyError(
        language === 'HI' 
          ? 'गलत पिन कोड! कृपया पुनः प्रयास करें।' 
          : 'Incorrect Passkey! Please try again.'
      );
    }
  };

  const handlePostEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitleEn || !evtTitleHi || !evtDate || !evtTimeEn || !evtTimeHi || !evtLocationEn || !evtLocationHi || !evtHostEn || !evtHostHi) {
      setPostEventError(language === 'HI' ? "कृपया सभी आवश्यक फ़ील्ड भरें।" : "Please fill in all required fields.");
      return;
    }

    setIsPostingEvent(true);
    setPostEventError(null);

    const payload = {
      title: {
        EN: evtTitleEn,
        HI: evtTitleHi
      },
      date: evtDate,
      time: {
        EN: evtTimeEn,
        HI: evtTimeHi
      },
      location: {
        EN: evtLocationEn,
        HI: evtLocationHi
      },
      description: {
        EN: evtDescriptionEn || evtTitleEn,
        HI: evtDescriptionHi || evtTitleHi
      },
      host: {
        EN: evtHostEn,
        HI: evtHostHi
      },
      category: evtCategory,
      isOnline: !!evtIsOnline
    };

    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        // Success
        await fetchUserEvents();
        
        // Clear forms
        setEvtTitleEn('');
        setEvtTitleHi('');
        setEvtDate('');
        setEvtTimeEn('');
        setEvtTimeHi('');
        setEvtLocationEn('');
        setEvtLocationHi('');
        setEvtDescriptionEn('');
        setEvtDescriptionHi('');
        setEvtHostEn('');
        setEvtHostHi('');
        setEvtCategory('meditation');
        setEvtIsOnline(false);
        setShowEventFormModal(false);

        // Feedback
        showToast(language === 'HI' ? "बधाई हो! आपका नया आयोजन सफलतापूर्वक प्रकाशित कर दिया गया है।" : "Congratulations! Your event has been successfully published.");
      } else {
        const errorData = await res.json();
        setPostEventError(errorData.error || "Failed to post event");
      }
    } catch (err) {
      console.error("Event uploading error:", err);
      setPostEventError(language === 'HI' ? "सर्वर त्रुटि" : "Server communication error");
    } finally {
      setIsPostingEvent(false);
    }
  };

  // Load persistence inside useEffect
  useEffect(() => {
    try {
      const storedSaved = localStorage.getItem('events_saved');
      if (storedSaved) {
        setSavedIds(JSON.parse(storedSaved));
      }
      const storedReminders = localStorage.getItem('events_reminders');
      if (storedReminders) {
        setReminders(JSON.parse(storedReminders));
      }
    } catch (e) {
      console.error("Local persistence failed for Events state", e);
    }
    fetchUserEvents();
  }, []);

  const saveSavedState = (newSaved: string[]) => {
    setSavedIds(newSaved);
    localStorage.setItem('events_saved', JSON.stringify(newSaved));
  };

  const saveRemindersState = (newReminders: { [eventId: string]: string }) => {
    setReminders(newReminders);
    localStorage.setItem('events_reminders', JSON.stringify(newReminders));
  };

  // Toggle interest
  const handleToggleSave = (id: string) => {
    let updated: string[];
    if (savedIds.includes(id)) {
      updated = savedIds.filter(item => item !== id);
      showToast(language === 'HI' ? "सहेजे गए सूची से हटाया गया।" : "Removed from Saved list.");
    } else {
      updated = [...savedIds, id];
      showToast(language === 'HI' ? "सफलतापूर्वक आपकी रुचि सहेजी गई!" : "Interest successfully saved!");
    }
    saveSavedState(updated);
  };

  // Trigger Custom notification alert toast
  const showToast = (message: string) => {
    setActiveToast(message);
    setTimeout(() => {
      setActiveToast(null);
    }, 4500);
  };

  // Open custom alarm config modal
  const handleOpenReminderConfig = (id: string) => {
    if (reminders[id]) {
      // Remove reminder directly
      const updated = { ...reminders };
      delete updated[id];
      saveRemindersState(updated);
      showToast(language === 'HI' ? "रिमाइंडर सफलतापूर्वक निरस्त किया गया!" : "Reminder successfully disabled!");
    } else {
      setShowConfigModal(id);
      setSelectedOffset('1hour');
    }
  };

  // Confirm custom alarm setting
  const handleConfirmReminder = () => {
    if (showConfigModal) {
      const updated = { ...reminders, [showConfigModal]: selectedOffset };
      saveRemindersState(updated);
      const name = allEvents.find(e => e.id === showConfigModal)?.title[language] || '';
      showToast(
        language === 'HI' 
          ? `शानदार! "${name}" के लिए स्मरण पत्र सक्रिय किया गया है।`
          : `Perfect! Chime alert scheduled for "${name}".`
      );
      setShowConfigModal(null);
    }
  };

  // Trigger global mock bell audio test
  const triggerBellTest = () => {
    showToast(LOCAL_TEXTS.testSuccess[language]);
  };

  // Clear all schedules
  const clearAllReminders = () => {
    saveRemindersState({});
    saveSavedState([]);
    showToast(language === 'HI' ? "सभी स्थानीय आंकड़े मिटा दिए गए हैं।" : "All local metrics reset successfully.");
  };

  // Helper to parse "08:00 AM - 12:00 PM (IST)" times matched with "YYYY-MM-DD" date
  const getIcsDateString = (dateStr: string, timeStrEn: string): { start: string; end: string } => {
    let startTime = "09:00:00";
    let endTime = "10:00:00";
    
    try {
      const mainTime = timeStrEn.replace(/\(IST\)/gi, "").trim();
      const parts = mainTime.split("-");
      if (parts.length === 2) {
        const parseTime = (str: string) => {
          const trimmed = str.trim();
          const timeParts = trimmed.match(/(\d+):(\d+)\s*(AM|PM)/i);
          if (timeParts) {
            let hours = parseInt(timeParts[1], 10);
            const minutes = timeParts[2];
            const ampm = timeParts[3].toUpperCase();
            if (ampm === 'PM' && hours < 12) {
              hours += 12;
            } else if (ampm === 'AM' && hours === 12) {
              hours = 0;
            }
            const formattedHours = hours.toString().padStart(2, '0');
            return `${formattedHours}:${minutes}:00`;
          }
          return null;
        };
        
        const parsedStart = parseTime(parts[0]);
        const parsedEnd = parseTime(parts[1]);
        if (parsedStart) startTime = parsedStart;
        if (parsedEnd) endTime = parsedEnd;
      }
    } catch (e) {
      console.error("Failed to parse event time", e);
    }
    
    const cleanDate = dateStr.replace(/-/g, "");
    const cleanStart = startTime.replace(/:/g, "");
    const cleanEnd = endTime.replace(/:/g, "");
    
    return {
      start: `${cleanDate}T${cleanStart}`,
      end: `${cleanDate}T${cleanEnd}`
    };
  };

  // Download ICS File
  const handleDownloadICS = (event: EventItem) => {
    const { start, end } = getIcsDateString(event.date, event.time.EN);
    const summary = event.title[language];
    const description = `${event.description[language]}\\n\\nHost: ${event.host[language]}`;
    const location = event.location[language];

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Brahmanam//Events Desk//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${event.id}-calendar@brahmanam.org`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART;TZID=Asia/Kolkata:${start}`,
      `DTEND;TZID=Asia/Kolkata:${end}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const icsContent = icsLines.join('\r\n');
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${event.id}_event.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast(
      language === 'HI' 
        ? "कैलेंडर फ़ाइल (.ics) डाउनलोड शुरू हो गया है!" 
        : "Calendar file (.ics) downloaded successfully!"
    );
  };

  // Combine custom server events and hardcoded events
  const allEvents = useMemo(() => {
    return [...EVENTS_DATA, ...userEvents];
  }, [userEvents]);

  // Filter events according to active query inputs
  const filteredEvents = useMemo(() => {
    return allEvents.filter(event => {
      // Filter by Search Query
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        event.title.EN.toLowerCase().includes(searchLower) ||
        event.title.HI.toLowerCase().includes(searchLower) ||
        event.host.EN.toLowerCase().includes(searchLower) ||
        event.host.HI.toLowerCase().includes(searchLower) ||
        event.location.EN.toLowerCase().includes(searchLower) ||
        event.location.HI.toLowerCase().includes(searchLower);

      // Filter by Category
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;

      // Filter by Active Side-tab
      let matchesView = true;
      if (currentViewTab === 'saved') {
        matchesView = savedIds.includes(event.id);
      } else if (currentViewTab === 'reminders') {
        matchesView = !!reminders[event.id];
      }

      return matchesSearch && matchesCategory && matchesView;
    });
  }, [allEvents, searchTerm, selectedCategory, currentViewTab, savedIds, reminders]);

  // Statistics counters
  const totalEventsCount = allEvents.length;
  const savedEventsCount = savedIds.length;
  const remindersCount = Object.keys(reminders).length;

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto pb-10">
      
      {/* Top Floating Notification Toast */}
      {activeToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-navy-dark dark:bg-navy-light text-white dark:text-gold-light border border-saffron dark:border-gold-DEFAULT text-xs sm:text-sm font-semibold rounded-xl shadow-2xl py-3.5 px-5 flex items-center gap-3 animate-fade-in animate-bounce max-w-[90%] leading-relaxed">
          <span className="text-base">🔔</span>
          <p>{activeToast}</p>
        </div>
      )}

      {/* Elegant Banner Header */}
      <header className="relative overflow-hidden bg-gradient-to-tr from-saffron to-gold-DEFAULT dark:from-navy-light dark:to-navy-DEFAULT p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-saffron-light/40 dark:border-navy-DEFAULT">
        <div className="space-y-2 text-center md:text-left relative z-10 flex-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-white/20 dark:bg-gold-DEFAULT/10 dark:text-gold-light text-navy-dark border border-white/25">
            <Sparkles className="w-3 h-3 text-gold-DEFAULT" />
            {language === 'HI' ? "सनातनी धर्म सभा" : "Sanatana Dharma Gathering"}
          </span>
          <h1 className={`text-2xl sm:text-3.5xl font-extrabold tracking-tight dark:text-white text-navy-dark ${currentFont}`}>
            {LOCAL_TEXTS.eventsTitle[language]}
          </h1>
          <p className="text-xs sm:text-sm text-navy-dark/80 dark:text-gray-350 leading-relaxed font-sans max-w-lg">
            {LOCAL_TEXTS.eventsSub[language]}
          </p>
        </div>

        {/* Counter Stats Container */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full md:w-auto shrink-0 z-10 bg-white/10 dark:bg-navy-dark/40 p-4 rounded-2xl border border-white/15 backdrop-blur">
          <div className="text-center font-sans">
            <span className="block text-xl sm:text-2xl font-extrabold text-navy-dark dark:text-gold-light leading-none">
              {totalEventsCount}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-navy-dark/80 dark:text-gray-400 font-bold">
              {LOCAL_TEXTS.statsTotal[language]}
            </span>
          </div>
          <div className="text-center font-sans border-x border-white/10 px-2 sm:px-4">
            <span className="block text-xl sm:text-2xl font-extrabold text-navy-dark dark:text-gold-light leading-none">
              {savedEventsCount}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-navy-dark/80 dark:text-gray-400 font-bold">
              {LOCAL_TEXTS.statsSaved[language]}
            </span>
          </div>
          <div className="text-center font-sans">
            <span className="block text-xl sm:text-2xl font-extrabold text-navy-dark dark:text-gold-light leading-none">
              {remindersCount}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-navy-dark/80 dark:text-gray-400 font-bold">
              {LOCAL_TEXTS.statsActive[language]}
            </span>
          </div>
        </div>
      </header>

      {/* 🎯 Dynamic Personalized Recommendations based on User Profile (Age, Gender, Location, Language) */}
      {userProfile && generatedRecommendations.length > 0 && (
        <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20 dark:from-navy-light/60 dark:to-navy-dark border border-saffron/15 dark:border-gold-DEFAULT/15 shadow-sm space-y-4 relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-saffron to-gold-DEFAULT" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <div>
                <h3 className={`text-md font-extrabold text-navy-dark dark:text-white ${currentFont}`}>
                  {language === 'HI' ? 'आपके लिए विशेष वैदिक अनुशंसाएं' : 'Tailored Vedic Path Recommendations'}
                </h3>
                <p className="text-[10px] text-gray-400 dark:text-gray-450 font-sans">
                  {language === 'HI' 
                    ? `आपकी प्रोफाइल (आयु: ${userProfile.age || 'सक्रिय'}, लिंग: ${userProfile.gender || 'सामान्य'}, स्थान: ${userProfile.city || 'सनातन'}) के आधार पर गतिशील अनुकूलन`
                    : `Dynamic suggestions based on your Profile (Age: ${userProfile.age || 'N/A'}, Gender: ${userProfile.gender || 'N/A'}, Region: ${userProfile.city || 'N/A'})`
                  }
                </p>
              </div>
            </div>
            <span className="text-[8.5px] bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {language === 'HI' ? 'लाइव सिंक' : 'Live Synced'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {generatedRecommendations.map((rec) => {
              const recTitle = language === 'HI' ? rec.title.HI : rec.title.EN;
              const recType = language === 'HI' ? rec.type.HI : rec.type.EN;
              const recReason = language === 'HI' ? rec.reason.HI : rec.reason.EN;
              const recBadge = language === 'HI' ? rec.badge.HI : rec.badge.EN;
              const recDetails = language === 'HI' ? rec.details.HI : rec.details.EN;
              const recAction = language === 'HI' ? rec.actionLabel.HI : rec.actionLabel.EN;

              return (
                <div 
                  key={rec.id} 
                  className="p-4 rounded-2xl bg-white/70 dark:bg-navy-dark/70 border border-gray-150/60 dark:border-white/5 hover:border-saffron/30 dark:hover:border-gold-DEFAULT/30 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group text-left"
                >
                  <div className="space-y-2">
                    {/* Header line with badge & type */}
                    <div className="flex items-center justify-between gap-2 flex-wrap text-left">
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-saffron dark:text-gold-light">
                        {recType}
                      </span>
                      <span className="text-[8px] uppercase tracking-widest font-extrabold text-gray-500 dark:text-gold-light/60 bg-gray-50 dark:bg-navy-light px-2 py-0.5 rounded-full border border-gray-150/50 dark:border-white/5">
                        {recBadge}
                      </span>
                    </div>

                    {/* Main Title */}
                    <h4 className={`text-xs sm:text-sm font-black text-navy-dark dark:text-white leading-snug group-hover:text-saffron transition-colors text-left ${currentFont}`}>
                      <span className="mr-1.5">{rec.icon}</span>
                      {recTitle}
                    </h4>

                    {/* Short custom descriptions */}
                    <p className="text-[11px] text-gray-550 dark:text-gray-350 leading-relaxed font-sans text-left">
                      {recDetails}
                    </p>
                  </div>

                  {/* Footnote reason and Action button */}
                  <div className="mt-3.5 pt-3 border-t border-gray-150/60 dark:border-white/5 flex items-center justify-between gap-2.5">
                    <span className="text-[9.5px] font-medium text-gray-400 dark:text-gray-450 flex items-center gap-1">
                      <span className="text-amber-500 scale-95 select-none">ℹ️</span>
                      {recReason}
                    </span>
                    <button 
                      onClick={() => {
                        const alertMsg = language === 'HI' 
                          ? `✨ आपने "${recTitle}" की विधा में गहरी रुचि व्यक्त की है। आगामी पर्व संस्कारों में इस साधना के विशेष अनुष्ठान का लिंक आपके पंजीकृत ईमेल पर संचरित किया जाएगा। ब्रह्म ज्ञान की प्राप्ति हो!` 
                          : `✨ You have registered interest in "${recTitle}". A custom direct access key/procedure manual has been sent to your spiritual profile dashboard. May wisdom guide you!`;
                        alert(alertMsg);
                      }}
                      className="text-[10px] bg-gray-50 dark:bg-navy-light text-navy-dark dark:text-gold-light hover:bg-saffron hover:text-white dark:hover:bg-gold-dark dark:hover:text-navy-dark px-2.5 py-1 rounded-xl font-bold shadow-2xs group-hover:shadow-xs border border-gray-150 dark:border-white/5 cursor-pointer transition-all duration-300"
                    >
                      {recAction}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter Options and Notification Reminders Control Desk */}
      <div className="bg-white dark:bg-navy-light/95 rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-navy-DEFAULT/60 shadow-md space-y-4">
        
        {/* Search Input Box & Add Event Button row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
            <input
              type="text"
              placeholder={LOCAL_TEXTS.searchPlaceholder[language]}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-gray-50 dark:bg-navy-DEFAULT/40 border border-gray-200 dark:border-navy-DEFAULT/80 text-sm focus:outline-none focus:border-saffron dark:focus:border-gold-DEFAULT text-gray-800 dark:text-gray-200 transition-colors"
            />
          </div>
          <button
            onClick={() => { setShowEventPasskeyModal(true); setEventPasskeyInput(''); setEventPasskeyError(null); }}
            className="px-5 py-2.5 bg-gradient-to-r from-saffron to-saffron-dark hover:from-saffron-dark hover:to-saffron-dark/100 text-white text-xs font-bold rounded-full shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-all transform hover:scale-102 active:scale-98 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'HI' ? "नया आयोजन जोड़ें" : "Add Event"}</span>
          </button>
        </div>

        {/* View Segment Tab Bar & Category Pills */}
        <div className="flex flex-col gap-3 pt-1">
          {/* Main Segment Switcher */}
          <div className="flex bg-gray-100 dark:bg-navy-DEFAULT rounded-xl p-1 shrink-0">
            <button
              onClick={() => setCurrentViewTab('all')}
              className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all duration-350 cursor-pointer ${
                currentViewTab === 'all'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800'
              }`}
            >
              {LOCAL_TEXTS.allTab[language]}
            </button>
            <button
              onClick={() => setCurrentViewTab('saved')}
              className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all duration-350 cursor-pointer flex items-center justify-center gap-1.5 ${
                currentViewTab === 'saved'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
              <span>{LOCAL_TEXTS.savedTab[language]}</span>
              {savedEventsCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-saffron dark:bg-gold-DEFAULT text-white text-[9px] font-bold flex items-center justify-center">
                  {savedEventsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentViewTab('reminders')}
              className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all duration-350 cursor-pointer flex items-center justify-center gap-1.5 ${
                currentViewTab === 'reminders'
                  ? 'bg-white dark:bg-navy-light text-saffron-dark dark:text-gold-light shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800'
              }`}
            >
              <Bell className="w-3.5 h-3.5 fill-current" />
              <span>{LOCAL_TEXTS.remindersTab[language]}</span>
              {remindersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                  {remindersCount}
                </span>
              )}
            </button>
          </div>

          {/* Sub category horizontal pills scroll */}
          <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
            {[
              { id: 'all', EN: 'All Categories', HI: 'सभी श्रेणियाँ' },
              { id: 'yajna', EN: 'Yajnas & Pujas', HI: 'यज्ञ एवं पूजा' },
              { id: 'workshop', EN: 'Workshops & Camps', HI: 'कार्यशाला और शिविर' },
              { id: 'meditation', EN: 'Dhyana & Chants', HI: 'ध्यान एवं पाठ' },
              { id: 'seminary', EN: 'Philosophy & Gyan', HI: 'दर्शन व ज्ञान' }
            ].map((pill) => {
              const isActive = selectedCategory === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setSelectedCategory(pill.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-saffron/10 dark:bg-gold-DEFAULT/15 text-saffron-dark dark:text-gold-light border-saffron/30 dark:border-gold-DEFAULT/40 shadow-sm'
                      : 'bg-transparent text-gray-500 dark:text-gray-400 border-gray-150 dark:border-navy-DEFAULT hover:border-gray-300 dark:hover:border-navy-light/60'
                  }`}
                >
                  {pill[language]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Events Grid List */}
      <div className="space-y-4">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => {
            const isSaved = savedIds.includes(event.id);
            const reminderOffset = reminders[event.id];

            return (
              <article 
                key={event.id}
                className="relative overflow-hidden bg-white dark:bg-navy-light rounded-2xl border border-gray-100 dark:border-navy-DEFAULT/60 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-320 group"
              >
                {/* Decorative border banner on hover */}
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-saffron to-gold-DEFAULT opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  
                  {/* Event Meta Details Grid */}
                  <div className="space-y-3.5 flex-1 select-none">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* State status badge */}
                      {(() => {
                        const status = getEventStatus(event.date);
                        if (status === 'ongoing') {
                          return (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-550/20">
                              <span className="relative flex h-2 w-2 mr-0.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                              </span>
                              {LOCAL_TEXTS.ongoingStatus[language]}
                            </span>
                          );
                        } else if (status === 'past') {
                          return (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gray-50 dark:bg-slate-800/60 text-gray-400 dark:text-gray-400 border border-gray-200 dark:border-slate-700/60">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-slate-600 mr-0.5" />
                              {LOCAL_TEXTS.pastStatus[language]}
                            </span>
                          );
                        } else {
                          return (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-550/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-0.5" />
                              {LOCAL_TEXTS.upcomingStatus[language]}
                            </span>
                          );
                        }
                      })()}

                      {/* Category Badge */}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-orange-50 dark:bg-navy-DEFAULT text-saffron-dark dark:text-gold-light border border-saffron/10 dark:border-gold-DEFAULT/10">
                        <Tag className="w-3 h-3 text-saffron dark:text-gold-DEFAULT shrink-0" />
                        {LOCAL_TEXTS[event.category][language]}
                      </span>

                      {/* Online/In-person Badge */}
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                        event.isOnline 
                          ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10'
                          : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/10'
                      }`}>
                        <Globe className="w-3 h-3 shrink-0" />
                        {event.isOnline ? LOCAL_TEXTS.online[language] : LOCAL_TEXTS.inPerson[language]}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className={`text-base sm:text-xl font-bold text-gray-900 dark:text-white leading-snug group-hover:text-saffron transition-colors ${currentFont}`}>
                      {event.title[language]}
                    </h2>

                    {/* Venue & Time Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-350">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-saffron dark:text-gold-DEFAULT shrink-0" />
                        <span className="font-semibold text-gray-700 dark:text-gray-200">
                          {new Date(event.date).toLocaleDateString(language === 'HI' ? 'hi-IN' : 'en-US', {
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-saffron dark:text-gold-DEFAULT shrink-0" />
                        <span>{event.time[language]}</span>
                      </div>
                      <div className="flex items-center gap-2 sm:col-span-2">
                        <MapPin className="w-4 h-4 text-saffron dark:text-gold-DEFAULT shrink-0" />
                        <span className="italic">{event.location[language]}</span>
                      </div>
                    </div>

                    {/* Stylized Visual Local Map for In-Person Gatherings */}
                    <VenueMiniMap eventId={event.id} language={language} />

                    {/* Short text */}
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                      {event.description[language]}
                    </p>

                    {/* Host section */}
                    <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-navy-DEFAULT/40 text-xs">
                      <User className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 shrink-0" />
                      <span className="text-gray-400 dark:text-gray-500">
                        {LOCAL_TEXTS.host[language]}:
                      </span>
                      <span className="font-semibold text-gray-650 dark:text-gray-300">
                        {event.host[language]}
                      </span>
                    </div>
                  </div>

                  {/* Actions buttons stack */}
                  <div className="flex flex-wrap md:flex-col items-stretch gap-2.5 shrink-0 justify-end md:w-44">
                    
                    {/* Register Interest Save Button */}
                    <button
                      onClick={() => handleToggleSave(event.id)}
                      className={`flex-1 py-2 px-3.5 rounded-xl border text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all text-center ${
                        isSaved
                          ? 'border-saffron bg-saffron/10 text-saffron-dark dark:border-gold-DEFAULT dark:bg-gold-DEFAULT/15 dark:text-gold-light'
                          : 'border-gray-200 dark:border-navy-DEFAULT hover:border-saffron/50 dark:hover:border-gold-DEFAULT/50 text-gray-600 dark:text-gray-350 bg-white dark:bg-navy-DEFAULT'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? LOCAL_TEXTS.interestRegistered[language] : LOCAL_TEXTS.registerInterest[language]}</span>
                    </button>

                    {/* Save Reminder Button */}
                    {(() => {
                      const status = getEventStatus(event.date);
                      if (status === 'past') {
                        return (
                          <button
                            disabled
                            className="flex-1 py-2 px-3.5 rounded-xl border border-gray-150 bg-gray-50 text-gray-400 dark:bg-slate-850/40 dark:border-slate-700/60 dark:text-gray-500 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-not-allowed text-center animate-pulse-subtle"
                          >
                            <BellOff className="w-3.5 h-3.5 text-gray-350 dark:text-slate-600" />
                            <span>{LOCAL_TEXTS.pastStatus[language]}</span>
                          </button>
                        );
                      }
                      
                      return (
                        <button
                          onClick={() => handleOpenReminderConfig(event.id)}
                          className={`flex-1 py-2 px-3.5 rounded-xl border text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all text-center ${
                            reminderOffset
                              ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                              : 'border-gray-200 dark:border-navy-DEFAULT hover:border-amber-500/50 text-gray-600 dark:text-gray-350 bg-white dark:bg-navy-DEFAULT'
                          }`}
                        >
                          {reminderOffset ? (
                            <>
                              <Bell className="w-3.5 h-3.5 fill-current animate-swing" />
                              <div className="text-left leading-none font-sans">
                                <span className="block text-[10px] uppercase font-bold">{LOCAL_TEXTS.reminderActive[language]}</span>
                                <span className="text-[8px] opacity-80 block font-mono">
                                  {reminderOffset === '15min' ? LOCAL_TEXTS.offset1[language] : reminderOffset === '1hour' ? LOCAL_TEXTS.offset2[language] : LOCAL_TEXTS.offset3[language]}
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <BellOff className="w-3.5 h-3.5" />
                              <span>{LOCAL_TEXTS.setReminder[language]}</span>
                            </>
                          )}
                        </button>
                      );
                    })()}

                    {/* Add to Calendar Button */}
                    <button
                      onClick={() => handleDownloadICS(event)}
                      className="flex-1 py-2 px-3.5 rounded-xl border border-gray-200 dark:border-navy-DEFAULT hover:border-saffron/50 dark:hover:border-gold-DEFAULT/50 text-gray-600 dark:text-gray-350 bg-white dark:bg-navy-DEFAULT text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all text-center"
                    >
                      <Calendar className="w-3.5 h-3.5 text-saffron dark:text-gold-DEFAULT" />
                      <span>{LOCAL_TEXTS.addToCalendar[language]}</span>
                    </button>
                    
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="bg-white dark:bg-navy-light text-center p-12 rounded-2xl border border-dashed border-gray-200 dark:border-navy-DEFAULT text-gray-400 dark:text-gray-500 space-y-3 flex flex-col items-center">
            <AlertCircle className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            <p className={`text-sm font-medium ${currentFont}`}>{LOCAL_TEXTS.noEvents[language]}</p>
          </div>
        )}
      </div>

      {/* Dynamic Simulated Notification Reminders Desk */}
      <footer className="bg-gradient-to-b from-orange-50/40 to-amber-50/20 dark:from-navy-light/10 dark:to-navy-light/5 p-5 sm:p-6 rounded-3xl border border-saffron/10 dark:border-navy-DEFAULT/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className={`text-sm sm:text-base font-bold text-saffron-dark dark:text-gold-light ${currentFont}`}>
              {LOCAL_TEXTS.reminderConsole[language]}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
              {LOCAL_TEXTS.reminderConsoleSub[language]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            {/* Run a simulated alarm chime notification */}
            <button
              onClick={triggerBellTest}
              className="px-4 py-2 bg-saffron dark:bg-gold-dark hover:bg-saffron-dark dark:hover:bg-gold-DEFAULT text-white dark:text-navy-dark text-xs font-semibold rounded-xl cursor-pointer shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Bell className="w-3.5 h-3.5 fill-current animate-bounce" />
              <span>{LOCAL_TEXTS.triggerTest[language]}</span>
            </button>

            {/* Clear All Saved data */}
            {(savedEventsCount > 0 || remindersCount > 0) && (
              <button
                onClick={clearAllReminders}
                className="px-3 py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/10 rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{LOCAL_TEXTS.clearAll[language]}</span>
              </button>
            )}
          </div>
        </div>

        {/* Schedule dates listing if we have active reminders */}
        {remindersCount > 0 && (
          <div className="pt-4 border-t border-orange-100 dark:border-navy-DEFAULT/40 space-y-2">
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
              {language === 'HI' ? "सक्रिय अनुस्मारक सारणी:" : "Upcoming Reminders Agenda:"}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {allEvents.filter(evt => !!reminders[evt.id]).map(evt => (
                <div 
                  key={evt.id}
                  className="p-3 bg-white dark:bg-navy-DEFAULT/40 rounded-xl border border-gray-150/40 dark:border-navy-light/30 flex items-center justify-between text-xs font-sans text-gray-650 dark:text-gray-300"
                >
                  <div className="space-y-0.5 truncate pr-2">
                    <span className="font-semibold block truncate leading-tight">{evt.title[language]}</span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500">
                      {evt.date} • {evt.time[language].substring(0, 18)}...
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 px-2 py-0.5 rounded bg-amber-500/10 dark:bg-amber-400/10 text-[9px] text-amber-600 dark:text-amber-400 font-mono font-bold uppercase leading-none">
                    {reminders[evt.id]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </footer>

      {/* Specific Alert Offset Selection Modal / Popover */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm select-none">
          <div className="bg-white dark:bg-navy-light w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-gray-150 dark:border-navy-DEFAULT space-y-5 flex flex-col">
            <h3 className={`text-lg font-bold text-navy-dark dark:text-white leading-tight ${currentFont}`}>
              {LOCAL_TEXTS.reminderModalTitle[language]}
            </h3>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
              {LOCAL_TEXTS.reminderModalSub[language]}{' '}
              <span className="font-semibold text-gray-750 dark:text-gray-200">
                "{allEvents.find(e => e.id === showConfigModal)?.title[language]}"
              </span>.
            </p>

            {/* Config inputs options list */}
            <div className="space-y-2">
              {[
                { key: '15min', label: LOCAL_TEXTS.offset1[language] },
                { key: '1hour', label: LOCAL_TEXTS.offset2[language] },
                { key: '1day', label: LOCAL_TEXTS.offset3[language] }
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSelectedOffset(opt.key)}
                  className={`w-full py-2.5 px-4 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all border block cursor-pointer select-none ${
                    selectedOffset === opt.key
                      ? 'border-saffron bg-saffron/10 text-saffron-dark dark:border-gold-DEFAULT dark:bg-gold-DEFAULT/20 dark:text-gold-light'
                      : 'border-gray-150 dark:border-navy-DEFAULT hover:border-gray-300 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-navy-DEFAULT/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{opt.label}</span>
                    {selectedOffset === opt.key && <Check className="w-4 h-4 text-saffron dark:text-gold-DEFAULT" />}
                  </div>
                </button>
              ))}
            </div>

            {/* Confirmation actions footer buttons */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowConfigModal(null)}
                className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-navy-DEFAULT dark:hover:bg-navy-DEFAULT/80 text-gray-500 dark:text-gray-300 text-xs font-semibold rounded-xl cursor-pointer text-center"
              >
                {language === 'HI' ? "रद्द करें" : "Cancel"}
              </button>
              
              <button
                onClick={handleConfirmReminder}
                className="flex-1 py-2.5 bg-saffron dark:bg-gold-dark hover:bg-saffron-dark dark:hover:bg-gold-DEFAULT text-white dark:text-navy-dark text-xs font-semibold rounded-xl cursor-pointer shadow-sm text-center flex items-center justify-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{LOCAL_TEXTS.saveOffset[language]}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔐 EVENT PASSKEY VERIFICATION DIALOG */}
      {showEventPasskeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm shadow-xl">
          <div className="bg-white dark:bg-navy-dark w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-saffron/20 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-saffron-dark dark:text-gold-light">
                <Lock className="w-5 h-5" />
                <h3 className={`text-lg font-bold ${currentFont}`}>
                  {language === 'HI' ? "सुरक्षा सत्यापन" : "Security Verification"}
                </h3>
              </div>
              <button 
                onClick={() => { setShowEventPasskeyModal(false); setEventPasskeyInput(''); setEventPasskeyError(null); }}
                className="p-1 text-gray-400 hover:text-gray-650 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              {language === 'HI'
                ? "नया धार्मिक आयोजन पोस्ट करने के लिए कृपया प्राधिकृत पिन कोड दर्ज करें।"
                : "To post a community event, please verify using your administrative passkey."}
            </p>

            <form onSubmit={handleVerifyEventPasskey} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 block font-sans">
                  {language === 'HI' ? "पासकोड (Passkey)" : "Enter Administrative Passkey"}
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    maxLength={7}
                    placeholder="•••••••"
                    value={eventPasskeyInput}
                    onChange={(e) => setEventPasskeyInput(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-9 pr-4 py-2 text-center text-sm font-bold tracking-widest border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-900 dark:text-white outline-none focus:border-saffron"
                    autoFocus
                  />
                </div>
                {eventPasskeyError && (
                  <p className="text-red-500 text-xs font-semibold pt-1 animate-pulse">{eventPasskeyError}</p>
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

      {/* 📝 NEW EVENT CREATION FORM MODAL */}
      {showEventFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-navy-dark w-full max-w-lg rounded-3xl shadow-2xl border border-saffron/20 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-4 bg-gradient-to-r from-saffron to-saffron-dark text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-white" />
                <h2 className={`text-lg font-bold ${currentFont}`}>
                  {language === 'HI' ? "नवीन धार्मिक आयोजन का प्रकाशन" : "Publish New Event"}
                </h2>
              </div>
              <button 
                onClick={() => setShowEventFormModal(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-all text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handlePostEvent} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {postEventError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 text-red-650 dark:text-red-400 text-xs font-semibold rounded-xl leading-relaxed">
                  ⚠️ {postEventError}
                </div>
              )}

              {/* Title En & Hi */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    Event Title (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Maharudra Yajna Ceremony"
                    value={evtTitleEn}
                    onChange={(e) => setEvtTitleEn(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1 font-hindi">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    आयोजन शीर्षक (हिंदी) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="जैसे: महारुद्र यज्ञ उत्सव"
                    value={evtTitleHi}
                    onChange={(e) => setEvtTitleHi(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="space-y-1 font-sans">
                <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                  Event Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={evtDate}
                  onChange={(e) => setEvtDate(e.target.value)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                  required
                />
              </div>

              {/* Time En & Hi */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    Time String (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Saturday @ 07:00 PM (IST)"
                    value={evtTimeEn}
                    onChange={(e) => setEvtTimeEn(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1 font-hindi">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    समय का विवरण (हिंदी) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="जैसे: सायं ठीक 7:00 बजे से"
                    value={evtTimeHi}
                    onChange={(e) => setEvtTimeHi(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Location En & Hi */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    Location/Venue (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sri Ram Mandir, Harda"
                    value={evtLocationEn}
                    onChange={(e) => setEvtLocationEn(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1 font-hindi">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    आयोजन स्थल (हिंदी) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="जैसे: श्री राम मंदिर, हरदा"
                    value={evtLocationHi}
                    onChange={(e) => setEvtLocationHi(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Category & Online Toggle */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={evtCategory}
                    onChange={(e) => setEvtCategory(e.target.value as any)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                  >
                    <option value="yajna">Yajnas & Pujas (यज्ञ एवं पूजा)</option>
                    <option value="workshop">Workshops & Camps (शिविर)</option>
                    <option value="meditation">Dhyana & Chants (ध्यान एवं पाठ)</option>
                    <option value="seminary">Philosophy & Gyan (दर्शन व ज्ञान)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-5 select-none hover:scale-102 transition-transform cursor-pointer">
                  <input
                    type="checkbox"
                    id="evtIsOnline"
                    checked={evtIsOnline}
                    onChange={(e) => setEvtIsOnline(e.target.checked)}
                    className="w-4 h-4 rounded text-saffron accent-saffron bg-gray-100 border-gray-300 dark:bg-navy-DEFAULT dark:border-navy-light"
                  />
                  <label htmlFor="evtIsOnline" className="text-xs font-bold text-gray-700 dark:text-gray-300 cursor-pointer">
                    Is Online Webinar (ऑनलाइन वेबिनार है)
                  </label>
                </div>
              </div>

              {/* Host En & Hi */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    Host/Acharya (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acharya Rajendra Joshi"
                    value={evtHostEn}
                    onChange={(e) => setEvtHostEn(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1 font-hindi">
                  <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                    आयोजक / आचार्य (हिंदी) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="जैसे: आचार्य राजेंद्र जोशी"
                    value={evtHostHi}
                    onChange={(e) => setEvtHostHi(e.target.value)}
                    className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Description En */}
              <div className="space-y-1 font-sans font-sans">
                <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                  Description of Event (English)
                </label>
                <textarea
                  rows={2}
                  placeholder="Detail the sacred schedules, specific updates, contact guidelines, etc."
                  value={evtDescriptionEn}
                  onChange={(e) => setEvtDescriptionEn(e.target.value)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none leading-relaxed"
                />
              </div>

              {/* Description Hi */}
              <div className="space-y-1 font-hindi">
                <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block">
                  आयोजन का विवरण (हिंदी)
                </label>
                <textarea
                  rows={2}
                  placeholder="इस पवित्र और परोपकारी सामाजिक / धार्मिक कार्य के विवरण, स्थान, संपर्क विवरण आदि को लिखिए।"
                  value={evtDescriptionHi}
                  onChange={(e) => setEvtDescriptionHi(e.target.value)}
                  className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-navy-DEFAULT border-gray-200 dark:border-navy-light text-gray-950 dark:text-white focus:border-saffron focus:outline-none leading-relaxed"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-navy-DEFAULT/45 font-sans">
                <button
                  type="button"
                  onClick={() => setShowEventFormModal(false)}
                  className="flex-1 py-3 text-xs font-bold bg-gray-100 dark:bg-navy-DEFAULT text-gray-500 dark:text-gray-300 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer text-center font-semibold"
                >
                  {language === 'HI' ? "रद्द करें" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isPostingEvent}
                  className="flex-1 py-3 text-xs font-bold bg-saffron dark:bg-gold-dark hover:bg-saffron-dark text-white rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5 font-semibold"
                >
                  {isPostingEvent ? (
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span>{language === 'HI' ? "आयोजन प्रकाशित करें" : "Publish Event"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Events;
