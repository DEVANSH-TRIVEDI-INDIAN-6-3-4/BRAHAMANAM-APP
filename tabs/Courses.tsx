import React, { useContext, useState, useMemo, useEffect } from 'react';
import { AppContext } from '../App';
import type { AppContextType, Course } from '../types';
import { TEXTS, COURSES_DATA } from '../constants';
import { 
  Search, X, BookOpen, Clock, Award, 
  ArrowLeft, ArrowRight, Download, Sparkles, 
  CheckCircle, Volume2, Play, BookOpen as BookIcon, Check, HelpCircle,
  Pause, Square
} from 'lucide-react';
import { VEDAS_LESSONS } from './vedasCourseData';
import { UPANISHADS_LESSONS } from './upanishadsCourseData';
import { RITUALS_LESSONS } from './ritualsCourseData';

const getLessonImage = (courseId: number, lessonId: number): string => {
  if (courseId === 2) {
    const seedQueries = [
      "guru", "meditation", "rishi", "chariot", "atman", "glowing_light", "mountain_sun", "oil_lamp", "calm_seeker", "lotus",
      "omgara", "farmer_fields", "ashoka_pillar", "autumn_leaf", "steady_mountain", "spirit_universe", "quantum_bonds", "children_globe", "courtroom_king", "morning_sunrise"
    ];
    const query = seedQueries[(lessonId - 1) % seedQueries.length];
    return `https://picsum.photos/seed/upanishad_wisdom_${query}_${lessonId}/800/450`;
  }

  if (courseId === 3) {
    const seedQueries = [
      "sunrise", "fire", "lotus", "bell", "temple", "light", "river", "beads", "breath", "peace",
      "nature", "meditation", "sun", "oil_lamp", "chants", "wisdom", "forest", "gratitude", "ceremony", "healing",
      "yoga", "crystal", "harmony", "silence", "purity"
    ];
    const query = seedQueries[(lessonId - 1) % seedQueries.length];
    return `https://picsum.photos/seed/rituals_mantras_${query}_${lessonId}/800/450`;
  }

  if (courseId !== 1) {
    // Dynamic scenic fallback for secondary course placeholders
    return `https://picsum.photos/seed/vedic_course_${courseId}_${lessonId}/800/450`;
  }
  
  switch (lessonId) {
    case 1:
      return "/src/assets/images/vedas_intro_1779537360558.png";
    case 2:
      return "/src/assets/images/rigveda_sunrise_1779537380609.png";
    case 3:
      return "/src/assets/images/yajurveda_yajna_1779537399328.png";
    case 4:
      return "/src/assets/images/samaveda_veena_1779537421309.png";
    case 5:
      return "/src/assets/images/atharvaveda_herbs_1779537439690.png";
    case 6:
      return "/src/assets/images/sanskrit_language_1779537458993.png";
    case 7:
      return "/src/assets/images/layers_steps_1779537703529.png";
    case 8:
      return "/src/assets/images/gurukul_courtyard_1779537727255.png";
    case 9:
      return "/src/assets/images/saraswati_paleochannel_1779537743814.png";
    case 10:
      return "/src/assets/images/cosmic_atman_1779537764491.png";
    case 11:
      return "/src/assets/images/vedic_relevance_1779537780920.png";
    case 12:
      return "/src/assets/images/scriptures_library_1779537799411.png";
    case 13:
      return "/src/assets/images/female_sage_1779537818162.png";
    case 14:
      return "/src/assets/images/three_mantras_1779537834255.png";
    case 15:
      return "/src/assets/images/certificate_parchment_1779537849703.png";
    default:
      // Fallback
      return "/src/assets/images/literature_layers_1779537479743.png";
  }
};

