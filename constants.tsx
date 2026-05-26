import React from 'react';
import type { Course, Leader, Campaign } from './types';
import { Language } from './types';
import { 
  Home, 
  MessagesSquare, 
  GraduationCap, 
  Sparkles, 
  Users, 
  Megaphone, 
  CalendarCheck, 
  Clock, 
  Settings, 
  X, 
  Send 
} from 'lucide-react';

export const AVATAR_OPTIONS = [
  '🙏', '🕉️', '🧘', '🪔', '⚜️', '✨', '☀️', '🌙',
  '📿', '📜', '🏛️', '🕊️', '🌿', '🔔', '🌺'
];

export const TEXTS = {
  appName: { EN: "Brahmanam", HI: "ब्राह्मणम्" },
  slogan: { EN: "Where Wisdom Meets Divinity.", HI: "यत्र ज्ञानं देवत्वेन सह मिलति।" },
  loginTitle: { EN: "Secure Access", HI: "सुरक्षित प्रवेश" },
  loginPrompt: { EN: "Enter Access Code", HI: "पिन कोड डालें" },
  loginButton: { EN: "Enter", HI: "प्रवेश करें" },
  incorrectCode: { EN: "Incorrect Code. Please try again.", HI: "गलत कोड। कृपया पुन प्रयास करें।" },
  createProfile: { EN: "Create Your Profile", HI: "अपनी प्रोफ़ाइल बनाएं" },
  chooseAvatar: { EN: "Choose Your Avatar", HI: "अपना अवतार चुनें" },
  fullName: { EN: "Full Name", HI: "पूरा नाम" },
  gender: { EN: "Gender", HI: "लिंग" },
  male: { EN: "Male", HI: "पुरुष" },
  female: { EN: "Female", HI: "महिला" },
  other: { EN: "Other", HI: "अन्य" },
  preferNotToSay: { EN: "Prefer not to say", HI: "बताना पसंद नहीं" },
  aboutYou: { EN: "About You", HI: "आपके बारे में" },
  city: { EN: "City", HI: "शहर" },
  saveProfile: { EN: "Save & Enter", HI: "सहेजें और प्रवेश करें" },
  fieldRequired: { EN: "This field is required", HI: "यह फ़ील्ड आवश्यक है" },
  avatarRequired: { EN: "Please select an avatar", HI: "कृपया एक अवतार चुनें" },
  namaste: { EN: "Namaste", HI: "नमस्ते", SA: "नमस्ते" },
  home: { EN: "Home", HI: "मुख्य पृष्ठ" },
  chat: { EN: "Chat", HI: "वार्ता" },
  courses: { EN: "Courses", HI: "पाठ्यक्रम" },
  brahmaAI: { EN: "Brahma AI", HI: "ब्रह्म AI" },
  leaders: { EN: "Leaders", HI: "नेता" },
  campaigns: { EN: "Campaigns", HI: "अभियान" },
  events: { EN: "Events", HI: "आयोजन" },
  comingSoon: { EN: "Coming Soon", HI: "जल्द आ रहा है" },
  dailyQuote: { EN: "Daily Vedic Quote", HI: "दैनिक वैदिक उद्धरण" },
  announcements: { EN: "Announcements", HI: "घोषणाएँ" },
  settings: { EN: "Settings", HI: "सेटिंग्स" },
  language: { EN: "Language", HI: "भाषा" },
  theme: { EN: "Theme", HI: "थीम" },
  light: { EN: "Light", HI: "प्रकाश" },
  dark: { EN: "Dark", HI: "अंधेरा" },
  about: { EN: "About", HI: "परिचय" },
  devInfo: { EN: "Developed by Devansh Trivedi (PDTKH).", HI: "देवांश त्रिवेदी (PDTKH) द्वारा विकसित।" },
  poweredBy: { EN: "Powered by Gemini, Copilot AI.", HI: "जेमिनी, कोपायलट एआई द्वारा संचालित।" },
  searchLeaders: { EN: "Search Leaders by City...", HI: "शहर से नेता खोजें..." },
  searchCourses: { EN: "Search courses by title or description...", HI: "शीर्षक या विवरण द्वारा पाठ्यक्रम खोजें..." },
  noCoursesFound: { EN: "No courses found matching your search.", HI: "आपकी खोज से मेल खाने वाला कोई पाठ्यक्रम नहीं मिला।" },
  joinCampaign: { EN: "Join", HI: "शामिल हों" },
  goal: { EN: "Goal", HI: "लक्ष्य" },
  raised: { EN: "Raised", HI: "जुटाया" },
  askBrahmaAI: { EN: "Ask Brahma AI anything...", HI: "ब्रह्म AI से कुछ भी पूछें..." },
  exampleQuery: { EN: "Example: Explain karma in Buddhism vs. Hinduism.", HI: "उदाहरण: बौद्ध और हिंदू धर्म में कर्म की व्याख्या करें।" },
  communityChat: { EN: "Community Chat", HI: "सामुदायिक वार्ता" },
  typeMessage: { EN: "Type a message...", HI: "संदेश लिखें..." },
  send: { EN: "Send", HI: "भेजें" },
  share: { EN: "Share", HI: "साझा करें" },
  copiedtext: { EN: "Campaign details copied to clipboard!", HI: "विवरण क्लिपबोर्ड पर कॉपी किया गया!" },
};

export const ICONS: { [key: string]: React.ReactNode } = {
  home: <Home className="w-6 h-6" />,
  chat: <MessagesSquare className="w-6 h-6" />,
  courses: <GraduationCap className="w-6 h-6" />,
  brahmaAI: <Sparkles className="w-6 h-6" />,
  leaders: <Users className="w-6 h-6" />,
  campaigns: <Megaphone className="w-6 h-6" />,
  events: <CalendarCheck className="w-6 h-6" />,
  comingSoon: <Clock className="w-6 h-6" />,
  settings: <Settings className="w-6 h-6" />,
  close: <X className="w-6 h-6" />,
  send: <Send className="w-6 h-6" />,
};


export const LEADERS_DATA: Leader[] = [
  {
    id: 1,
    regionType: 'National',
    region: 'Sarv Brahmin Samaj / Mahasabha',
    leadersAndRoles: 'Pandit Suresh Mishra; Ramesh Chandra Pandey; Lalit Mishra; Laxmikant Tiwari',
    cityNames: '—',
    notes: 'Core national office‑bearers listed in your document; Pandit Suresh Mishra cited as prominent national leader.'
  },
  {
    id: 2,
    regionType: 'State',
    region: 'Andhra Pradesh',
    leadersAndRoles: 'G. V. R. Rao (State Representative & General Coordinator)',
    cityNames: '—',
    notes: 'From your list; verify with state chapter.'
  },
  {
    id: 3,
    regionType: 'State',
    region: 'Arunachal Pradesh',
    leadersAndRoles: 'Northeast Regional Action Committee — Mithilesh Mishra (Zonal Coordinator)',
    cityNames: '—',
    notes: 'Administered via Northeast regional committee.'
  },
  {
    id: 4,
    regionType: 'State',
    region: 'Assam',
    leadersAndRoles: 'Dwipen Sharma (Regional Working Convener, Northeast Chapter)',
    cityNames: '—',
    notes: 'Northeast chapter oversight.'
  },
  {
    id: 5,
    regionType: 'State',
    region: 'Bihar',
    leadersAndRoles: 'Mithilesh Mishra (State President, Bihar Chapter)',
    cityNames: 'Sanjay Jha (Patna City President)',
    notes: 'Listed in your data; verify city posts.'
  },
  {
    id: 6,
    regionType: 'State',
    region: 'Chhattisgarh',
    leadersAndRoles: 'Narendra Mishra (State Coordinator); Ajay Mishra (Regional Secretary)',
    cityNames: 'Ramakant Tiwari (Bilaspur City President); Satish Mishra (Raipur Metropolitan Unit In‑charge)',
    notes: 'Multiple names provided; verify local units.'
  },
  {
    id: 7,
    regionType: 'State',
    region: 'Goa',
    leadersAndRoles: 'West Coast Regional Council — Anant Deshpande (Lead)',
    cityNames: '—',
    notes: 'Administered by West Coast council per your file.'
  },
  {
    id: 8,
    regionType: 'State',
    region: 'Gujarat',
    leadersAndRoles: 'Nitin Vyas (State President); Dr. Yazneshwari Shastri (Vice President)',
    cityNames: 'Pradeep Joshi (Ahmedabad City Convener)',
    notes: 'Verify factional wings and city convener.'
  },
  {
    id: 9,
    regionType: 'State',
    region: 'Haryana',
    leadersAndRoles: 'Surendra Badauta (State President); Suresh Sharma Ji (State Executive Coordinator)',
    cityNames: '—',
    notes: 'From your list; verify local appointments.'
  },
  {
    id: 10,
    regionType: 'State',
    region: 'Himachal Pradesh',
    leadersAndRoles: 'Satish Sharma (State Coordinator)',
    cityNames: 'Rakesh Kaushal (Shimla City Convener)',
    notes: 'Verify district/city roles.'
  },
  {
    id: 11,
    regionType: 'State',
    region: 'Jharkhand',
    leadersAndRoles: 'Awadh Kishore Pandey (State Coordinator)',
    cityNames: 'Upendra Tiwari (Ranchi City President); Abhay Kumar Shukla (Dhanbad Regional Convener)',
    notes: 'Verify city-level posts.'
  },
  {
    id: 12,
    regionType: 'State',
    region: 'Karnataka',
    leadersAndRoles: 'Ashok Haranahalli (State Mahasabha President); Aralumallige Parthsarathi (Senior Vice President)',
    cityNames: 'Srinivasa Murthy (Bengaluru City Representative)',
    notes: 'Verify factional wings.'
  },
  {
    id: 13,
    regionType: 'State',
    region: 'Kerala',
    leadersAndRoles: 'Narayanan Namboothiri (Southern Faction Zonal Representative)',
    cityNames: '—',
    notes: 'Southern faction representative listed.'
  },
  {
    id: 14,
    regionType: 'State',
    region: 'Madhya Pradesh',
    leadersAndRoles: 'Ramesh Gayakwad (State President); Sunil Sharma (State Executive Convener)',
    cityNames: 'Anand Dubey (Indore City President); Sanjay Chaturvedi (Bhopal City Convenor)',
    notes: 'Verify city convenors.'
  },
  {
    id: 15,
    regionType: 'State',
    region: 'Maharashtra',
    leadersAndRoles: 'Govind R. Kulkarni (State President); Sanjiv Kulkarni (State Youth Wing President)',
    cityNames: 'Anant Deshpande (Mumbai Metropolitan Unit In‑charge); Rajesh Sharma (Pune City Unit Coordinator)',
    notes: 'Verify metropolitan and city units.'
  },
  {
    id: 16,
    regionType: 'State',
    region: 'Manipur',
    leadersAndRoles: 'Northeast Regional Working Council — Dwipen Sharma (Oversight)',
    cityNames: '—',
    notes: 'Managed via Northeast council.'
  },
  {
    id: 17,
    regionType: 'State',
    region: 'Meghalaya',
    leadersAndRoles: 'Shillong Regional Unit — Northeast Zonal Council (Joint Administration)',
    cityNames: '—',
    notes: 'Jointly administered under Northeast zonal council.'
  },
  {
    id: 18,
    regionType: 'State',
    region: 'Mizoram',
    leadersAndRoles: 'Eastern Zonal Ad‑hoc Core Committee (Supervision)',
    cityNames: '—',
    notes: 'Supervised by Eastern zonal ad‑hoc committee.'
  },
  {
    id: 19,
    regionType: 'State',
    region: 'Nagaland',
    leadersAndRoles: 'Dimapur Community Unit Coordinator Network (Management)',
    cityNames: '—',
    notes: 'Managed via Dimapur community unit network.'
  },
  {
    id: 20,
    regionType: 'State',
    region: 'Odisha',
    leadersAndRoles: 'K. C. Misra (State Executive Convener)',
    cityNames: '—',
    notes: 'State executive convener listed.'
  },
  {
    id: 21,
    regionType: 'State',
    region: 'Punjab',
    leadersAndRoles: 'Pankaj Dogra (Punjab State Representative)',
    cityNames: 'Raman Sharma (Amritsar City Coordinator)',
    notes: 'Verify city coordinator.'
  },
  {
    id: 22,
    regionType: 'State',
    region: 'Rajasthan',
    leadersAndRoles: 'Pandit Suresh Mishra (National President); Dinesh Sharma (State President)',
    cityNames: 'Ajay Sharma (Jaipur City President); Shivcharan Sharma Ji (Gangapur City Senior Representative)',
    notes: 'Pandit Suresh cited nationally; Dinesh Sharma listed for state.'
  },
  {
    id: 23,
    regionType: 'State',
    region: 'Sikkim',
    leadersAndRoles: 'East‑Himalayan Brahmin Ad‑hoc Committee (Administration)',
    cityNames: '—',
    notes: 'Administered under East‑Himalayan ad‑hoc committee.'
  },
  {
    id: 24,
    regionType: 'State',
    region: 'Tamil Nadu',
    leadersAndRoles: 'S. V. Sekhar (State Core Coordinator & General Secretary)',
    cityNames: '—',
    notes: 'State core coordinator listed.'
  },
  {
    id: 25,
    regionType: 'State',
    region: 'Telangana',
    leadersAndRoles: 'Natesh Sastry (Hyderabad & State Faction Lead Coordinator)',
    cityNames: '—',
    notes: 'Hyderabad faction lead named.'
  },
  {
    id: 26,
    regionType: 'State',
    region: 'Tripura',
    leadersAndRoles: 'Agartala Local Advisory Board (Northeast Oversight)',
    cityNames: '—',
    notes: 'Administered by Agartala local advisory board.'
  },
  {
    id: 27,
    regionType: 'State',
    region: 'Uttar Pradesh',
    leadersAndRoles: 'Ashutosh Mishra (Ashu) (State President); Dr. B.N. Sharma (State Vice President Faction); Rakesh Chandra Sharma (State Working President); Brijraj Krishna Upadhyay (State Coordinator & Vice President)',
    cityNames: 'Anoop Shukla (Lucknow City President); Vikas Tiwari (Kanpur City Representative)',
    notes: 'Ashutosh Mishra confirmed in your notes; multiple city names provided.'
  },
  {
    id: 28,
    regionType: 'State',
    region: 'Uttarakhand',
    leadersAndRoles: 'Subhash Sharma (State President, Uttarakhand Faction)',
    cityNames: 'Dinesh Tiwari (Dehradun District Unit President)',
    notes: 'Verify district unit posts.'
  },
  {
    id: 29,
    regionType: 'State',
    region: 'West Bengal',
    leadersAndRoles: 'Satyabrata Banerjee (Kolkata Metropolitan Unit In‑charge)',
    cityNames: 'Pranab Chakraborty (Asansol Regional Coordinator)',
    notes: 'Verify regional coordinator.'
  },
  {
    id: 30,
    regionType: 'Union Territory',
    region: 'Andaman & Nicobar Islands',
    leadersAndRoles: 'South India Regional Council (oversight)',
    cityNames: '—',
    notes: 'Administered under South India regional council.'
  },
  {
    id: 31,
    regionType: 'Union Territory',
    region: 'Chandigarh',
    leadersAndRoles: 'Vijay Luxmi (UT In‑charge)',
    cityNames: '—',
    notes: 'UT in‑charge listed.'
  },
  {
    id: 32,
    regionType: 'Union Territory',
    region: 'Dadra & Nagar Haveli and Daman & Diu',
    leadersAndRoles: 'West Coast Regional Committee (Joint Administration)',
    cityNames: '—',
    notes: 'Joint administration noted.'
  },
  {
    id: 33,
    regionType: 'Union Territory',
    region: 'Delhi',
    leadersAndRoles: 'Delhi Regional Board (NCR Oversight)',
    cityNames: '—',
    notes: 'Delhi unit listed.'
  },
  {
    id: 39,
    regionType: 'International',
    region: 'Tasmania',
    leadersAndRoles: 'Devi Sharma (President, Tasmania Faction)',
    cityNames: '—',
    notes: 'Tasmania faction leader listed.'
  },
  {
    id: 40,
    regionType: 'International',
    region: 'Adelaide',
    leadersAndRoles: 'Anuj Vashisht (National Vice President, Adelaide Chapter)',
    cityNames: '—',
    notes: 'Adelaide chapter vice president listed.'
  },
  {
    id: 41,
    regionType: 'International',
    region: 'Melbourne',
    leadersAndRoles: 'Amit Kaushik (President, Melbourne Unit)',
    cityNames: '—',
    notes: 'Melbourne unit president listed.'
  }
];