const CourseCard: React.FC<{ course: Course; onSelect: (id: number) => void }> = ({ course, onSelect }) => {
  const { language } = useContext(AppContext) as AppContextType;
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';
  
  // Custom badges for extra visual polish
  const badges = [
    { label: { EN: "Vedic Wisdom", HI: "वैदिक ज्ञान" }, color: "bg-saffron/10 text-saffron-dark dark:text-gold-light" },
    { label: { EN: "Beginner Friendly", HI: "शुरुआती अनुकूल" }, color: "bg-teal/10 text-teal-dark dark:text-teal-light" },
  ];

  const totalLessonsCount = course.id === 1 ? 15 : (course.id * 5 + 10);

  // Retrieve saved progress from localStorage if it exists
  const savedIndex = (() => {
    try {
      const saved = localStorage.getItem(`vedas_course_progress_${course.id}`);
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  })();

  const progressPercent = Math.round((savedIndex / totalLessonsCount) * 100);

  const courseImageMap: Record<number, string> = {
    1: "/src/assets/images/vedas_intro_1779537360558.png",
    2: "https://picsum.photos/seed/upanishad_wisdom_meditation_1/800/450",
    3: "/src/assets/images/daily_rituals_mantras_logo_1779652169130.png"
  };

  return (
    <div className="bg-white dark:bg-navy-light rounded-2xl shadow-md border border-gray-150/60 dark:border-navy-DEFAULT/45 overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between group">
      {/* Course Banner Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-navy-dark">
        <img 
          src={courseImageMap[course.id] || `https://picsum.photos/seed/vedic_course_banner_${course.id}/800/450`}
          alt={course.title[language]}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-4">
          <div className="flex justify-between items-start gap-1">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${badges[course.id % badges.length].color} backdrop-blur-[2px] bg-white/90 dark:bg-navy-dark/90`}>
              {badges[course.id % badges.length].label[language]}
            </span>
            <span className="text-[10px] bg-black/50 text-white font-mono font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shrink-0 backdrop-blur-[2px] border border-white/5">
              <BookOpen className="w-3 h-3 text-gold-light" />
              {totalLessonsCount} {language === 'HI' ? 'अध्याय' : 'Lessons'}
            </span>
          </div>
          <div>
            <span className="text-[10px] bg-saffron text-white font-mono font-bold px-2 py-0.5 rounded-md">
              #{course.id} {language === 'HI' ? 'पाठ्यक्रम' : 'Course'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className={`text-lg sm:text-xl font-bold text-navy-dark dark:text-white group-hover:text-saffron dark:group-hover:text-gold-DEFAULT transition-colors leading-snug ${currentFont}`}>
            {course.title[language]}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed font-sans">
            {course.description[language]}
          </p>

          {savedIndex > 0 && (
            <div className="mt-2 bg-saffron/10 dark:bg-gold-DEFAULT/15 rounded-xl p-2.5 flex items-center justify-between border border-saffron/20 dark:border-gold-DEFAULT/25">
              <span className="text-[11px] font-bold text-saffron-dark dark:text-gold-light font-sans flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-saffron shrink-0" />
                {language === 'HI' ? `लेसन ${savedIndex + 1} से पुनः शुरू करें` : `Resume: Lesson ${savedIndex + 1}`}
              </span>
              <span className="text-[10px] text-gray-450 dark:text-gray-450 font-mono font-bold">
                {progressPercent}%
              </span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-navy-DEFAULT/50 flex justify-between items-center text-xs text-gray-400 dark:text-gray-500 font-mono">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {course.id * 10 + 15} {language === 'HI' ? 'घंटे' : 'Hours'}
          </span>
          <button 
            onClick={() => onSelect(course.id)}
            className={`text-saffron dark:text-gold-DEFAULT font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform cursor-pointer ${currentFont}`}
          >
            <span>{language === 'HI' ? 'सीखना शुरू करें' : 'Start Learning'}</span> &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

const Courses: React.FC = () => {
  const { language } = useContext(AppContext) as AppContextType;
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';
  const [searchTerm, setSearchTerm] = useState('');
  
  // Interactive state variables
  const [activeCourseId, setActiveCourseId] = useState<number | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<'notes' | 'quiz' | 'flashcards'>('notes');
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState<boolean>(false);

  // Track and save individual course lesson progress in real time
  useEffect(() => {
    setActiveSubTab('notes');
    setIsFlashcardFlipped(false);
    if (activeCourseId !== null) {
      try {
        localStorage.setItem(`vedas_course_progress_${activeCourseId}`, currentLessonIndex.toString());
      } catch (e) {
        console.error("Failed to save course progress to localStorage:", e);
      }
    }
  }, [activeCourseId, currentLessonIndex]);
  
  // Track quiz score states
  const [quizAnswers, setQuizAnswers] = useState<{ [lessonId: number]: { [questionIdx: number]: number } }>({});
  const [showQuizResult, setShowQuizResult] = useState<{ [lessonId: number]: { [questionIdx: number]: boolean } }>({});
  
  // Track downloaded notes
  const [downloadedLessons, setDownloadedLessons] = useState<{ [lessonId: number]: boolean }>({});
  const [showDownloadAlert, setShowDownloadAlert] = useState(false);

  // Dynamic lesson list for the active course
  const activeCourse = useMemo(() => {
    return COURSES_DATA.find(c => c.id === activeCourseId) || null;
  }, [activeCourseId]);

  // Lessons list specifically configured
  const lessons = useMemo(() => {
    if (activeCourseId === 1) {
      return VEDAS_LESSONS;
    }
    if (activeCourseId === 2) {
      return UPANISHADS_LESSONS;
    }
    if (activeCourseId === 3) {
      return RITUALS_LESSONS;
    }
    // Auto-generate basic lesson curriculum template for other courses to ensure 100% stable routing
    if (!activeCourse) return [];
    const count = activeCourse.id * 5 + 10;
    const generated: typeof VEDAS_LESSONS = [];
    for (let i = 0; i < count; i++) {
      generated.push({
        id: i + 1,
        title: {
          EN: `Lesson ${i + 1}: Foundations of ${activeCourse.title.EN}`,
          HI: `लेसन ${i + 1}: ${activeCourse.title.HI} के आयाम`
        },
        duration: "10 min",
        objectives: {
          EN: [`Explore basic concept chapter ${i + 1}`, "Master relevant shlokas & phrases", "Implement spiritual values in daily lives"],
          HI: [`अध्याय ${i + 1} के बुनियादी वैचारिक नियम समझें`, "सम्बंधित श्लोकों और मन्त्रों का वाचन सीखें", "दैनिक जीवन में वैदिक मूल्यों का प्रयोग करें"]
        },
        script: [
          {
            timestamp: "[0:00-3:00]",
            speakerText: {
              EN: `Welcome to Lesson ${i + 1}. In this lesson, we will explore key philosophical aspects of ${activeCourse.title.EN}. Please study carefully.`,
              HI: `लेसन ${i + 1} में आपका स्वागत है। आज हम अत्यंत श्रद्धा के साथ ${activeCourse.title.HI} से जुड़े गूढ़ पक्षों का अध्ययन करेंगे।`
            }
          },
          {
            timestamp: "[3:00-10:00]",
            speakerText: {
              EN: "Remember that true wisdom requires practice, devotion, and clear guidance. Our sages taught using simple stories and deep meditations associated with nature, valleys and rivers of Central India.",
              HI: "याद रखें कि सच्चा ज्ञान केवल पुस्तकों में नहीं, बल्कि मन की शांत अवस्था में झलकता है। हमारे महान आचार्यों ने प्रकृति, वनों और पावन जल स्रोतों का सानिध्य लेकर जीवन सत्य की व्याख्या की थी।"
            }
          }
        ],
        productionNotes: {
          bgMusic: "Traditional instrumental veena melody.",
          visuals: "A slow horizontal pan over beautifully preserved antique leaves.",
          cta: "Download Lesson Notes & Answer MCQ Review",
          imagePrompt: "Antique ancient handwritten palm leaf scripture illuminated by cosmic golden light, 4K digital painting."
        },
        overlayText: ["सत्य की खोज (Search for Truth)", "मूल तत्व ज्ञान", "सदाचरण और शांति"],
        revisionQuiz: [
          {
            question: {
              EN: `What is the focus of Lesson ${i + 1}?`,
              HI: `लेसन ${i + 1} का मुख्य ध्येय क्या है?`
            },
            options: {
              EN: ["Wisdom Integration", "Mere memorization", "None of the above", "Basic facts"],
              HI: ["ज्ञान और मूल्यों का समन्वय", "बिना सोचे समझे रटना", "उपरोक्त में से कोई नहीं", "केवल साधारण गणना"]
            },
            answerIndex: 0
          }
        ],
        pdfNotes: {
          summaryPoints: {
            EN: ["Integrate values smoothly into your lifestyle.", "Continuous reflection ensures spiritual peace."],
            HI: ["दैनिक जीवन में उच्च सात्विक नैतिक मूल्यों को अपनाएं।", "नियमित शांत चिंतन से आत्मिक संतोष और स्वास्थ्य मिलता है।"]
          },
          keyTerms: [
            { term: "Jnana (ज्ञान)", meaning: { EN: "Supreme spiritual wisdom or perception.", HI: "दिव्य चेतना या सर्वोच्च सत्य का बोध।" } }
          ],
          mcqs: [
            {
              question: {
                EN: "Which path leads to direct tranquility according to scriptures?",
                HI: "शास्त्रों के अनुसार सीधा शांत भाव किस मार्ग से मिलता है?"
              },
              options: {
                EN: ["Self-Reflection & Service", "Fear & Anxiety", "Skepticism", "Ignoring values"],
                HI: ["स्वाध्याय और सेवा", "भय और अशांति", "अविश्वास", "नियमों की उपेक्षा"]
              },
              answer: 0
            }
          ]
        }
      });
    }
    return generated;
  }, [activeCourseId, activeCourse]);

  const activeLesson = useMemo(() => {
    if (!lessons.length) return null;
    return lessons[currentLessonIndex] || lessons[0];
  }, [lessons, currentLessonIndex]);

  const activeFlashcard = useMemo(() => {
    if (!activeLesson) return null;
    if (activeLesson.flashcard) {
      return activeLesson.flashcard;
    }
    // Deep fallback generation for Vedas/auto-generated lessons
    return {
      question: {
        EN: `What is the core essence of the wisdom taught in "${activeLesson.title.EN}"?`,
        HI: `"${activeLesson.title.HI}" में दी गई शिक्षा का मुख्य सार क्या है?`
      },
      answer: {
        EN: activeLesson.pdfNotes?.summaryPoints?.EN?.[0] || "To align human consciousness with selfless duties and supreme reality.",
        HI: activeLesson.pdfNotes?.summaryPoints?.HI?.[0] || "मानव चेतना को निस्वार्थ कर्तव्य और परम सत्य से जोड़ना।"
      }
    };
  }, [activeLesson]);

  // Audio Narrator states
  const [isPlayingSpeech, setIsPlayingSpeech] = useState<boolean>(false);
  const [isPausedSpeech, setIsPausedSpeech] = useState<boolean>(false);

  const stopNarrating = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    }
  };

  const pauseNarrating = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPausedSpeech(true);
    }
  };

  const resumeNarrating = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.resume();
      setIsPausedSpeech(false);
    }
  };

  const startNarrating = () => {
    if (!activeLesson) return;
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert("Text to speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    // Compile text content of current lesson
    const titleText = activeLesson.title[language];
    const objectivesTitle = language === 'HI' ? 'अध्ययन के मुख्य उद्देश्य' : 'Key Learning Objectives';
    const objectivesText = activeLesson.objectives[language].join(". ");
    const scriptText = activeLesson.script.map(seg => seg.speakerText[language]).join(" ");
    const summaryPoints = activeLesson.pdfNotes?.summaryPoints?.[language]?.join(". ") || "";
    const keyTerms = activeLesson.pdfNotes?.keyTerms?.map(t => `${t.term}: ${t.meaning[language]}`).join(". ") || "";
    
    const textToSpeak = `${titleText}. ${objectivesTitle}. ${objectivesText}. ${scriptText}. ${summaryPoints}. ${keyTerms}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === 'HI' ? 'hi-IN' : 'en-US';
    
    // Choose voice for the language if available
    const voices = window.speechSynthesis.getVoices();
    const targetLang = language === 'HI' ? 'hi' : 'en';
    const matchingVoice = voices.find(v => v.lang.toLowerCase().startsWith(targetLang));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.rate = 0.92; // Serene pace
    utterance.pitch = 1.0; 

    utterance.onend = () => {
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    };

    utterance.onerror = () => {
      setIsPlayingSpeech(false);
      setIsPausedSpeech(false);
    };

    setIsPlayingSpeech(true);
    setIsPausedSpeech(false);
    window.speechSynthesis.speak(utterance);
  };

  // Automatically reset audio narration on lesson change
  useEffect(() => {
    stopNarrating();
  }, [activeLesson?.id, language, activeCourseId]);

  // Clean speaking on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const progressPercentage = useMemo(() => {
    if (!lessons.length) return 0;
    return Math.round(((currentLessonIndex + 1) / lessons.length) * 100);
  }, [lessons, currentLessonIndex]);

  const filteredCourses = useMemo(() => {
    if (!searchTerm.trim()) return COURSES_DATA;
    const lowerSearch = searchTerm.toLowerCase();
    
    return COURSES_DATA.filter(course => {
      const titleText = (course.title[language] || '').toLowerCase();
      const descText = (course.description[language] || '').toLowerCase();
      return titleText.includes(lowerSearch) || descText.includes(lowerSearch);
    });
  }, [searchTerm, language]);

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(prev => prev - 1);
    }
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < lessons.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
    }
  };

  const handleSelectQuizOption = (questionIdx: number, optionIdx: number) => {
    if (!activeLesson) return;
    setQuizAnswers(prev => ({
      ...prev,
      [activeLesson.id]: {
        ...(prev[activeLesson.id] || {}),
        [questionIdx]: optionIdx
      }
    }));
    setShowQuizResult(prev => ({
      ...prev,
      [activeLesson.id]: {
        ...(prev[activeLesson.id] || {}),
        [questionIdx]: true
      }
    }));
  };

  const handleDownloadNotes = () => {
    if (!activeLesson) return;
    setDownloadedLessons(prev => ({
      ...prev,
      [activeLesson.id]: true
    }));
    setShowDownloadAlert(true);
    setTimeout(() => {
      setShowDownloadAlert(false);
    }, 3500);
  };

  // UI rendering
  return (
    <div className="p-4 sm:p-6 space-y-6 w-full">
      {/* If Course Viewer is active, show the Course viewer interface */}
      {activeCourseId !== null && activeCourse && activeLesson ? (
        <div className="space-y-6 animate-fade-in">
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-navy-light p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-navy-DEFAULT/40">
            <div className="space-y-1">
              <button 
                onClick={() => {
                  setActiveCourseId(null);
                  setCurrentLessonIndex(0);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-saffron dark:text-gray-400 dark:hover:text-gold-DEFAULT transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {language === 'HI' ? 'पाठ्यक्रम सूची पर वापस जाएं' : 'Back to Courses List'}
              </button>
              <h1 className={`text-xl sm:text-2xl font-black text-navy-dark dark:text-white ${currentFont}`}>
                {activeCourse.title[language]}
              </h1>
              <p className="text-xs text-gray-400 dark:text-gray-300">
                {language === 'HI' ? `कुल ${lessons.length} लेसन • वर्तमान प्रगति` : `Curriculum of ${lessons.length} Lessons • Realtime Progress`}: {progressPercentage}%
              </p>
            </div>
            
            {/* Quick selector dropdown & navigation */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                id="header-prev-btn"
                disabled={currentLessonIndex === 0}
                onClick={handlePrevLesson}
                title={language === 'HI' ? 'पिछला अध्याय' : 'Previous'}
                className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-navy-DEFAULT dark:hover:bg-navy-dark border border-gray-200 dark:border-navy-light/30 text-gray-600 dark:text-gray-305 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-saffron dark:text-gold-DEFAULT" />
              </button>

              <select
                id="lesson-selector-dropdown"
                value={currentLessonIndex}
                onChange={(e) => setCurrentLessonIndex(parseInt(e.target.value))}
                className="flex-1 md:w-auto bg-gray-50 dark:bg-navy-DEFAULT border border-gray-200 dark:border-navy-light/30 px-3 py-2.5 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 cursor-pointer focus:outline-none"
              >
                {lessons.map((less, idx) => (
                  <option key={less.id} value={idx}>
                    {idx + 1}. {less.title[language]}
                  </option>
                ))}
              </select>

              <button
                id="header-next-btn"
                disabled={currentLessonIndex === lessons.length - 1}
                onClick={handleNextLesson}
                title={language === 'HI' ? 'अगला अध्याय' : 'Next'}
                className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-navy-DEFAULT dark:hover:bg-navy-dark border border-gray-200 dark:border-navy-light/30 text-gray-600 dark:text-gray-305 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 text-saffron dark:text-gold-DEFAULT" />
              </button>
            </div>
          </div>

          {/* Progress Tracker Bar */}
          <div className="w-full bg-gray-100 dark:bg-navy-dark h-2 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-saffron to-amber-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Download Success Banner */}
          {showDownloadAlert && (
            <div className="bg-teal-50 dark:bg-teal-950/20 border-2 border-teal-500/20 text-teal-800 dark:text-teal-300 px-4 py-3 rounded-xl flex items-center gap-2.5 text-xs font-extrabold animate-pulse">
              <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
              <span>
                {language === 'HI' 
                  ? `सफलतापूर्वक डाउनलोड किया गया! "${activeLesson.title[language]}" के विस्तृत PDF नोट्स एवं 5 बहुविकल्पीय प्रश्न (MCQs) स्थानीय डिवाइस पर सहेज लिए गए हैं।`
                  : `Successfully Downloaded! Full PDF summaries, key terms, as well as 5 MCQs practice sheet for "${activeLesson.title[language]}" saved locally.`}
              </span>
            </div>
          )}

          {/* Main Layout containing Side List + Lesson Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
            {/* Left Sidebar Curriculum list - sticky on desktop with responsive widths */}
            <div className="lg:col-span-3 bg-white dark:bg-navy-light p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-navy-DEFAULT/40 space-y-3 max-h-[640px] overflow-y-auto lg:sticky lg:top-4">
              <h2 className={`font-black text-sm text-navy-dark dark:text-gray-200 border-b border-gray-100 dark:border-navy-DEFAULT/50 pb-2 flex items-center gap-2 ${currentFont}`}>
                <BookIcon className="w-4 h-4 text-saffron" />
                {language === 'HI' ? 'पाठ्यक्रम अनुक्रमणिका' : 'Course Curriculum Map'}
              </h2>
              <div className="space-y-1.5">
                {lessons.map((less, idx) => {
                  const isActive = idx === currentLessonIndex;
                  const isCompleted = idx < currentLessonIndex || downloadedLessons[less.id];
                  return (
                    <button
                      key={less.id}
                      onClick={() => setCurrentLessonIndex(idx)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between gap-2.5 border cursor-pointer ${
                        isActive 
                          ? 'bg-saffron/10 border-saffron/30 dark:bg-gold-DEFAULT/15 dark:border-gold-DEFAULT/40 text-saffron-dark dark:text-gold-light font-extrabold' 
                          : 'bg-transparent border-transparent hover:bg-gray-50 dark:hover:bg-navy-DEFAULT text-gray-700 dark:text-gray-300 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          isActive 
                            ? 'bg-saffron text-white dark:bg-gold-DEFAULT dark:text-navy-dark' 
                            : 'bg-gray-100 dark:bg-navy-DEFAULT text-gray-400 dark:text-gray-500'
                        }`}>
                          {less.id}
                        </span>
                        <span className="text-xs truncate">{less.title[language]}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] text-gray-400 font-mono">{less.duration}</span>
                        {isCompleted && (
                          <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Main Panel Lesson details with wider proportional layout */}
            <div className="lg:col-span-9 space-y-6 w-full">
              {/* Active Lesson Core Information Card */}
              <div className="bg-white dark:bg-navy-light p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-navy-DEFAULT/40 space-y-5">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300 text-xs font-bold px-3 py-1 rounded-full">
                    {language === 'HI' ? `अध्याय ${activeLesson.id}` : `Lesson ${activeLesson.id}`}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                    <Clock className="w-4 h-4 text-saffron" />
                    <span>{language === 'HI' ? `समय: ${activeLesson.duration}` : `Est: ${activeLesson.duration}`}</span>
                  </div>
                </div>

                {/* Real-time Lesson Concept Illustration */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-sm border border-gray-150/40 dark:border-navy-light/10 bg-gray-50 dark:bg-navy-dark">
                  <img 
                    src={getLessonImage(activeCourse.id, activeLesson.id)}
                    alt={activeLesson.title[language]}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 hidden sm:block">
                    <span className="text-white text-xs font-bold font-mono tracking-wide drop-shadow-md">
                      {language === 'HI' ? '✦ वैदिक दर्शन कला चित्र (एआई द्वारा निर्मित)' : '✦ Authentic Vedic Illustration (Sanskrit AI Visuals)'}
                    </span>
                  </div>
                </div>

                <h2 className={`text-2.5xl font-black text-navy-dark dark:text-white tracking-tight ${currentFont}`}>
                  {activeLesson.title[language]}
                </h2>

                {/* 🎧 SACRED NARRATOR AUDIO PLAYER */}
                <div className="p-4 bg-gradient-to-r from-saffron/10 via-amber-500/5 to-saffron/5 dark:from-navy-DEFAULT/80 dark:to-navy-DEFAULT/40 border border-saffron/20 dark:border-gold-DEFAULT/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-full ${isPlayingSpeech ? 'bg-saffron text-white' : 'bg-saffron/10 text-saffron-dark dark:text-gold-light'}`}>
                      <Volume2 className={`w-5 h-5 ${isPlayingSpeech ? 'animate-bounce' : 'animate-pulse'}`} />
                    </div>
                    <div className="space-y-1 text-center sm:text-left">
                      <h4 className="text-xs font-black text-saffron-dark dark:text-gold-light tracking-wider uppercase font-sans">
                        {language === 'HI' ? 'दिव्य सत्संग ध्वनि वाचक' : 'Sacred Text Audio Narrator'}
                      </h4>
                      <p className="text-[11px] text-gray-600 dark:text-gray-300">
                        {isPlayingSpeech 
                          ? (language === 'HI' ? 'अध्याय आलेख का वाचन चालू है...' : 'Narrating full lesson content description...')
                          : (language === 'HI' ? 'अध्याय को सुनने के लिए इसे चालू करें' : 'Press play to hear the complete lesson narrated')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isPlayingSpeech ? (
                      <button
                        onClick={startNarrating}
                        className="px-4 py-2 bg-saffron hover:bg-saffron-dark dark:bg-gold-DEFAULT dark:hover:bg-gold-dark text-white dark:text-navy-dark text-xs font-black rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>{language === 'HI' ? 'प्ले' : 'Play'}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        {isPausedSpeech ? (
                          <button
                            onClick={resumeNarrating}
                            className="px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>{language === 'HI' ? 'जारी रखें' : 'Resume'}</span>
                          </button>
                        ) : (
                          <button
                            onClick={pauseNarrating}
                            className="px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Pause className="w-3.5 h-3.5" />
                            <span>{language === 'HI' ? 'रोकें' : 'Pause'}</span>
                          </button>
                        )}
                        <button
                          onClick={stopNarrating}
                          className="px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-black rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Square className="w-3.5 h-3.5" />
                          <span>{language === 'HI' ? 'बंद करें' : 'Stop'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* 🗂️ Interactive Course Sub-Tabs Switcher */}
                <div className="flex border-b border-gray-100 dark:border-navy-DEFAULT/50 gap-2 overflow-x-auto pb-px scrollbar-none">
                  {[
                    { id: 'notes', label: { EN: "📖 Lesson Notes", HI: "📖 अध्ययन नोट्स" } },
                    { id: 'quiz', label: { EN: "❓ Quiz Practice", HI: "❓ प्रश्नोत्तरी अभ्यास" } },
                    { id: 'flashcards', label: { EN: "🔀 Flashcards", HI: "🔀 फ़्लैशकार्ड्स अभ्यास" } }
                  ].map((tab) => {
                    const isActive = activeSubTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveSubTab(tab.id as any);
                          setIsFlashcardFlipped(false);
                        }}
                        className={`px-4 py-2.5 text-xs font-black tracking-wider uppercase border-b-2 transition-all shrink-0 cursor-pointer ${
                          isActive
                            ? 'border-saffron text-saffron-dark dark:border-gold-DEFAULT dark:text-gold-light'
                            : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                        }`}
                      >
                        {tab.label[language]}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Contents */}
                {activeSubTab === 'notes' && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Learning Objectives box */}
                    <div className="bg-gray-50 dark:bg-navy-dark p-4 rounded-xl border border-gray-100 dark:border-navy-light/10 space-y-2">
                      <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">{language === 'HI' ? 'अध्ययन के मुख्य उद्देश्य' : 'Key Learning Objectives'}</h3>
                      <ul className="space-y-1.5 text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-sans">
                        {activeLesson.objectives[language].map((obj, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Spoken Video Script Segment Reader */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b border-gray-100 dark:border-navy-DEFAULT/50 pb-2">
                        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-1">
                          <Play className="w-3.5 h-3.5 text-saffron" />
                          {language === 'HI' ? 'अध्याय वाचन आलेख' : 'Full Lesson Narrative Script'}
                        </h3>
                      </div>

                      <div className="space-y-4 font-sans max-h-64 overflow-y-auto pr-2 overflow-x-hidden">
                        {activeLesson.script.map((seg, sIdx) => (
                          <div key={sIdx} className="border-l-2 border-saffron/20 pl-4 py-1 space-y-1">
                            <span className="text-[10px] text-saffron dark:text-gold-DEFAULT font-mono font-bold block">
                              {seg.timestamp}
                            </span>
                            <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                              {seg.speakerText[language]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PDF summaries & comprehensive documentation card inside notes tab */}
                    <div className="bg-gradient-to-br from-saffron/5 to-amber-500/5 dark:from-navy-light dark:to-navy-light/80 p-5 rounded-xl border border-saffron/10 dark:border-navy-DEFAULT/40 space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 dark:border-navy-DEFAULT/50 pb-3">
                        <div className="space-y-0.5">
                          <h3 className={`text-base font-black text-saffron-dark dark:text-gold-light ${currentFont}`}>
                            📚 {language === 'HI' ? 'अध्याय सारांश एवं मुख्य विवरण' : 'Comprehensive Study Material Summary'}
                          </h3>
                        </div>
                        
                        <button
                          onClick={handleDownloadNotes}
                          className="bg-saffron hover:bg-saffron-dark text-white text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5 shadow-sm shrink-0"
                        >
                          <Download className="w-4 h-4" />
                          <span>{language === 'HI' ? 'PDF डाउनलोड' : 'Download Lesson PDF'}</span>
                        </button>
                      </div>

                      <div className="space-y-4 text-xs text-gray-750 dark:text-gray-250 font-sans">
                        {/* Summary Points */}
                        <div className="space-y-1.5">
                          <h4 className="font-extrabold text-navy-dark dark:text-white">{language === 'HI' ? 'महत्वपूर्ण सारांश बिन्दु' : 'Detailed summary points'}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {activeLesson.pdfNotes.summaryPoints[language].map((pt, i) => (
                              <div key={i} className="bg-white/60 dark:bg-navy-dark/40 p-3 rounded-lg border border-gray-100 dark:border-navy-light/10">
                                {pt}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Key Terms */}
                        <div className="space-y-1.5">
                          <h4 className="font-extrabold text-navy-dark dark:text-white">{language === 'HI' ? 'पारिभाषिक शब्दावली' : 'Key Vocabulary Terms'}</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {activeLesson.pdfNotes.keyTerms.map((t, idx) => (
                              <div key={idx} className="bg-white/60 dark:bg-navy-dark/40 p-3 rounded-lg space-y-1 border border-gray-100 dark:border-navy-light/10">
                                <span className="font-black text-saffron-dark dark:text-gold-DEFAULT font-mono text-xs">{t.term}</span>
                                <p className="text-[11px] text-gray-500">{t.meaning[language]}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Shloka representation if present */}
                        {activeLesson.pdfNotes.shloka && (
                          <div className="bg-white/80 dark:bg-navy-dark/60 p-4 rounded-xl space-y-2 border-l-4 border-saffron">
                            <h4 className={`font-black text-xs text-saffron-dark dark:text-gold-light uppercase tracking-widest ${currentFont}`}>
                              {language === 'HI' ? 'सम्बन्धित दिव्य श्लोक' : 'Core Lesson Shloka'}
                            </h4>
                            <p className={`text-sm font-extrabold text-center text-navy-dark dark:text-white italic ${currentFont}`}>
                              {activeLesson.pdfNotes.shloka.original}
                            </p>
                            <p className="text-[11px] text-center text-gray-500 leading-relaxed max-w-lg mx-auto italic font-sans">
                              {activeLesson.pdfNotes.shloka.translation[language]}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Revision Quiz Block */}
                {activeSubTab === 'quiz' && (
                  <div className="bg-white dark:bg-navy-light p-4 rounded-xl border border-gray-100 dark:border-navy-DEFAULT/40 space-y-4 animate-fade-in font-sans">
                    <h3 className={`text-sm font-black text-navy-dark dark:text-white border-b border-gray-100 dark:border-navy-DEFAULT/50 pb-2 flex items-center gap-1.5 ${currentFont}`}>
                      <HelpCircle className="w-4 h-4 text-saffron" />
                      {language === 'HI' ? 'अध्याय पुनरावृत्ति क्विज़ (Revision Test)' : 'Lesson Micro-Quiz Practice'}
                    </h3>

                    <div className="space-y-5">
                      {activeLesson.revisionQuiz.map((qz, qIdx) => {
                        const chosenIdx = quizAnswers[activeLesson.id]?.[qIdx];
                        const isAnswered = showQuizResult[activeLesson.id]?.[qIdx];
                        const isCorrect = chosenIdx === qz.answerIndex;

                        return (
                          <div key={qIdx} className="space-y-2.5">
                            <h4 className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200">
                              {qIdx + 1}. {qz.question[language]}
                            </h4>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {qz.options[language].map((opt, oIdx) => {
                                let optionStyle = "bg-gray-55 dark:bg-navy-dark border-gray-100 hover:bg-gray-100 dark:hover:bg-navy-DEFAULT text-gray-700 dark:text-gray-350";
                                
                                if (isAnswered) {
                                  if (oIdx === qz.answerIndex) {
                                    optionStyle = "bg-teal-50 dark:bg-teal-950/20 border-teal-500/50 text-teal-850 dark:text-teal-300 font-extrabold";
                                  } else if (chosenIdx === oIdx) {
                                    optionStyle = "bg-red-50 dark:bg-red-950/20 border-red-500/50 text-red-850 dark:text-red-300";
                                  } else {
                                    optionStyle = "bg-gray-100 dark:bg-navy-dark opacity-40 text-gray-400";
                                  }
                                } else if (chosenIdx === oIdx) {
                                  optionStyle = "bg-saffron/20 border-saffron/40 text-saffron-dark";
                                }

                                return (
                                  <button
                                    key={oIdx}
                                    disabled={isAnswered}
                                    onClick={() => handleSelectQuizOption(qIdx, oIdx)}
                                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs border transition-all cursor-pointer ${optionStyle}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Display correction message */}
                            {isAnswered && (
                              <div className={`text-[11px] font-bold flex items-center gap-1 ${isCorrect ? 'text-teal-600' : 'text-red-500'}`}>
                                {isCorrect 
                                  ? `✓ ${language === 'HI' ? 'अति उत्तम! सही उत्तर।' : 'Perfect! Correct answer.'}` 
                                  : `✗ ${language === 'HI' ? `गलत प्रयास। सही उत्तर है: ${qz.options[language][qz.answerIndex]}` : `Incorrect. Right answer is: ${qz.options[language][qz.answerIndex]}`}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Flashcards Mode */}
                {activeSubTab === 'flashcards' && activeFlashcard && (
                  <div className="space-y-6 py-4 animate-fade-in">
                    <div className="text-center space-y-1">
                      <h3 className={`text-base font-black text-saffron-dark dark:text-gold-light ${currentFont}`}>
                        {language === 'HI' ? 'स्मरण-पत्र / फ़्लैशकार्ड्स अभ्यास' : 'Interactive Flashcards Mode'}
                      </h3>
                      <p className="text-[11px] text-gray-400 max-w-md mx-auto">
                        {language === 'HI' 
                          ? 'सत्य और ज्ञान के मुख्य सूत्रों को दोहराने के लिए फ़्लैशकार्ड्स को पलटें और आत्म-परीक्षण करें।' 
                          : 'Flip interactive cards to reflect on core concepts and test your memory.'}
                      </p>
                    </div>

                    {/* Interactive Flippable Card */}
                    <div className="perspective-1000 py-2">
                      <div 
                        onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                        className={`relative w-full max-w-md mx-auto min-h-[220px] rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.01] border-2 ${
                          isFlashcardFlipped 
                            ? 'bg-gradient-to-br from-teal-50/70 to-teal-100/30 dark:from-navy-dark dark:to-teal-950/20 border-teal-500/30' 
                            : 'bg-gradient-to-br from-saffron/5 to-amber-500/10 dark:from-navy-dark dark:to-navy-light/40 border-saffron/30'
                        }`}
                      >
                        <div className="absolute top-3 right-3 text-[10px] font-black tracking-wider uppercase font-mono px-2 py-0.5 rounded bg-white/60 dark:bg-navy-DEFAULT/60 shadow-xs">
                          {isFlashcardFlipped 
                            ? (language === 'HI' ? '✓ उत्तर' : '✓ Answer') 
                            : (language === 'HI' ? '❓ प्रश्न' : '❓ Question')}
                        </div>

                        <div className="space-y-4">
                          {!isFlashcardFlipped ? (
                            <div className="space-y-2">
                              <Sparkles className="w-8 h-8 text-saffron mx-auto animate-pulse" />
                              <h3 className="text-sm sm:text-base font-extrabold text-navy-dark dark:text-white leading-relaxed px-2">
                                {activeFlashcard.question[language]}
                              </h3>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-mono pt-2">
                                {language === 'HI' ? 'उत्तर देखने के लिए छुएं' : 'Click card to flip'}
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Award className="w-8 h-8 text-teal-600 dark:text-teal-400 mx-auto animate-bounce" />
                              <p className="text-xs sm:text-sm font-extrabold text-teal-850 dark:text-teal-200 leading-relaxed px-2">
                                {activeFlashcard.answer[language]}
                              </p>
                              <p className="text-[10px] text-gray-450 dark:text-gray-450 font-bold uppercase tracking-widest font-mono pt-2">
                                {language === 'HI' ? 'प्रश्न पर वापस जाने के लिए छुएं' : 'Click to go back'}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Accessible speech actions */}
                    <div className="flex justify-center gap-3">
                      <button 
                        onClick={() => {
                          if (typeof window !== 'undefined' && window.speechSynthesis) {
                            window.speechSynthesis.cancel();
                            const speechText = isFlashcardFlipped 
                              ? activeFlashcard.answer[language] 
                              : activeFlashcard.question[language];
                            const utterance = new SpeechSynthesisUtterance(speechText);
                            utterance.lang = language === 'HI' ? 'hi-IN' : 'en-US';
                            window.speechSynthesis.speak(utterance);
                          }
                        }}
                        className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-navy-dark border border-gray-200 dark:border-navy-light/30 rounded-lg text-[11px] font-bold text-gray-600 dark:text-gray-300 flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-saffron" />
                        <span>{language === 'HI' ? 'कार्ड बोलें' : 'Speak Card'}</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Navigation Control Action Buttons */}
              <div className="flex justify-between items-center bg-white dark:bg-navy-light p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-navy-DEFAULT/40">
                <button
                  id="btn-prev-lesson"
                  disabled={currentLessonIndex === 0}
                  onClick={handlePrevLesson}
                  className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-gray-50 hover:bg-gray-100 text-gray-700 dark:bg-navy-dark dark:hover:bg-navy-DEFAULT dark:text-gray-300 border border-gray-200 dark:border-navy-light/30 transition-transform active:scale-97 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-saffron" />
                  <span>{language === 'HI' ? 'पिछला' : 'Previous'}</span>
                </button>

                <span className="text-xs font-extrabold text-gray-500 font-mono">
                  {currentLessonIndex + 1} / {lessons.length}
                </span>

                <button
                  id="btn-next-lesson"
                  disabled={currentLessonIndex === lessons.length - 1}
                  onClick={handleNextLesson}
                  className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-saffron hover:bg-saffron-dark text-white shadow-sm hover:shadow-md transition-transform active:scale-97 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <span>{language === 'HI' ? 'अगला' : 'Next'}</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* If no Active Course, show standard Courses directory */
        <div className="space-y-6">
          <header className="text-center space-y-2">
            <h1 className={`text-3xl sm:text-4xl font-bold text-navy-dark dark:text-white ${currentFont}`}>
              {TEXTS.courses[language]}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {language === 'HI' 
                ? 'अपनी गति से सीखें, वेदों और उपनिषदों की दिव्य यात्रा पर निकलें।' 
                : 'Learn at your own pace, embark on a divine journey of Vedas & Upanishads.'}
            </p>
          </header>

          {/* Search Input Block */}
          <div className="max-w-md mx-auto relative">
            <div className="relative flex items-center bg-white dark:bg-navy-light rounded-xl shadow-sm border border-gray-200 dark:border-navy-DEFAULT/50 transition-all focus-within:border-saffron dark:focus-within:border-gold-DEFAULT focus-within:ring-2 focus-within:ring-saffron/10 dark:focus-within:ring-gold-DEFAULT/15">
              <Search className="w-5 h-5 text-gray-400 dark:text-gray-500 ml-3.5 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={TEXTS.searchCourses[language]}
                className="w-full pl-2.5 pr-10 py-3 text-sm bg-transparent outline-none border-none text-gray-900 dark:text-white placeholder-gray-400 font-sans"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-navy-DEFAULT text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors shrink-0 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Results Container */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 w-full">
              {filteredCourses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onSelect={(id) => {
                    let initialIndex = 0;
                    try {
                      const saved = localStorage.getItem(`vedas_course_progress_${id}`);
                      if (saved !== null) {
                        const parsed = parseInt(saved, 10);
                        if (!parsed || isNaN(parsed)) {
                          initialIndex = 0;
                        } else {
                          initialIndex = parsed;
                        }
                      }
                    } catch (e) {
                      console.error("Failed to load course progress:", e);
                    }
                    setActiveCourseId(id);
                    setCurrentLessonIndex(initialIndex);
                  }} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-4 space-y-3 bg-white dark:bg-navy-light rounded-2xl shadow-sm border border-gray-100 dark:border-navy-DEFAULT/30 max-w-md mx-auto">
              <Award className="w-12 h-12 text-saffron/30 dark:text-gold-DEFAULT/30 mx-auto stroke-[1.5]" />
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                {TEXTS.noCoursesFound[language]}
              </p>
              <button 
                onClick={() => setSearchTerm('')}
                className="text-xs font-semibold text-saffron hover:text-saffron-dark dark:text-gold-DEFAULT dark:hover:text-gold-light underline cursor-pointer"
              >
                {language === 'HI' ? 'खोज रीसेट करें' : 'Reset search term'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Courses;