export const COURSES_DATA: Course[] = [
    { id: 1, title: { [Language.EN]: 'Introduction to Vedas', [Language.HI]: 'वेदों का परिचय' }, description: { [Language.EN]: 'Understand the structure and significance of the four Vedas.', [Language.HI]: 'चार वेदों की संरचना और महत्व को समझें।' } },
    { id: 2, title: { [Language.EN]: 'Upanishadic Wisdom', [Language.HI]: 'उपनिषदीय ज्ञान' }, description: { [Language.EN]: 'A deep dive into the philosophical concepts of the Upanishads.', [Language.HI]: 'उपनिषदों की दार्शनिक अवधारणाओं में एक गहरा गोता।' } },
    { id: 3, title: { [Language.EN]: 'Daily Rituals & Mantras', [Language.HI]: 'दैनिक अनुष्ठान और मंत्र' }, description: { [Language.EN]: 'Learn the correct pronunciation and meaning of important daily mantras.', [Language.HI]: 'महत्वपूर्ण दैनिक मंत्रों का सही उच्चारण और अर्थ जानें।' } },
];

export const CAMPAIGNS_DATA: Campaign[] = [
  {
    id: 1,
    title: { 
      [Language.EN]: '🙏 Appeal for Temple Restoration 🙏', 
      [Language.HI]: '🙏 मंदिर जीर्णोद्धार हेतु विनम्र अपील 🙏' 
    },
    goal: 500000,
    current: 247000,
    description: {
      [Language.EN]: 'Dear Devotees,\n\nWith deep faith and devotion, we are launching an online campaign to restore and build the roof of the sacred DulaDEV Baba Temple in Gondagao near the holy Triveni Sangam River.\n\nThis temple is a symbol of our culture, spirituality, and community unity. Your generous contribution will help preserve this divine place for generations to come.\n\n📌 Donation Details:\nSamiti Name: Sree Dhuladav Janklayand Sewa Samati\nAddress: Gondagao Gangaysawari, Harda, M.P.\nReg No: 01/08/02/39031/22\nReg Date: 22/09/2022\n\n📞 Contact Numbers for Donation:\n9009246735, 9926419402\n\n👥 Volunteers:\nPraharsh Dale, Santosh Dale\n\n🎤 Campaigner:\nDevansh Trivedi (P.TD.T.K.H)\n\nEvery donation, big or small, brings us closer to completing this sacred mission. Let us unite in devotion and service.\n\nWith gratitude,\nSree Dhuladav Janklayand Sewa Samati',
      [Language.HI]: 'प्रिय श्रद्धालुओं,\n\nगहन श्रद्धा और भक्ति के साथ, हम पवित्र त्रिवेणी संगम नदी के समीप गोंडागांव में स्थित परम पूजनीय दूल्हादेव (DulaDEV) बाबा मंदिर के जीर्णोद्धार और गर्भगृह की छत के निर्माण कार्य हेतु ऑनलाइन अभियान शुरू कर रहे हैं।\n\nयह मंदिर हमारी संस्कृति, आध्यात्मिकता और सामाजिक एकता का पावन प्रतीक है। आपका उदार योगदान आने वाली पीढ़ियों के लिए इस दिव्य स्थान को संरक्षित करने में सहायक होगा।\n\n📌 दान का विवरण:\nसमिति का नाम: Sree Dhuladav Janklayand Sewa Samati\nपता: गोंडागांव गंगायसवारी, हरदा, मध्य प्रदेश\nपंजीकरण क्रमांक: 01/08/02/39031/22\nपंजीकरण तिथि: 22/09/2022\n\n📞 दान हेतु संपर्क सूत्र:\n9009246735, 9926419402\n\n👥 स्वयंसेवक:\nप्रहर्ष डेल, संतोष डेल\n\n🎤 प्रचारक:\nदेवांश त्रिवेदी (P.TD.T.K.H)\n\nहर छोटा-बड़ा योगदान इस पवित्र सेवा कार्य को पूर्ण करने में महत्वपूर्ण है। आइए इस धार्मिक अनुष्ठान में योगदान दें।\n\nकृपा और आभार सहित,\nSree Dhuladav Janklayand Sewa Samati'
    },
    recentActivity: [
      {
        id: 'act1_1',
        time: { [Language.EN]: '2 hours ago', [Language.HI]: '2 घंटे पहले' },
        user: { [Language.EN]: 'Devansh Trivedi', [Language.HI]: 'देवांश त्रिवेदी' },
        actionText: { [Language.EN]: 'Pledged voluntary campaign support & curation.', [Language.HI]: 'स्वैच्छिक अभियान समर्थन और संपादन का संकल्प लिया।' }
      },
      {
        id: 'act1_2',
        time: { [Language.EN]: '1 day ago', [Language.HI]: '1 दिन पहले' },
        user: { [Language.EN]: 'Praharsh Dale', [Language.HI]: 'प्रहर्ष डेल' },
        actionText: { [Language.EN]: 'Contributed ₹51,000 for building materials.', [Language.HI]: 'निर्माण सामग्री हेतु ₹51,000 का योगदान दिया।' },
        amount: 51000
      },
      {
        id: 'act1_3',
        time: { [Language.EN]: '3 days ago', [Language.HI]: '3 दिन पहले' },
        user: { [Language.EN]: 'Santosh Dale', [Language.HI]: 'संतोष डेल' },
        actionText: { [Language.EN]: 'Sponsored foundation architectural assessments.', [Language.HI]: 'बुनियाद वास्तुकला मूल्यांकन को प्रायोजित किया।' }
      }
    ]
  }
];

export const COMING_SOON_TABS = [
  { EN: 'Donations', HI: 'दान' },
  { EN: 'Podcasts', HI: 'पॉडकास्ट' },
  { EN: 'Matrimony', HI: 'विवाह' },
  { EN: 'E-Library', HI: 'ई-लाइब्रेरी' },
];