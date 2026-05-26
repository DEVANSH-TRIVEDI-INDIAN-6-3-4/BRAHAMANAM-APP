import { Language } from '../types';
import { VedasLesson } from './vedasCourseData';

export const RITUALS_LESSONS: VedasLesson[] = [
  // --- PART 1 ---
  {
    id: 1,
    title: { [Language.EN]: "Lesson 1: Importance of Mantras", [Language.HI]: "पाठ 1: मंत्रों का महत्व" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Understand the meaning of Mantra (Mind + Liberation)", "Learn the role of mantras in daily spiritual life", "Examine mental and emotional peace through cosmic sound waves"],
      [Language.HI]: ["मंत्र का शाब्दिक अर्थ (मन + त्राण) समझें", "दैनिक आध्यात्मिक जीवन में मंत्रों की भूमिका जानें", "ध्वनि तरंगों का मन और भावनाओं पर प्रभाव समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Namaste! Welcome to physical and spiritual transformation through Daily Rituals & Mantras. Today in Lesson 1, we starting with the foundational essence: why do we chant?",
          [Language.HI]: "नमस्ते! जीवन में ऊर्जा, शांति और शुद्धि लाने वाले इस दैनिक अनुष्ठान और मंत्र कोर्स में आपका स्वागत है। आज पहले पाठ में हम समझेंगे: मंत्र क्या हैं और इनका महत्व क्या है?"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The word Mantra originates from two Sanskrit words: 'Manas' (mind) and 'Tra' (to liberate or protect). Thus, a mantra is a divine cosmic frequency that protects and elevates the mind.",
          [Language.HI]: "मंत्र दो शब्दों से मिलकर बना है: 'मन' अर्थात मस्तिष्क और 'त्र' अर्थात रक्षा करना या मुक्त करना। जो मन को नकारात्मक विचारों और भ्रम से मुक्त करे, वही मंत्र है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Gentle morning flute, soft ambient pad",
      visuals: "A serene temple courtyard near a quiet river during sunrise. Golden sunbeams falling through branches",
      cta: "Read Lesson 1 notes and practice the daily chant",
      imagePrompt: "Peaceful ancient temple courtyard at dawn, morning golden mist, orange saffron flowers, soft light, spiritual sanctuary."
    },
    overlayText: ["मन + त्राण = मंत्र", "Liberation of Mind", "Cosmic Resonance"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the syllable 'Tra' in Mantra mean?", [Language.HI]: "मंत्र शब्द में 'त्र' धातु का क्या अर्थ है?" },
        options: {
          [Language.EN]: ["To sing loudly", "To protect or liberate", "To sleep peacefully", "To destroy"],
          [Language.HI]: ["तेज गाना", "रक्षा करना या मुक्त करना", "शांत सोना", "नष्ट करना"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Mantra is a combination of celestial waves and divine sounds designed to protect the mind.", "Its core benefits are psychological stability, focused attention, and spiritual growth.", "The sacred vibrations physically interact with our autonomic nervous system."],
        [Language.HI]: ["मंत्र शब्द ब्रह्म की विशेष तरंग है जो मन को शांत और सुरक्षित रखती है।", "इसके दैनिक अभ्यास से एकाग्रता बढ़ती है और नकारात्मक विचार समाप्त होते हैं।", "इनकी पावन ध्वनियाँ हमारे शरीर के तंत्रिका तंत्र में सकारात्मक ऊर्जा संचालित करती हैं।"]
      },
      keyTerms: [
        { term: "Manas (मन)", meaning: { [Language.EN]: "The field of mental awareness and thoughts.", [Language.HI]: "मस्तिष्क की विचार करने की आंतरिक शक्ति।" } },
        { term: "Trayate (त्रायते)", meaning: { [Language.EN]: "To save, shield, or transport into liberation.", [Language.HI]: "रक्षा करना, उभारना या मोक्ष दिलाना।" } }
      ],
      shloka: {
        original: "मननात् त्रायते इति मंत्रः।",
        translation: {
          [Language.EN]: "That which, when continually reflected upon, protects and frees the soul is a Mantra.",
          [Language.HI]: "जिसका बार-बार मनन करने पर जीव के संकटों से रक्षोपाय हो और जो अज्ञान से मुक्त करे, वही मंत्र है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "According to Vedic tradition, how do mantras affect our lifestyle?", [Language.HI]: "वैदिक संस्कृति के अनुसार मंत्र हमारे जीवन को कैसे प्रभावित करते हैं?" },
          options: {
            [Language.EN]: ["Increase positive energy and mind concentration", "Decrease physical efforts", "Creates illusions", "No practical change"],
            [Language.HI]: ["सकारात्मक ऊर्जा और मानसिक एकाग्रता बढ़ाते हैं", "शारीरिक प्रयास कम करते हैं", "भ्रम पैदा करते हैं", "कोई व्यावहारिक परिवर्तन नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is a Mantra?", [Language.HI]: "मंत्र क्या है?" },
      answer: { [Language.EN]: "A sacred vibration that protects and liberates the mind from illusion.", [Language.HI]: "एक पवित्र ध्वनि या विचार जो चित्त को भ्रम और भय से मुक्त कराता है।" }
    }
  },
  {
    id: 2,
    title: { [Language.EN]: "Lesson 2: Purity of Pronunciation", [Language.HI]: "पाठ 2: उच्चारण की शुद्धता" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Understand Shabda Brahma (sound as divine reality)", "Learn the consequences of incorrect pronunciation", "Master the alignment of breathing with syllables"],
      [Language.HI]: ["शब्द ब्रह्म (ध्वनि ही ईश्वर है) की अवधारणा समझें", "अशुद्ध उच्चारण के संभावित नकारात्मक प्रभावों को जानें", "श्वास क्रिया का मन्त्र वाचन के साथ सामंजस्य बिठाना सीखें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 2. In Vedic mantra science, sound is not just modern language information: it is physical energy itself. Let us learn why precise mouth and throat posture is essential.",
          [Language.HI]: "पाठ 2 में आपका स्वागत है। मंत्र विज्ञान में केवल अर्थ समझना पर्याप्त नहीं है; यहाँ ध्वनि तरंगें मुख्य भूमिका निभाती हैं। इसलिए शुद्ध उच्चारण अत्यंत महत्वपूर्ण है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Steady tanpura drone playing",
      visuals: "Sanskrit characters glowing softly, matching vocal resonance patterns, close-up of throat posture",
      cta: "Practice the vowels with the vocal chart provided",
      imagePrompt: "Cosmic resonance flow, traditional Indian copper plate inscribed with ancient Sanskrit letters, glowing gold."
    },
    overlayText: ["शब्द ब्रह्म (Shabda Brahma)", "Precise Phonetics", "Svaras & Matras"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Why is purity of mantra pronunciation essential?", [Language.HI]: "मंत्र सिद्धि में शुद्ध उच्चारण क्यों आवश्यक है?" },
        options: {
          [Language.EN]: ["For aesthetic purposes only", "Because incorrect phonetics changes the wave vibration and meaning", "To impress others", "There is no real reason"],
          [Language.HI]: ["केवल दिखावे के लिए", "क्योंकि गलत उच्चारण से ऊर्जा का कंपन और अर्थ बदल जाता है", "दूसरों को दिखाने के लिए", "कोई वास्तविक वैज्ञानिक कारण नहीं है"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Pronunciation governs the creation of sound waves (vibration pattern).", "Ancient Rishis designed Sanskrit with exact acoustic parameters.", "Even a slightly misplaced accent can divert the intended blessing."],
        [Language.HI]: ["उच्चारण ध्वनि तरंगों के निर्माण को सीधे नियंत्रित करता है।", "ऋषियों ने संस्कृत की वर्णमाला को पूर्णतः वैज्ञानिक ध्वनि मानकों पर स्थापित किया है।", "मात्रा या स्वर बदलने से मंत्र की तासीर और फल बदल सकते हैं।"]
      },
      keyTerms: [
        { term: "Shabda (शब्द)", meaning: { [Language.EN]: "Sound manifesting as an indestructible energy carrier.", [Language.HI]: "नाद की वह अवस्था जिसका कभी विनाश नहीं होता।" } },
        { term: "Varna (वर्ण)", meaning: { [Language.EN]: "Sanskrit letters constituting structural syllables of a chant.", [Language.HI]: "संस्कृत वर्णमाला के पावन मुख-अक्षर।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which ancient texts describe the phonetic laws of chanting?", [Language.HI]: "मंत्रोच्चार के नियमों का विस्तृत वर्णन किस प्राचीन ग्रंथ विधा में है?" },
          options: {
            [Language.EN]: ["Shiksha (Vedic Phonetics)", "Vedic Mathematics", "Modern History books", "None"],
            [Language.HI]: ["शिक्षा (वेदांग स्वर विज्ञान)", "वैदिक गणित", "आधुनिक इतिहास पुस्तक", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why does pronunciation matter in Mantras?", [Language.HI]: "मंत्रों में उच्चारण क्यों मायने रखता है?" },
      answer: { [Language.EN]: "Because Sanskrit is phonetic; the energy lies in the sound resonance, not just the mental definition.", [Language.HI]: "क्योंकि संस्कृत एक ध्वन्यात्मक भाषा है; इसका प्रभाव केवल अर्थ में नहीं वरन शुद्ध ध्वनि तरंगों में छिपा है।" }
    }
  },
  {
    id: 3,
    title: { [Language.EN]: "Lesson 3: Sanskrit Sounds", [Language.HI]: "पाठ 3: संस्कृत ध्वनियाँ" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Identify five primary vocal centers (kantha, talu, murdha, danta, ostha)", "Understand consonants in alignment with chakra energy", "Discover the calming effect of Sanskrit alphabet sound practice"],
      [Language.HI]: ["संस्कृत के पाँच मुखोच्चारण स्थानों (कंठ, तालु, मूर्धा, दन्त, ओष्ठ) को पहचानें", "चक्रों की ऊर्जा के साथ व्यंजनों के संबंध को जानें", "वर्णमाला अभ्यास के दौरान मन की स्थिरता का अनुभव करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Today we learn how Sanskrit alphabets are arranged based on where the tongue touches the mouth, starting from the throat up to the lips. Each sound cleanses a different nerve ending.",
          [Language.HI]: "आज हम सीखेंगे कि कैसे संस्कृत वर्णमाला कंठ से आरंभ होकर होठों तक पाँच उच्चारण श्रेणियों में विभाजित है। हर ध्वनि हमारे शरीर के भीतरी चक्रों को झंकृत करती है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Quiet resonant sounding chimes",
      visuals: "Infographic demonstrating tongue positions for Kanthya, Talavya, Murdhanya, Dantya and Osthya",
      cta: "Vocalize with the instructor for pristine articulation",
      imagePrompt: "Sanskrit calligraphic art, golden ink on deep maroon, sparkling stars background, serene mystical aura."
    },
    overlayText: ["Five Sound Stations", "Vocal Energy Centers", "Vedic Vibration"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which part of the mouth produces 'Kanthya' sounds?", [Language.HI]: "'कंठ्य' ध्वनियों का उच्चारण मुख के किस भाग से होता है?" },
        options: {
          [Language.EN]: ["Teeth", "Lips", "Throat (Kantha)", "Nose"],
          [Language.HI]: ["दाँत", "होठ", "कंठ (गला)", "नाक"]
        },
        answerIndex: 2
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Sanskrit is organized into five natural phonetic sections based on pronunciation locus.", "Chanting Sanskrit activates subtle energy nadis or meridians on the roof of the palate.", "This naturally activates focus and centers the cerebral cortex."],
        [Language.HI]: ["संस्कृत व्याकरण में ध्वनियों के उद्गम के ५ मुख्य शारीरिक केंद्र निर्धारित किए गए हैं।", "जब हम उच्चारण करते हैं, जीभ तालू के नाजुक एक्यूप्रेशर बिंदुओं को सक्रिय करती है।", "इससे एकाग्रता बढ़ती है और दिमाग शांत अवस्था में प्रवेश करता है।"]
      },
      keyTerms: [
        { term: "Kantha (कंठ)", meaning: { [Language.EN]: "Throat locus, home to vocal chords.", [Language.HI]: "कंठ प्रदेश जहाँ से 'अ, क, ख, ग' जैसी मूल तरंगें निकलती हैं।" } },
        { term: "Talu (तालु)", meaning: { [Language.EN]: "The upper palate of the mouth.", [Language.HI]: "मुख के भीतर जीभ के ठीक ऊपर का चिकना हिस्सा।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What are nasal sounds known as in Hindi phonetics?", [Language.HI]: "नाक के सहारे बोले जाने वाले अक्षरों को संस्कृत में क्या कहते हैं?" },
          options: {
            [Language.EN]: ["Anunasika", "Osthya", "Dantya", "Murdhanya"],
            [Language.HI]: ["अनुनासिक", "ओष्ठ्य", "दंत्य", "मूर्धन्य"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How are Sanskrit letters organized?", [Language.HI]: "संस्कृत के अक्षरों का संगठन कैसा है?" },
      answer: { [Language.EN]: "Based on five natural points of vocal contact: Throat, Palate, Roof of Palate, Teeth, and Lips.", [Language.HI]: "मुख के पाँच प्राकृतिक स्पर्श स्थानों के आधार पर: कंठ, तालु, मूर्धा, दन्त और ओष्ठ।" }
    }
  },
  {
    id: 4,
    title: { [Language.EN]: "Lesson 4: Japa and Meditation", [Language.HI]: "पाठ 4: जप और ध्यान का संबंध" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Define Japa (continuous chanting with spiritual awareness)", "Understand the three levels of chanting: Vaikhari, Madhyama, Pashyanti", "Achieve meditation dhyana using repetitive sounds"],
      [Language.HI]: ["जप की शास्त्रीय परिभाषा समझें", "जप की तीन श्रेणियों (वैखरी, मध्यमा, पश्यन्ती) को गहराई से जानें", "मंत्र की आवृत्ति से गहरे ध्यान की स्थिति कैसे प्राप्त करें यह समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 4. We will explore how repeating a mantra becomes mental silence. Chanting turns from a loud tongue sound to a silent mental vibration of joy.",
          [Language.HI]: "पाठ 4 में आपका स्वागत है। आज हम जानेंगे कि जाप की सतत आवृत्ति कैसे गहरे ध्यान में बदल जाती है। जप केवल मुंह हिलाना नहीं, आत्मा का संगीत है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Very soft divine hum, low frequency pad",
      visuals: "A student sitting with eyes closed, showing a glowing heart space vibrating quietly",
      cta: "Practice 10 silent repetitions of OM",
      imagePrompt: "Yogi sitting in lotus posture, closed eyes, glowing radiant spiritual aura, deep cosmic forest, ultra-detailed."
    },
    overlayText: ["Japa to Dhyana", "Silent Mental Sound", "Vaikhari to Pashyanti"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is 'Vaikhari' chanting?", [Language.HI]: "'वैखरी' जप की क्या विशेषता है?" },
        options: {
          [Language.EN]: ["Silent mental chant", "Loud, spoken chanting using the tongue and lips", "Whispering", "Singing without understanding"],
          [Language.HI]: ["पूरी तरह मानसिक चुपचाप जाप", "मुख से जोर-जोर से स्पष्ट वाणी में किया गया उच्चारण", "फुसफुसाना", "बिना समझे गाना"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Japa acts like anchor, keeping the wandering mind bound to a single source of bliss.", "With practices, verbal chanting (Vaikhari) quietens down to whisper (Upamsu) and finally mental union (Manasa).", "Mental Japa is considered the most powerful for subconscious cleaning."],
        [Language.HI]: ["जप एक लंगर की तरह काम करता है, जो भटकते मन को ईश्वर से जोड़ता है।", "अभ्यास से मुखर वाचन (वैखरी) फुसफुसाहट (उपांशु) और फिर मौन मानसिक एकाग्रता (मानस) में बदल जाता है।", "मानस जप को अंतर्मन की सफाई में सबसे प्रभावशाली माना गया है।"]
      },
      keyTerms: [
        { term: "Japa (जप)", meaning: { [Language.EN]: "Repetition of a sacred formula with intense devotion.", [Language.HI]: "परमेश्वर के नाम या मंत्र का निरंतर परम श्रद्धा के साथ दोहराव।" } },
        { term: "Manasa Japa (मानस जप)", meaning: { [Language.EN]: "Silent chanting entirely in the mind without lips movement.", [Language.HI]: "बिना जीभ और होंठ हिलाए केवल मन में किया जाने वाला परम पवित्र जप।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which level of chanting is performed without moving the lips or tongue?", [Language.HI]: "किस प्रकार का जप करने में जीभ या होंठ बिल्कुल भी नहीं हिलते?" },
          options: {
            [Language.EN]: ["Manasa Japa", "Vaikhari Japa", "Musical Kirtan", "None"],
            [Language.HI]: ["मानस जप", "वैखरी जप", "संगीत कीर्तन", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What happens during mental Japa?", [Language.HI]: "मानस जप के दौरान क्या घटित होता है?" },
      answer: { [Language.EN]: "The mantra resonates purely within consciousness, dissolving mental noise and ego.", [Language.HI]: "मंत्र की ध्वनि सीधे शुद्ध चेतना में गूंजती है, जिससे मानसिक अशांति और अहंकार का नाश होता है।" }
    }
  },
  {
    id: 5,
    title: { [Language.EN]: "Lesson 5: Mantras and Mental Peace", [Language.HI]: "पाठ 5: मंत्र और मानसिक शांति" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Learn scientifically how chanting reduces stress chemistry", "Introduce the concept of daily mental hygiene", "Create a personal routine for peaceful start in mornings"],
      [Language.HI]: ["वैज्ञानिक रूप से समझें कि मंत्र जाप कैसे तनाव और क्रोध को कम करता है", "दैनिक मानसिक स्वच्छता के महत्व को समझें", "प्रातःकाल मन को शांत रखने का एक व्यक्तिगत नियम बनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Concluding Part 1, we look at the psychological and neural wonders of mantra practice. Chanting lowers cortisol, stimulates the vagus nerve, and returns us to baseline peace.",
          [Language.HI]: "भाग १ के अंतिम पाठ में हम मंत्रों के वैज्ञानिक लाभों पर नज़र डालेंगे। मंत्र जाप से तनाव बढ़ाने वाले हार्मोन घटते हैं, एकाग्रता बढ़ती है और मानसिक शांति मिलती है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Calming santoor melody",
      visuals: "A visual showing a calm lake reflecting clear morning sky, representing quiet state of mind",
      cta: "Schedule a daily 10-minute quiet chanting block",
      imagePrompt: "Still lake reflecting mountains, glowing lotus rising from ripples, morning quiet, peaceful oil lamp."
    },
    overlayText: ["Cortisol Reduction", "Vadus Nerve Activation", "Mental Daily Hygiene"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which hormone is associated with stress which decreases during chanting?", [Language.HI]: "तनाव बढ़ाने वाला कौन सा हार्मोन मंत्र जाप के दौरान तेजी से घटता है?" },
        options: {
          [Language.EN]: ["Insulin", "Cortisol", "Thyroxine", "Adrenaline"],
          [Language.HI]: ["इंसुलिन", "कोर्टिसोल (Cortisol)", "थायरॉक्सिन", "एड्रिनलीन"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Chanting slows down brain waves to Alpha and Theta levels, signifying calm awareness.", "A focused mantra breaks the stress response loop of our brain.", "A 10-minute morning set provides emotional balance for the entire day."],
        [Language.HI]: ["मंत्रोच्चार दिमाग की तरंगों को अल्फा और थीटा स्तर पर लाता है, जो शांत सजगता का सूचक है।", "एकल ध्वनि मंत्र मन के निरंतर व्यर्थ सोचने की आदत को विराम देते हैं।", "प्रातःकाल का १० मिनट का जप पूरे दिन ऊर्जा और संयम की ढाल प्रदान करता है।"]
      },
      keyTerms: [
        { term: "Chitta-Standardization (चित्त शुद्धि)", meaning: { [Language.EN]: "Clarification of mental state from toxic thoughts.", [Language.HI]: "विचारों के कचरे से मन को साफ करके सात्विक बनाना।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What state of brain waves is observed during deep calm chanting meditation?", [Language.HI]: "गहन शांत मंत्र ध्यान के दौरान मस्तिष्क में कौन सी तरंगें प्रमुख पाई जाती हैं?" },
          options: {
            [Language.EN]: ["Alpha and Theta waves", "Beta waves only", "Hyperactive waves", "None"],
            [Language.HI]: ["अल्फा और थीटा तरंगें", "केवल बीटा तरंगें", "अति-सक्रिय तरंगें", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How do Mantras bring mental peace?", [Language.HI]: "मंत्र मानसिक शांति कैसे प्रदान करते हैं?" },
      answer: { [Language.EN]: "By calming brain activity, lowering panic chemistry, and breaking worry routines.", [Language.HI]: "मस्तिष्क की व्यर्थ सोच को धीमा करके, तनाव बढ़ाने वाले रसायनों को कम करके और चिंता की आवृत्ति तोड़कर।" }
    }
  },

  // --- PART 2 ---
  {
    id: 6,
    title: { [Language.EN]: "Lesson 6: Pratah Smaran Mantra", [Language.HI]: "पाठ 6: प्रातः स्मरण मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn the Karagre Vasate Lakshmi mantra", "Understand how our palms represent cosmic divinity", "Incorporate the morning blessing as the first act upon waking"],
      [Language.HI]: ["'कराग्रे वसते लक्ष्मी' मंत्र का शुद्ध वाचन सीखें", "हस्तशिल्प और हाथों में देवत्व समाहित होने का अर्थ जानें", "सुबह सोकर उठते ही सबसे पहले हथेली दर्शन के नियम को जीवन में उतारें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Part 2! Today we learn the sacred wake-up chant: look at your hands and remind yourself that fortune, wisdom and divine power reside within you.",
          [Language.HI]: "पवित्र भाग 2 में आपका स्वागत है! आज हम सुबह उठते ही हथेली देखते हुए बोले जाने वाले महान मंत्र को विस्तार से समझेंगे और सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Very soft divine veena tune",
      visuals: "A close-up of looking at joined palms at dawn with golden sunrise in background",
      cta: "Memorize and repeat Karagre Vasate Lakshmi tomorrow morning",
      imagePrompt: "Joined hands reflecting golden solar rays at dawn, morning blessings, divine radiance, warm tones."
    },
    overlayText: ["कराग्रे वसते लक्ष्मी", "Divine Palms", "Morning First Intention"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Who is said to reside at the tips of the fingers (Karagre)?", [Language.HI]: "हथेलियों के अग्र भाग (कराग्रे) में किस देवी का वास माना गया है?" },
        options: {
          [Language.EN]: ["Saraswati", "Lakshmi", "Durga", "Kali"],
          [Language.HI]: ["सरस्वती", "लक्ष्मी (Lakshmi)", "दुर्गा", "काली"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Karagre Vasate Lakshmi recognizes Lakshmit (abundance) at hand tips, Saraswati (wisdom) in middle, and Govinda (divine source) at base.", "Chanting this first thing sets a high expectation of good karma and service for the day ahead.", "Hands are considered our instruments of creating a blessed world."],
        [Language.HI]: ["यह मंत्र बताता है कि हाथ के आगे लक्ष्मी (समृद्धि), मध्य में सरस्वती (ज्ञान) और मूल में नारायण (ईश्वर) विराजते हैं।", "उठते ही इसे बोलने से हमारे संकल्प उच्च होते हैं और हम दिनभर अच्छे कर्मों की ओर अग्रसर होते हैं।", "हाथ दिव्य कर्म और सत्य उपार्जन के पावन माध्यम माने जाते हैं।"]
      },
      keyTerms: [
        { term: "Karagre (कराग्रे)", meaning: { [Language.EN]: "At the tips of the fingers or palms.", [Language.HI]: "हथेली के सबसे अग्रिम हिस्से में।" } },
        { term: "Karamule (करमूले)", meaning: { [Language.EN]: "At the base or root of the hands/wrist.", [Language.HI]: "हथेली की जड़ या कलाई के ऊपरी हिस्से में।" } }
      ],
      shloka: {
        original: "कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती।\nकरमूले तु गोविन्दः प्रभाते करदर्शनम्॥",
        translation: {
          [Language.EN]: "At the front of hands resides Lakshmi; in middle Saraswati; at base on wrist resides Govinda. Thus look at palms in morning.",
          [Language.HI]: "हाथ के अग्र भाग में लक्ष्मी, मध्य भाग में सरस्वती और मूल भाग में भगवान विष्णु (गोविन्द) का वास होता है, प्रातःकाल हथेली का दर्शन करना चाहिए।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which goddess of knowledge resides in the middle of our palms?", [Language.HI]: "हथेली के मध्य भाग में किस देवी (ज्ञान की देवी) का निवास माना गया है?" },
          options: {
            [Language.EN]: ["Devi Saraswati", "Devi Lakshmi", "Devi Parvati", "None"],
            [Language.HI]: ["सरस्वती माता", "लक्ष्मी माता", "पार्वती माता", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the meaning of Karabrahma (Prabhabe Karadarsanam)?", [Language.HI]: "प्रातःकाल हथेली दर्शन (Prabhabe Karadarsanam) का क्या अर्थ है?" },
      answer: { [Language.EN]: "Acknowledging that the divine forces of prosperity, wisdom, and cosmic action reside inside our own hands.", [Language.HI]: "यह स्वीकार करना कि धन-समृद्धि, ज्ञान और सृजनशीलता की दिव्य शक्तियां हमारे ही हाथों में मौजूद हैं।" }
    }
  },
  {
    id: 7,
    title: { [Language.EN]: "Lesson 7: Surya Namaskar Mantra", [Language.HI]: "पाठ 7: सूर्य नमस्कार मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn 12 sacred names of the sun god", "Correlate yoga postures with the corresponding solar mantra", "Harness solar power for structural stamina and vitality"],
      [Language.HI]: ["सूर्य देव के १२ पावन नामों का सही उच्चारण सीखें", "शारीरिक सूर्य नमस्कार के आसनों के साथ संबंधित सूर्य मंत्र जोड़ना सीखें", "ऊर्जा, तेज और अच्छे स्वास्थ्य के लिए सूर्य साधना को समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 7 teaches us how to salute the infinite source of light and life: Surya, our Sun. We will sing the twelve mantras representing strength and warmth.",
          [Language.HI]: "पाठ 7 में आपका स्वागत है। आज हम जीवन और प्राणदाता भगवान भास्कर के 12 दिव्य नामों का उच्चारण और उनका महत्व सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Energetic sitsr with majestic backing tanpura",
      visuals: "Sanskrit text displaying Om Mitraya Namah, Om Ravaye Namah, etc., in synchronization with dynamic sunrays graphics",
      cta: "Practice the 12 sun mantra sequence at sunrise",
      imagePrompt: "Glorious golden sun rising above holy Himalayan ranges, warm divine rays, holy symbols, spiritual light."
    },
    overlayText: ["सूर्य मंत्र (Solar Mantras)", "12 Names of the Sun", "Vitality and Health"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which mantra is the first name in the Surya Namaskar sequence?", [Language.HI]: "सूर्य नमस्कार अनुक्रम का पहला मूल मंत्र क्या है?" },
        options: {
          [Language.EN]: ["Om Ravaye Namah", "Om Mitraya Namah", "Om Suryaya Namah", "Om Bhanave Namah"],
          [Language.HI]: ["ॐ रवये नमः", "ॐ मित्राय नमः (Om Mitraya Namah)", "ॐ सूर्याय नमः", "ॐ भानवे नमः"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Sun is the ultimate provider of physical energy and spiritual illumination (Prana).", "Chanting twelve names stimulates solar plexus (Manipura Chakra) representing fearlessness.", "Sun prayers build confidence, boost eyes health, and remove fatigue."],
        [Language.HI]: ["सूर्य समस्त भौतिक ऊर्जा और अध्यात्म प्रकाश का परम स्रोत है।", "इन १२ नामों के उच्चारण से हमारे सौरमंडल या नाभि चक्र (मणिपुर चक्र) में अत्यधिक तेज उत्पन्न होता है।", "सूर्य आराधना से मानसिक हीनता दूर होती है, आत्मविश्वास बढ़ता है और नेत्र ज्योति तेज होती है।"]
      },
      keyTerms: [
        { term: "Mitra (मित्र)", meaning: { [Language.EN]: "The friendly aspect of sun welcoming everyone.", [Language.HI]: "समस्त जीवों का कल्याणकारी मित्र।" } },
        { term: "Savitr (सविर्तृ)", meaning: { [Language.EN]: "The supreme generator of life and universes.", [Language.HI]: "जगत को उत्त्पन्न और ऊर्जावान बनाने वाले सविता देव।" } }
      ],
      shloka: {
        original: "ॐ ध्येयः सदा सवितृमण्डल मध्यवर्ती नारायणः।",
        translation: {
          [Language.EN]: "One should constantly meditate on the Supreme Lord residing in the center of the solar orbit.",
          [Language.HI]: "सूर्य नारायण का निरंतर ध्यान करना चाहिए जो अंतरिक्ष के केंद्र में स्थित होकर तेज बिखेरते हैं।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "How many total primary mantras comprise the formal Surya Namaskar yoga?", [Language.HI]: "सूर्य नमस्कार साधना में कुल कितने मुख्य मंत्र होते हैं?" },
          options: {
            [Language.EN]: ["5", "10", "12", "108"],
            [Language.HI]: ["५", "१०", "१२ (12)", "१०८"]
          },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does chanting Sun Mantras do physically?", [Language.HI]: "शारीरिक स्तर पर सूर्य मंत्रों का क्या लाभ है?" },
      answer: { [Language.EN]: "Boosts immune system, activates respiratory rhythm, and aligns personal biorhythm with day-night cycles.", [Language.HI]: "ऊर्जा देता है, श्वास संतुलन ठीक करता है और हमारे शरीर की जैविक घड़ी को प्रकृति के साथ संतुलित करता है।" }
    }
  },
  {
    id: 8,
    title: { [Language.EN]: "Lesson 8: Gayatri Mantra", [Language.HI]: "पाठ 8: गायत्री मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Master correct pronunciation of Gayatri Mantra", "Extract the exact meaning: invocation of cosmic wisdom and intellect", "Practice chanting in a slow, deep rhythmic pattern"],
      [Language.HI]: ["महामंत्र गायत्री का सर्वथा शुद्ध और सस्वर उच्चारण सीखें", "इसका वास्तविक अर्थ जानें: ईश्वर से बुद्धि और विवेक की प्रार्थना", "धीमी गति एवं लयबद्ध तरीके से जाप करने की विधि का पूर्वाभ्यास करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 8 covers the mother of all Vedic mantras: the Gayatri. We will focus on breaking down every word correctly, from 'Bhur' to 'Prachodayat'.",
          [Language.HI]: "पाठ 8 में आपका स्वागत है। आज हम वेदों के सर्वश्रेष्ठ वेदमाता गायत्री मंत्र का एक-एक शब्द तोड़कर शुद्ध वाचन और उसका परम कल्याणकारी अर्थ समझेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Resonating low divine strings, celestial sitar",
      visuals: "Ancient glowing letters of the Rigveda Gayatri Mantra on screen with a quiet flame",
      cta: "Practice Gayatri Mantra three times with breath locks",
      imagePrompt: "Goddess Gayatri conceptual visual representation, five faces, quiet radiant halo, holding Vedas, ancient cosmic aura."
    },
    overlayText: ["महामंत्र गायत्री", "Intellect Enlightenment", "Rigveda Mandala Mandate"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which quality are we asking from the Divine in the Gayatri Mantra?", [Language.HI]: "गायत्री मंत्र में हम ईश्वर से मुख्य रूप से क्या प्रदान करने की प्रार्थना करते हैं?" },
        options: {
          [Language.EN]: ["Physical gold and properties", "Sharp intellect and divine wisdom (Dhiya)", "To defeat enemies", "Short life spans"],
          [Language.HI]: ["शारीरिक सोना और संपत्ति", "कुशाग्र बुद्धि और सद्विचार (Dhiya)", "शत्रु का नाश", "अल्प आयु"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Gayatri Mantra is a prayer to Savitur (creative power behind Sun) to awaken our inner wisdom.", "'Dhiyo Yo Nah Prachodayat' means 'May the Lord propel and illuminate our intellectual capacity'.", "Correct practice involves perfect pronounciation of 'Varenyam' which is often incorrectly spoken as 'Varenyum'."],
        [Language.HI]: ["गायत्री मंत्र सविता (सूर्य के पीछे की परम प्रकाश शक्ति) से हमारे भीतर ज्ञान का दीया जलाने की प्रार्थना है।", "'धियो यो नः प्रचोदयात्' का अर्थ है - 'वह ईश्वर हमारी बुद्धि को सद्मार्ग की ओर प्रेरित करे'।", "इसके वाचन में 'वरेण्यं' का शुद्ध उच्चारण बहुत महत्वपूर्ण है, जिसे कई लोग अशुद्ध रूप से बोलते हैं।"]
      },
      keyTerms: [
        { term: "Dhiya (धियः)", meaning: { [Language.EN]: "The higher intellect capable of distinguishing truth from falsehood.", [Language.HI]: "सच्चा विवेक या बुद्धिमत्ता जो सत्य और असत्य का भेद कराती है।" } },
        { term: "Prachodayat (प्रचोदयात्)", meaning: { [Language.EN]: "To guide, propel, or elevate into divine action.", [Language.HI]: "प्रेरित करना या सद्विचारों में निरंतर आगे बढ़ाना।" } }
      ],
      shloka: {
        original: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥",
        translation: {
          [Language.EN]: "We meditate on that glorious light of the divine Creator. May He inspire and direct our intellect toward truth.",
          [Language.HI]: "हम उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप, श्रेष्ठ, तेजस्वी ईश्वर का ध्यान करते हैं जो हमारी बुद्धि को सन्मार्ग की ओर प्रेरित करे।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which Veda does the classic Gayatri Mantra belong to?", [Language.HI]: "गायत्री मंत्र मूलतः किस वेद से अवतरित है?" },
          options: {
            [Language.EN]: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"],
            [Language.HI]: ["ऋग्वेद (Rigveda)", "यजुर्वेद", "सामवेद", "अथर्ववेद"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does 'Savitur' in Gayatri Mantra mean?", [Language.HI]: "गायत्री मंत्र में 'सविर्तुः' का क्या अर्थ है?" },
      answer: { [Language.EN]: "The divine supreme procreator and source of life, represented visibly as the Sun.", [Language.HI]: "समस्त ब्रह्मांड को रचने और गति देने वाले परमेश्वर, जिन्हें हम सूर्य के रूप में प्रत्यक्ष देखते हैं।" }
    }
  },
  {
    id: 9,
    title: { [Language.EN]: "Lesson 9: Mahamrityunjaya Mantra", [Language.HI]: "पाठ 9: महामृत्युंजय मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn the absolute pronunciation of Mahamrityunjaya Mantra", "Understand the concept of liberation from the cycle of fear and attachment", "Discover how ancient yogis used this chant for healing and wellness"],
      [Language.HI]: ["महामृत्युंजय मंत्र का शुद्ध उच्चारण सीखें", "भय और बंधनों से मुक्ति (मोक्ष) की दार्शनिक अवधारणा समझें", "आरोग्य, रोगमुक्ति और सकारात्मक ऊर्जा के लिए इस मंत्र के प्रयोग को जानें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 9. We are exploring the ultimate healing vibration of Lord Shiva: the Mahamrityunjaya. Unlike other prayers, this calls for release from mortal bounds, just like a cucumber separates from its vine.",
          [Language.HI]: "पाठ 9 में आपका स्वागत है। आज हम शिव आराधना के सर्वोच्च जीवन रक्षक मंत्र 'महामृत्युंजय' के बारे में जानेंगे और इसका गहन उच्चारण अभ्यास करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Deep atmospheric drones, soft resonant bells",
      visuals: "A visual explanation of cucumber detaching cleanly from its stem when ripe",
      cta: "Practice the breath cycle while listening to the chanting",
      imagePrompt: "Sacred Shiva lingam temple, gentle dew drops, fresh bilva leaves, glowing ambient light, spiritual silence."
    },
    overlayText: ["महामृत्युंजय मंत्र", "Conquest over Death", "Shiva Trayambakam Vibration"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What beautiful simile is used in the mantra for liberation?", [Language.HI]: "मंत्र में बंधनों से मुक्ति के लिए किस सुंदर वस्तु का उदाहरण दिया गया है?" },
        options: {
          [Language.EN]: ["Separation of the ripe cucumber from its vine", "Flying of a falcon", "Breaking of a heavy stone", "Melting of winter snow"],
          [Language.HI]: ["पके हुए खरबूजे या ककड़ी का बेल से स्वतः अलग होना (Urvarukam)", "बाज पक्षी का उड़ना", "भारी पत्थर का टूटना", "बर्फ का पिघलना"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Mahamrityunjaya invokes three-eyed Lord Shiva (Tryambaka) to heal our suffering.", "It asks not to evade physical end, but to escape spiritual death (fear of loss).", "'Bandhanan' means attachments, which hold us back from supreme realization."],
        [Language.HI]: ["यह मंत्र त्रिनेत्रधारी महादेव (त्र्यम्बक) से समस्त रोगों और दुखों का शमन करने की प्रार्थना करता है।", "इसका मुख्य लक्ष्य सांसारिक मोह से डरे बिना, सहज होकर मुक्ति पाना है।", "ककड़ी का बेल से अलग होना दर्शाता है कि चेतना भयमुक्त होकर आत्मा को परमधाम तक ले जाए।"]
      },
      keyTerms: [
        { term: "Tryambakam (त्र्यम्बकम्)", meaning: { [Language.EN]: "The three-eyed Lord who sees beyond physical dimensions.", [Language.HI]: "तीन नेत्रों वाले शिव (जो भूत, वर्तमान और भविष्य तीनों को एक साथ देखते हैं)।" } },
        { term: "Urvarukamiva (उर्वारुकमिव)", meaning: { [Language.EN]: "Like a sweet ripe cucumber or melon.", [Language.HI]: "पकी हुई ककड़ी या खरबूजे की भांति सहजता से।" } }
      ],
      shloka: {
        original: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्मृृत्योर्मुक्षीय माऽमृतात्॥",
        translation: {
          [Language.EN]: "We worship the three-eyed Lord Shiva who is fragrant and nourishes all. Just like cucumber is detached from its stem, release us from fear of mortality.",
          [Language.HI]: "हम तीन नेत्रों वाले भगवान शिव की पूजा करते हैं, जो सुगंधित हैं और हमारा पोषण करते हैं। जैसे ककड़ी तने से मुक्त हो जाती है, वैसे ही हमें भी मृत्यु के बंधनों और भय से मुक्त करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does the word 'Amritat' signify in this healing mantra?", [Language.HI]: "इस दिव्य मंत्र में 'अमृतात्' शब्द का क्या तात्पर्य है?" },
          options: {
            [Language.EN]: ["Immortality / Spiritual Liberation", "Tasty drink", "Material money", "None"],
            [Language.HI]: ["अमरत्व या परम पद की प्राप्ति (Immortality)", "स्वादिष्ट पेय", "धन संपत्ति", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why is Mahamrityunjaya called a healing mantra?", [Language.HI]: "महामृत्युंजय को संजीवनी या हीलिंग मंत्र क्यों कहा जाता है?" },
      answer: { [Language.EN]: "It builds deep calmness in the patient’s body, coordinates breath rhythm, and eliminates deep psychological panic of mortality.", [Language.HI]: "यह शरीर में गहन सकारात्मक तरंगें बनाता है, भय को खत्म करता है और मानसिक जीवन शक्ति (Prana) बढ़ाता है।" }
    }
  },
  {
    id: 10,
    title: { [Language.EN]: "Lesson 10: Shanti Mantra", [Language.HI]: "पाठ 10: शांति मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn the peace mantras: Om Dyauh Shantir", "Understand environmental and cosmic harmony in Vedic culture", "Chant peace for the elements: water, herbs, plants, sky"],
      [Language.HI]: ["'ॐ द्यौः शान्तिः' मंत्र का शुद्ध गायन सीखें", "वैदिक संस्कृति में पर्यावरण एवं ब्रह्मांडीय सद्भाव की अवधारणा जानें", "पंचभूतों: जल, वायु, औषधि, वनस्पति और आकाश की शांति हेतु प्रार्थना करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 10. Ancient India did not seek peace only inside a room: we sought peace for trees, sky, oceans, and stars. Let us sing the celestial Vedic invocation of eco-peace.",
          [Language.HI]: "पाठ 10 में आपका स्वागत है। हमारे पूर्वजों ने केवल मनुष्यों की शांति नहीं चाही, उन्होंने पृथ्वी, वनों, जल, औषधियों और बादलों की भी जीवनदायिनी शांति का आह्वान किया।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Soothing sitar and natural forest wind sounds",
      visuals: "A digital canvas panning over green woods, clear sky, peaceful dew falling",
      cta: "Recite the Shanti mantra to close your studies today",
      imagePrompt: "Quiet natural forest, morning sunlight breaking, clear stream water, birds chirping, atmosphere of pure peace."
    },
    overlayText: ["द्यौः शान्तिः (Cosmic Peace)", "Ecological Harmony", "Vedic Eco-Prayer"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does 'Dyauh' mean in this traditional peace mantra?", [Language.HI]: "इस पारंपरिक शांति मंत्र में 'द्यौः' शब्द से क्या तात्पर्य है?" },
        options: {
          [Language.EN]: ["Earth", "Fire", "Sky or Celestial realm", "Wind"],
          [Language.HI]: ["पृथ्वी", "अग्नि", "अंतरिक्ष या स्वर्ग (Sky/Space)", "हवा"]
        },
        answerIndex: 2
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Peace Mantras show that individual happiness is linked to global environmental health.", "We pray that sky, space, trees, herbs, and animals coexist without conflict.", "Vibrational harmony with outer nature heals internal stress in human minds."],
        [Language.HI]: ["शांति मंत्र दर्शाता है कि व्यक्ति की शांति पर्यावरण और प्रकृति के संतुलन से गहराई से जुड़ी है।", "हम प्रार्थना करते हैं कि औषधियां, वनस्पतियां, नदियां और हवा शांत रहें ताकि जीव सुखी हो सकें।", "बाहरी प्रकृति के साथ सामंजस्य बिठाने से हमारे मस्तिष्क का तनाव स्वतः दूर हो जाता है।"]
      },
      keyTerms: [
        { term: "Prithivi (पृथ्वी)", meaning: { [Language.EN]: "The Mother Earth supporting life.", [Language.HI]: "जीवनदायिनी धरा जो हमें थामे हुए है।" } },
        { term: "Oshadhayah (ओषधयः)", meaning: { [Language.EN]: "Medicinal plants and healing botanical hubs.", [Language.HI]: "जड़ी-बूटियाँ एवं समस्त वनस्पतियाँ।" } }
      ],
      shloka: {
        original: "ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि॥",
        translation: {
          [Language.EN]: "May there be peace in heaven, peace in the atmosphere, peace on earth. May water, herbs, and massive trees be peaceful. May all divine beings and cosmic forces be at peace. May peace cover everything.",
          [Language.HI]: "स्वर्ग लोक शांत हो, अंतरिक्ष शांत हो, पृथ्वी शांत हो, जल शांत हो, औषधियां और वनस्पतियां शांत हों, समस्त देवगण और ब्रह्म शांत हो, संसार का कण-कण शांत हो और मुझे भी वही शांति प्राप्त हो।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "In Shanti mantras, why do we repeat the word 'Shanti' three times?", [Language.HI]: "शांति पाठ के अंत में 'शांतिः' शब्द का तीन बार उच्चारण क्यों किया जाता है?" },
          options: {
            [Language.EN]: ["To erase three types of sufferings (physical, mental, natural)", "By chance", "To sound nice", "No reason"],
            [Language.HI]: ["त्रितापों (शारीरिक, मानसिक, प्राकृतिक दुखों) के शमन हेतु", "संयोगवश", "आकर्षक लगने के लिए", "कोई कारण नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does repeating Shanti three times mean?", [Language.HI]: "तीन बार शांति बोलने का क्या व्यावहारिक आशय है?" },
      answer: { [Language.EN]: "It appeals for peace over Adhyatmika (self), Adhibhautika (social/physical environment) and Adhidaivika (forces of nature).", [Language.HI]: "यह तीन स्तरों पर शांति की याचना है: स्वयं के भीतर, हमारे परिवेश में और प्राकृतिक दैवीय शक्तियों में।" }
    }
  },
  {
    id: 11,
    title: { [Language.EN]: "Lesson 11: Saraswati Vandana", [Language.HI]: "पाठ 11: सरस्वती वंदना" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn 'Ya Kundendu Tushara Hara'", "Explore the symbology of Veena, Lotus, and White Swan", "Establish a routine of meditating on knowledge before starting work"],
      [Language.HI]: ["'या कुन्देन्दुतुषारहारधवला' मंत्र का सस्वर वाचन सीखें", "सरस्वती माता के वीणा, कमल और श्वेत हंस प्रतीकों का दार्शनिक अर्थ जानें", "शिक्षा, संगीत या कार्य शुरू करने से पहले माता शारदा के ध्यान का नियम बनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 11 covers the serene invocation of pure learning: Ya Kundendu. Mother Saraswati holds the Veena which represents the balanced vibration of strings inside the brain.",
          [Language.HI]: "पाठ 11 में आपका स्वागत है। आज हम ज्ञान, वाणी और कला की अधिष्ठात्री देवी मां सरस्वती की अनुपम वंदना 'या कुन्देन्दु' का पाठ करना सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Classic veena intro with warm flute notes",
      visuals: "A swan swimming gracefully on clear white water, white sparkles showing lotus petals",
      cta: "Record your pronunciation of the complete shloka",
      imagePrompt: "Goddess Saraswati seated on a pure white lotus, playing stringed Veena, white Swan beside her, soft moonlight."
    },
    overlayText: ["सरस्वती वंदना", "Svara and Wisdom", "Ya Kundendu Chanting"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What color represents Goddess Saraswati reflecting purity and clarity?", [Language.HI]: "सरस्वती माता का मुख्य श्वेत वर्ण किस गुण का द्योतक है?" },
        options: {
          [Language.EN]: ["Red", "Pure White (Dhavala)", "Yellow", "Blue"],
          [Language.HI]: ["लाल", "श्वेत/सफेद (Dhavala)", "पीला", "नीला"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Saraswati Vandana asks to clear mental dullness (Jadyapaha) and bestow cognitive light.", "Swan represents Viveka: power to separate good from bad cleanly.", "Veena indicates that when mind is tuned like strings, it sings beautiful music of creations."],
        [Language.HI]: ["सरस्वती वंदना हमारे भीतर की मानसिक अज्ञानता और सुस्ती (जड्यापहा) को दूर कर विवेक जगाती है।", "हंस विवेक का प्रतीक है, जो दूध और पानी को अलग करने की दिव्य क्षमता रखता है।", "वीणा संदेश देती है कि जब मन के विचार संतुलित और अनुशासित होते हैं, तो सुरीला दिव्य संगीत बहता है।"]
      },
      keyTerms: [
        { term: "Kundendu (कुन्देन्दु)", meaning: { [Language.EN]: "Like jasmines flowers and moonbeams combined.", [Language.HI]: "कुंद के पुष्प और चंद्रमा की धवल चांदनी के समान।" } },
        { term: "Sphatika-Malika (स्फटिकमालिका)", meaning: { [Language.EN]: "A rosary string made of pure crystals.", [Language.HI]: "उज्ज्वल स्फटिक मणियों की बनी पवित्र जपमाला।" } }
      ],
      shloka: {
        original: "या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता\nया वीणावरदण्डमण्डितकरा या श्वेतपद्मासना।\nया ब्रह्माच्युतशंकरप्रभृतिभिर्देवैः सदा वन्दिता\nसा मां पातु सरस्वती भगवती निःशेषजाड्यापहा॥",
        translation: {
          [Language.EN]: "She who is fair like jasmines, moon and ice; clothed in white garments; whose hand holds beautiful Veena; seated on white lotus; worshipped by Trinity. May She protect us and completely remove our inertia.",
          [Language.HI]: "जो कुंद के फूल, चंद्रमा और बर्फ जैसी उज्ज्वल हैं, जो श्वेत वस्त्रों में लिपटी हैं, जिनके हाथ में वीणा सुशोभित है, जो श्वेत कमल पर बैठी हैं, जिनकी ब्रह्मा, विष्णु, महेश सदा अर्चना करते हैं, वह सरस्वती माता हमारी बुद्धि की जड़ता को दूर करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What object in Saraswati's hands represents control over our inner energies?", [Language.HI]: "मां सरस्वती के हाथों में सुशोभित कौन सा वाद्य यंत्र आंतरिक ऊर्जाओं के संतुलन को दिखाता है?" },
          options: {
            [Language.EN]: ["Veena", "Flute", "Damru", "Conch"],
            [Language.HI]: ["वीणा (Veena)", "बांसुरी", "डमरू", "शंख"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does 'Jadya' mean in Saraswati prayers?", [Language.HI]: "सरस्वती वंदना में 'जड़ता' (Jadya) का क्या अर्थ है?" },
      answer: { [Language.EN]: "Mental laziness, lack of creativity, and blockages in absorbing new education.", [Language.HI]: "मानसिक आलस्य, सृजनशीलता की कमी और नए ज्ञान को सीखने व अपनाने में आने वाली बाधा।" }
    }
  },
  {
    id: 12,
    title: { [Language.EN]: "Lesson 12: Ganesh Mantra", [Language.HI]: "पाठ 12: गणेश मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Practice the Vakratunda Mahakaya mantra", "Learn historical reasons for starting worship with Sri Ganesha", "Remove daily obstacles from subconscious channels"],
      [Language.HI]: ["'वक्रतुण्ड महाकाय' मंत्र का शुद्ध उच्चारण सीखें", "किसी भी मंगल कार्य के आरंभ में गणेश पूजन की ऐतिहासिक परंपरा जानें", "अपने अवचेतन के भय और विघ्नों को दूर करना सीखें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 12. Sri Ganesha represents the force that clears barriers in our physical and intellectual plans. We will master the core invocation for success and auspicious beginnings.",
          [Language.HI]: "पाठ 12 में आपका स्वागत है। विघ्नविनाशक भगवान श्री गणेश हमारे मन और कार्यों के हर जाले तथा रुकावट को दूर करते हैं। आइए उनका पावन मंत्र सीखें।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Traditional shehnai and auspicious dhol drums",
      visuals: "A digital display tracing Ganesha's trunk with saffron orange stroke, symbolizing flow of wisdom",
      cta: "Practice reciting the mantra before initiating new projects",
      imagePrompt: "Ganesha abstract sculpture outline in burning saffron clay, bright lighting, positive energy."
    },
    overlayText: ["वक्रतुण्ड महाकाय", "Obstacles Clearer", "Prathama Pujya Ganesha"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does Lord Ganesha represent as 'Vighnaharta'?", [Language.HI]: "भगवान गणेश को 'विघ्नहर्ता' क्यों कहा जाता है?" },
        options: {
          [Language.EN]: ["Creator of blockages", "Remover of blockages/obstacles", "Bringer of rain", "Healer of joints"],
          [Language.HI]: ["रुकावटें पैदा करने वाले", "रुकावटों और विघ्नों को हरने वाले (Remover of obstacles)", "बारिश लाने वाले", "जोड़ों का दर्द दूर करने वाले"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Vakratunda Mahakaya describes Ganesha's magnificent cosmic elephant-faced form.", "He is Prathama Pujya (first worshipped) because he symbolizes Buddhi (practical intellect).", "The prayer seeks clearance of obstructions smoothly (Nirvighnam) across all actions."],
        [Language.HI]: ["'वक्रतुंड महाकाय' मंत्र में हाथी के मुख वाले विशाल, तेजस्वी भगवान श्रीगणेश का वर्णन है।", "उन्हें प्रथम पूज्य इसलिए माना जाता है क्योंकि वे बुद्धि और विवेक के साक्षात प्रतीक हैं।", "यह मंत्र सभी अच्छे कार्यों को बिना किसी बाधा के सुखद समापन (निर्विघ्नम्) की प्रार्थना करता है।"]
      },
      keyTerms: [
        { term: "Vakratunda (वक्रतुण्ड)", meaning: { [Language.EN]: "With a curved elephant trunk.", [Language.HI]: "मुड़ी हुई सूंड वाले तेजस्वी देव।" } },
        { term: "Suryakoti (सूर्यकोटि)", meaning: { [Language.EN]: "Glorious like ten million suns together.", [Language.HI]: "करोड़ों सूर्यों के समान अपार तेज।" } }
      ],
      shloka: {
        original: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
        translation: {
          [Language.EN]: "O Lord of curved trunk and massive body, spreading brightness like crores of suns, please make all my works free of obstacles always.",
          [Language.HI]: "हे मुड़ी हुई सूंड वाले, विशाल शरीर और करोड़ों सूर्यों के समान कान्ति वाले देव! मेरे सभी कार्यों को हमेशा विघ्न रहित पूरा करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which quality of Ganesha enables us to handle tough daily situations?", [Language.HI]: "गणेशजी का कौन सा गुण हमें कठिन परिस्थितियों में सही निर्णय लेने योग्य बनाता है?" },
          options: {
            [Language.EN]: ["Gigantic power and intellect", "Strict anger", "Fast running", "None of these"],
            [Language.HI]: ["असीम बुद्धिमत्ता और विवेक", "तीखा गुस्सा", "तेज दौड़ना", "इनमें से कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why do we say Nirvighnam in Ganesha prayer?", [Language.HI]: "हम गणेश पूजा में 'निर्विघ्नम्' क्यों कहते हैं?" },
      answer: { [Language.EN]: "To clear blocking anxieties and balance outer circumstances for effortless success.", [Language.HI]: "ताकि जीवन और कार्य मार्ग की अवांछित चिंताएं एवं बाहरी बाधाएं सहजता से समाप्त हो जाएं।" }
    }
  },
  {
    id: 13,
    title: { [Language.EN]: "Lesson 13: Lakshmi Mantra", [Language.HI]: "पाठ 13: Lakshmi Mantra" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn 'Om Shreem Hreem...'", "Understand differences between material and spiritual richness", "Connect gratitude and generosity with Lakshmi's arrival"],
      [Language.HI]: ["'ॐ श्रीं ह्रीं महालक्ष्म्यै नमः' बीज मंत्र का उच्चारण सीखें", "भौतिक संपत्ति और आध्यात्मिक समृद्धि (अष्टलक्ष्मी) के बीच भेद जानें", "कृतज्ञता और उदारता को लक्ष्मी की कृपा का माध्यम समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 13 studies Lakshmi, who is not just gold coins: she represents prosperity, health, family, and courage. Let us learn her seed mantras (Beeja Mantras) for auspicious magnetism.",
          [Language.HI]: "पाठ 13 में आपका स्वागत है। आज हम धन और समृद्धि की अधिष्ठात्री मां लक्ष्मी के पावन बीजाक्षरों 'श्रीं' का उच्चारण और उनका वैज्ञानिक अर्थ समझेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Pleasing and rich santoor sounds",
      visuals: "A slow water wave with pink lotuses floating on top, gold particle sparkles",
      cta: "Practice saying 'Shreem' to stimulate brain flow centers",
      imagePrompt: "Serene Goddess Lakshmi standing on a pink lotus in a water body, holding gold coin stream, warm lighting."
    },
    overlayText: ["श्रीं मंत्र (Shreem Mantra)", "Ashta Lakshmi Dimensions", "Wealth of Gratitude"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which syllable is the primary seed sound (Beeja) of abundance?", [Language.HI]: "समृद्धि और धन का मुख्य बीज मंत्र कौन सा है?" },
        options: {
          [Language.EN]: ["Kleem", "Shreem", "Hroum", "Gam"],
          [Language.HI]: ["क्लीं", "श्रीं (Shreem)", "ह्रौं", "गम्"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Lakshmi represents the active creative energy of Vishnu, bringing materials and foods.", "'Shreem' is a powerful acoustic seed that creates feelings of abundance in the mind.", "Vedic wealth dictates that money must always be spent for welfare of others."],
        [Language.HI]: ["लक्ष्मी जी भगवान विष्णु की वह सक्रिय सृजनशील ऊर्जा हैं जो हमें भोजन और साधन देती हैं।", "'श्रीं' एक शक्तिशाली बीज ध्वनि है जो हमारे मन से दरिद्रता की भावना या असुरक्षा को हटाती है।", "वैदिक काल से ही धन की पवित्रता उपभोग के साथ-साथ लोक कल्याण और सेवा में मानी गई है।"]
      },
      keyTerms: [
        { term: "Shreem (श्रीं)", meaning: { [Language.EN]: "The acoustic sound seed for attracting prosperity and health.", [Language.HI]: "समृद्धि, ऐश्वर्य और स्वास्थ्य को आकर्षित करने वाला महा-बीजाक्षर।" } },
        { term: "Aiswarya (ऐश्वर्य)", meaning: { [Language.EN]: "Divine majesty and noble rich standard of living.", [Language.HI]: "शुभ और वैभवपूर्ण जीवन की सर्वोच्च स्थिति।" } }
      ],
      shloka: {
        original: "ॐ श्रीं ह्रीं क्लीं त्रिभुवनपालिन्यै महालक्ष्म्यै नमः॥",
        translation: {
          [Language.EN]: "Salutations to the Great Lakshmi, protectress of the three worlds, who holds Shreem, Hreem, and Kleem sounds.",
          [Language.HI]: "तीनों लोकों का पालन करने वाली परम पूजनीय मां महालक्ष्मी को प्रणाम, जिसमें श्रीं, ह्रीं और क्लीं की दिव्य शक्तियां समाहित हैं।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Vedic culture identifies how many forms of wealth under 'Ashta Lakshmi'?", [Language.HI]: "वैदिक शास्त्रों में 'अष्टलक्ष्मी' के अंतर्गत समृद्धि के कितने रूप बताए गए हैं?" },
          options: {
            [Language.EN]: ["2", "4", "8", "64"],
            [Language.HI]: ["२", "४", "८ (8)", "६४"]
          },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Does Lakshmi mean only physical cash?", [Language.HI]: "क्या लक्ष्मी जी का आशय केवल भौतिक नगदी से है?" },
      answer: { [Language.EN]: "No, Lakshmi represents all dimensions of well-being: health, courage, wisdom, dynamic effort, and spiritual fullness.", [Language.HI]: "नहीं! लक्ष्मी जीवन के ८ आयामों को दर्शाती हैं: स्वास्थ्य, शौर्य, संतान, ज्ञान, श्रेष्ठ भोजन, साहस और आध्यात्मिक संतोष।" }
    }
  },
  {
    id: 14,
    title: { [Language.EN]: "Lesson 14: Selected Verses from Hanuman Chalisa", [Language.HI]: "पाठ 14: हनुमान चालीसा से चयनित श्लोक" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Learn 'Budhi Heen Tanu Janike...'", "Activate inner raw courage and devotion to remove fear of dark", "Master vocalizing words with absolute clarity"],
      [Language.HI]: ["'बुद्धिहीन तनु जानिके' एवं मुख्य चौपाइयों का स्वर सीखें", "भय, चिंता और मानसिक दुर्बलता हटाने के लिए हनुमान साधना समझें", "चौपाइयों के कठिन शब्दों का स्पष्ट उच्चारण अभ्यास करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 14. We will study selective power lines from the classic text by Saint Tulsidas: the Hanuman Chalisa. These lines serve as immediate courage anchors when repeated with conviction.",
          [Language.HI]: "पाठ 14 में आपका स्वागत है। आज हम गोस्वामी तुलसीदास जी द्वारा रचित हनुमान चालीसा के अत्यंत ऊर्जावान श्लोकों और चौपाइयों का अर्थ सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Empathetic strings, low rhythmic drum beat",
      visuals: "Deep saffron light on standard calligraphic texts from Awadhi scripts",
      cta: "Recite the introductory Doha with precise devotion",
      imagePrompt: "Majestic silhouette of Lord Hanuman meditating, solar glow background, orange-tinted sky, calm energy."
    },
    overlayText: ["बुद्धिहीन तनु जानिके", "Power and Devotion", "Hanuman Chalisa Doha"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does Hanuman represent psychologically?", [Language.HI]: "मनोवैज्ञानिक रूप से हनुमान जी किस महान मानवीय शक्ति के प्रतीक हैं?" },
        options: {
          [Language.EN]: ["Fear and doubt", "Enormous strength, wisdom, and selfless service", "Laziness", "Wealth accumulation"],
          [Language.HI]: ["भय और शंका", "अदम्य साहस, अपार बुद्धिमत्ता और निष्काम सेवा (Strength & Wisdom)", "आलस्य", "धन संग्रह"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Introductory Doha teaches bowing down to clean the mirror of our soul.", "Reciting 'Bala Budhi Vidya Dehu Mohi' asks for courage, sharp brain, and wisdom systematically.", "Chanting Awadhi sounds builds deep emotional grit and releases locked adrenaline panic."],
        [Language.HI]: ["प्रारंभिक दोहा सिखाता है कि गुरु की चरण धूलि से अपने मन के दर्पण को साफ करना चाहिए।", "'बल बुद्धि विद्या देहु मोहि' में हम साहस, बुद्धि और वास्तविक ज्ञान की संतुलित याचना करते हैं।", "इसके सस्वर वाचन से हृदय में अपार उत्साह का संचार होता है और अवसाद या भय का अंत होता है।"]
      },
      keyTerms: [
        { term: "Dharana (धारणा)", meaning: { [Language.EN]: "Mental firmness and capability to concentrate.", [Language.HI]: "चित्त की दृढ़ता या एकाग्र बने रहने की महान मानसिक शक्ति।" } },
        { term: "Klesh (क्लेश)", meaning: { [Language.EN]: "Sufferings, mental blockages, or emotional pain.", [Language.HI]: "मानसिक दोष, अज्ञानता या शारीरिक कष्ट।" } }
      ],
      shloka: {
        original: "बुद्धिहीन तनु जानिके सुमिरौं पवन-कुमार।\nबल बुधि बिद्या देहु मोहि हरहु कलेस बिकार॥",
        translation: {
          [Language.EN]: "Knowing myself to be devoid of wisdom, I meditate upon you, O son of Wind. Divine Lord, please give me strength, intelligence, and wisdom, and cure all my miseries and flaws.",
          [Language.HI]: "हे पवनपुत्र! मैं स्वयं को बुद्धिशून्य मानकर आपका स्मरण करता हूँ। मुझे शारीरिक-मानसिक बल, कुशाग्र बुद्धि और विद्या प्रदान करें तथा मेरे सभी दुखों और विकारों का नाश करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which language was used by Goswami Tulsidas to compose Hanuman Chalisa?", [Language.HI]: "तुलसीदास जी ने हनुमान चालीसा की रचना किस मधुर लोक भाषा में की थी?" },
          options: {
            [Language.EN]: ["Sanskrit", "Pali", "Awadhi", "English"],
            [Language.HI]: ["संस्कृत", "पाली", "अवधी (Awadhi)", "अंग्रेजी"]
          },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does 'Sankat Se Hanuman Chudave' mean practically?", [Language.HI]: "'संकट से हनुमान छुड़ावै' का क्या अर्थ है?" },
      answer: { [Language.EN]: "Meditating on supreme strength aligns our inner system to overcome difficult survival challenges.", [Language.HI]: "सच्चे साहस और बल का ध्यान करने से हमारा अंतर्मन बड़ी से बड़ी समस्याओं का डटकर सामना करने लायक बन जाता है।" }
    }
  },
  {
    id: 15,
    title: { [Language.EN]: "Lesson 15: Selected Mantras from Vishnu Sahasranama", [Language.HI]: "पाठ 15: विष्णु सहस्रनाम से चयनित मंत्र" },
    duration: "2 Hours",
    objectives: {
      [Language.EN]: ["Understand 'Shantakaram Bhujagashayanam'", "Learn why supreme peace is represented as sleeping on a serpent bed", "Balance our internal rajasic active waves into absolute stillness"],
      [Language.HI]: ["'शान्ताकारं भुजगशयनं' मंत्र का अद्भुत गायन सीखें", "विषैले साँपों (काल) के ऊपर लेट कर भी शांत रहने के प्रतीक का अर्थ जानें", "मन की बेचैनी और चंचलता को परम शांति की अवस्था में बदलना सीखें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Completing Part 2 of the course, we study the sublime visualization of peaceful cosmos: Vishnu sleeping quietly on the Shesha Serpent. How to stay serene when surrounded by life's stress?",
          [Language.HI]: "भाग 2 के समापन पर आज हम शांति के परम प्रतीक श्लोक 'शान्ताकारं भुजगशयनं' का अर्थ सीखेंगे कि अशांत परिस्थितियों में भी शांत कैसे रहें।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Ethereal flute, slow meditative ocean waves background",
      visuals: "Deep blue and cosmic purple visuals of infinite oceans with stars glittering",
      cta: "Meditate on Shantakaram for 5 minutes of stillness",
      imagePrompt: "Cosmic blue ocean, sparkling galaxies, radiant peaceful deity reclining on infinite energy waves, glowing golden stars."
    },
    overlayText: ["शान्ताकारं भुजगशयनं", "Serenity Amidst Chaos", "Vishnu Cosmic Form"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the serpent bed (Bhujagashayana) symbolize?", [Language.HI]: "भयानक साँपों की शय्या (भुजगशयनं) पर लेटने का प्रतीक क्या दर्शाता है?" },
        options: {
          [Language.EN]: ["Fear and dangers of material world, handled calmly", "Slavery", "Anger issues", "None of the above"],
          [Language.HI]: ["संसार की भयानकता और काल चक्र के बीच भी अविचलित रहकर शांत रहना", "गुलामी", "तीव्र क्रोध", "उपरोक्त में से कोई नहीं"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["'Shantakaram' means He who is of pristine serene form regardless of time.", "Serpent bed represents time and toxic material vibrations, showing that master dominates physical elements with high peace.", "Vishnu is defined as Lord of Universe (Lokanatha), accessed inside our own heart space."],
        [Language.HI]: ["'शान्ताकारं' का अर्थ है - जिनका स्वरूप परम और असीम शांति का साक्षात सागर है।", "साँपों की शय्या दर्शाती है कि जीवन के विष और कालचक्र के ऊपर नियंत्रण रखकर शांत कैसे रहा जाता है।", "वह देव नीलकमल के समान कोमल और सुंदर हैं, जो सभी लोकों के स्वामी (लोकनाथ) हैं।"]
      },
      keyTerms: [
        { term: "Padmanabham (पद्मनाभम्)", meaning: { [Language.EN]: "With a lotus rising from the navel, representing point of creations.", [Language.HI]: "जिनकी नाभि से सृष्टि का सृजक कमल उत्पन्न हुआ हो।" } },
        { term: "Viswadharam (विश्वाधारम्)", meaning: { [Language.EN]: "The ultimate pillar supporting entire universes structures.", [Language.HI]: "जो समस्त निखिल ब्रह्मांड और भूगोल के परम आधार हैं।" } }
      ],
      shloka: {
        original: "शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं\nविश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम्।\nलक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं\nवन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम्॥",
        translation: {
          [Language.EN]: "Salutations to Lord Vishnu, of serene form, sleeping on serpent mattress, navel lotus holder, pillar of worlds, blue like clouds, reached by yogis in meditation, destroyer of worldly fear.",
          [Language.HI]: "शान्त स्वरूप, सर्प-शय्या पर शयन करने वाले, जिनकी नाभी में कमल है, जो देवों के स्वामी हैं, जो पूरे ब्रह्मांड का आधार हैं, बादलों के रंग वाले, योगियों द्वारा ध्यानगम्य, संसार के भय को हरने वाले भगवान विष्णु को नमस्कार है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "How is Lord Vishnu's eyes described in this sacred verse?", [Language.HI]: "इस श्लोक में भगवान विष्णु के पावन नेत्रों की तुलना किससे की गई है?" },
          options: {
            [Language.EN]: ["To Lotus petals (Kamalanayanam)", "To red fire", "To bright gems", "To clouds"],
            [Language.HI]: ["कमल के नाजुक पत्तों से (कमलनयनं)", "तीखी आग से", "चमकती मणियों से", "काले बादलों से"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does Bhavabhayahara mean?", [Language.HI]: "भगभयहरं (Bhavabhayahara) का क्या अर्थ है?" },
      answer: { [Language.EN]: "The remover of the fear of worldly existence, life, death and rebirth.", [Language.HI]: "वह शक्ति जो जन्म-मरण और संसार के अनचाहे बंधनों के भय को जड़ से उखाड़ देती है।" }
    }
  },

  // --- PART 3 ---
  {
    id: 16,
    title: { [Language.EN]: "Lesson 16: Sandhya Vandan Mantra", [Language.HI]: "पाठ 16: संध्या वंदन मंत्र" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Recognize transition times (Sandhi Kala): dawn and twilight", "Learn purification mantras using water (Marjana Chants)", "Establish a mental balance during the daily sunset hour"],
      [Language.HI]: ["दिन के संधिकाल (सूर्योदय और सूर्यास्त) के महत्व को जानें", "जल प्रोक्षण के शुद्धि मंत्र (मार्जन मंत्र) सीखें", "शाम ढलते समय मन को विचारों से शांत रखने का अभ्यास करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Part 3: Special Occasions. Today we study Sandhya Vandan, the practice of meditating on transition times. When day meets night, nature becomes intensely still: perfect for chanting.",
          [Language.HI]: "पवित्र भाग 3 में आपका स्वागत है। आज हम संधिकाल अर्थात संध्या वंदन के मूल मंत्र और उसकी वैज्ञानिक जल-शुद्धि क्रिया का विधान सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Extremely quiet classical flute",
      visuals: "A pink-orange sky at sunset reflecting in a copper vessel filled with Ganges water",
      cta: "Sprinkle clean water on face while repeating the purification mantra",
      imagePrompt: "Peaceful river ghat during orange sunset, copper vessel, floating ghee diyas, calm twilight vibes."
    },
    overlayText: ["संध्या वंदन", "Sandhi Time Twilight", "Purification by Water"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is 'Sandhi Kala' in traditional terminology?", [Language.HI]: "वैदिक विज्ञान में 'संधिकाल' का क्या महत्व है?" },
        options: {
          [Language.EN]: ["Midnight", "The junction point where two time frames meet (e.g., day and night)", "A sunny afternoon", "Early breakfast hour"],
          [Language.HI]: ["पूरी आधी रात", "दो समयों के मिलन का बिंदु जैसे सुबह या शाम का समय (Junction of day & night)", "तेज धूप वाली दोपहर", "सुबह का नाश्ता"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Sandhyavandanam is performed three times a day: dawn, noon, and sunset.", "Sprinkling water on sensory organs (Marjana) bio-electrically refreshes the nervous centers.", "Twilight hours correspond to increased theta waves activity naturally in our atmosphere."],
        [Language.HI]: ["संध्यावंदन दिन में ३ मुख्य समय किया जाता है: उदयकाल, दोपहर अभिजीत मुहूर्त और सूर्यास्त काल।", "जल अभिमंत्रित कर मुख और नेत्रों पर छिड़कना हमारे संवेदी तंत्रिकाओं को ताजा कर देता है।", "इस संधिकाल में हमारा बायां और दायां मस्तिष्क संतुलित होकर गहरी शांति में प्रवेश करता है।"]
      },
      keyTerms: [
        { term: "Sandhya (संध्या)", meaning: { [Language.EN]: "The holy junction point of light and darkness.", [Language.HI]: "दो कालों या प्रकाश-अंधकार के मिलन का संधि समय।" } },
        { term: "Marjana (मार्जन)", meaning: { [Language.EN]: "Purifying oneself by systematically sprinkling drops of water.", [Language.HI]: "पवित्र जल की बूंदों से स्वयं को अभिषिक्त करना।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Chanting during transition timings is said to balance which physical energy flow?", [Language.HI]: "संधिकाल में जप करने से शरीर की कौन सी नाड़ी स्वतः सक्रिय होने लगती है?" },
          options: {
            [Language.EN]: ["Sushumna (central energy channel)", "Left nostril only", "Right nostril only", "None"],
            [Language.HI]: ["सुषुम्ना नाड़ी (Sushumna Nadi)", "केवल बाईं नाड़ी", "केवल दाईं नाड़ी", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why do we use water in Sandhya rituals?", [Language.HI]: "संध्या अनुष्ठानों में जल का प्रयोग क्यों करते हैं?" },
      answer: { [Language.EN]: "Water acts as a natural memory carrier and energy conductor, grounding electrical charges from our head space.", [Language.HI]: "जल सकारात्मक ऊर्जा और संकल्प को संवाहित करने तथा शरीर की अतिरिक्त ऊष्मा को शांत करने का माध्यम है।" }
    }
  },
  {
    id: 17,
    title: { [Language.EN]: "Lesson 17: Agnihotra Mantra", [Language.HI]: "पाठ 17: Agnihotra Mantra" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Learn baseline Agnihotra fire offerings mantras", "Understand purification of air ecology through medicinal smoke", "Discover how Agnihotra matches solar sunrise vibrations"],
      [Language.HI]: ["अग्निहोत्र (दैनिक छोटा हवन) के छोटे मंत्रों का सही पाठ सीखें", "औषधीय धुएँ से घर के वातावरण और वायु शुद्धि का विज्ञान जानें", "सूर्योदय के समय अग्नि ऊर्जा और सौर रश्मियों के सामंजस्य को समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 17 teaches Agnihotra. By offering cow ghee and brown rice grains to fire during dawn, we send healing elements into our domestic air ecosystem.",
          [Language.HI]: "पाठ 17 में आपका स्वागत है। आज हम अग्निहोत्र यज्ञ के कल्याणकारी मंत्र और तांबे के पिरामिड में आहुति देने की वैज्ञानिक प्रणाली पर चर्चा करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Soft sound of crackling fire, gentle drone",
      visuals: "A miniature copper pyramid fire with a tiny smoke spiral rising into sunbeams",
      cta: "Light a small camphor piece and practice 'Suryaya Swaha'",
      imagePrompt: "Sacred copper pyramid vessel with clean crackling fire, morning sunbeams, peaceful herbal smoke rising."
    },
    overlayText: ["अग्निहोत्र मंत्र", "Ecological Purifications", "Suryaya Swaha Offering"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "To whom is the morning Agnihotra offering primarily dedicated?", [Language.HI]: "प्रातःकाल का अग्निहोत्र मुख्य रूप से किस ऊर्जा केंद्र को समर्पित होता है?" },
        options: {
          [Language.EN]: ["The Moon", "The Sun (Suryaya) and Prajapati", "Oceans", "Mountain ranges"],
          [Language.HI]: ["चंद्रमा देव", "सूर्य देव (Suryaya) और प्रजापति", "महासागर", "पर्वत शृंखलाएं"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Agnihotra aligns exactly with the sound wave patterns generated at the edge of sunrise.", "Medicinal smoke from pure cow ghee and rice purifies dust particles, clearing bacteria/odor.", "Swaha means 'I surrender this ego offering to the greater divine fire'."],
        [Language.HI]: ["अग्निहोत्र सूर्योदय की पहली किरण उठने के सटीक समय कम्पन आयामों के साथ किया जाता है।", "देशी गाय के घी और अक्षत (चावल) की आहुति का धुआं हवा से रोगाणुओं का नाश करता है।", "'स्वाहा' का दार्शनिक अर्थ है - 'मैंने राष्ट्र या देवत्व की वेदी पर अपना स्वार्थ समर्पित किया।'"]
      },
      keyTerms: [
        { term: "Swaha (स्वाहा)", meaning: { [Language.EN]: "Sacred word uttered when throwing materials into holy fire.", [Language.HI]: "वह शब्द जो आहुति डालते समय समर्पण भाव से बोला जाता है।" } },
        { term: "Agnihotra (अग्निहोत्र)", meaning: { [Language.EN]: "The daily micro-sacrificial fire ceremony performed at sunrise/sunset.", [Language.HI]: "सूर्योदय और सूर्यास्त पर घर में की जाने वाली संक्षिप्त यज्ञ आहुति।" } }
      ],
      shloka: {
        original: "सूर्याय स्वाहा, सूर्याय इदं न मम।\nप्रजापतये स्वाहा, प्रजापतये इदं न मम॥",
        translation: {
          [Language.EN]: "To the Sun I offer this incense, this is not mine. To the Creator Prajapati I offer this, this is not mine.",
          [Language.HI]: "तेजस्वी सूर्य देव के लिए यह आहुति है, यह मेरा नहीं है (त्याग भाव)। संपूर्ण सृष्टि के स्वामी प्रजापति के लिए यह आहुति है, यह मेरा नहीं है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What sacred metal pot is ideal for conducting Agnihotra due to thermal conductivity?", [Language.HI]: "तापीय तरंगों के प्रसार के लिए अग्निहोत्र का पात्र किस धातु का होना श्रेष्ठ माना गया है?" },
          options: {
            [Language.EN]: ["Iron", "Plastic", "Copper (Copper)", "Aluminum"],
            [Language.HI]: ["लोहा", "प्लास्टिक", "तांबा (Copper)", "एल्युमिनियम"]
          },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the meaning of 'Idam Na Mama'?", [Language.HI]: "'इदं न मम' का क्या दार्शनिक अर्थ है?" },
      answer: { [Language.EN]: "'This belongs to the cosmos, not to my limited ego.' It develops selfless sharing.", [Language.HI]: "'यह सृष्टि का है, मेरे सीमित अहंकार का नहीं।' यह जीव में परोपकार की भावना विकसित करता है।" }
    }
  },
  {
    id: 18,
    title: { [Language.EN]: "Lesson 18: Pitru Tarpan Mantra", [Language.HI]: "पाठ 18: Pitru Tarpan Mantra" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Learn mantras honoring our ancestors", "Understand how biological and genetic lineage is respected", "Connect daily water offerings with lineage remembrance"],
      [Language.HI]: ["पूर्वजों और पितरों के प्रति सम्मान के मंत्रों का पाठ सीखें", "वंशानुगत और आनुवंशिक पूर्वजों (D.N.A Lineage) के प्रति आभार व्यक्त करने का महत्व जानें", "नियमित जल अर्पण (तर्पण) क्रिया की मर्यादा समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 18 covers Tarpan. Chanting our lineage names reminds us of our ancestral roots and debt. We inherit our blood and bones from them; this is a prayer of eternal gratitude.",
          [Language.HI]: "पाठ 18 में आपका स्वागत है। आज हम हमारे पूर्वजों के प्रति दिव्य कृतज्ञता व्यक्त करने वाले तर्पण मंत्रों का पाठ करना सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Deep sober string notes, emotional quiet atmosphere",
      visuals: "Slowly pouring water from palms touching tips with sesame seeds (Tila) falling into a grass leaf",
      cta: "Offer a cup of clear water to sun while thinking of passed loved ones",
      imagePrompt: "Pouring holy water from joined palms with dark sesame seeds, river banks background, solemn ritual glow."
    },
    overlayText: ["पितृ शांति", "Ancestral DNA Gratitude", "Tarpan Water Chants"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What substance is mixed with water for ancestor offerings?", [Language.HI]: "पितरों के तर्पण अनुष्ठान में जल के साथ मुख्य रूप से क्या मिलाया जाता है?" },
        options: {
          [Language.EN]: ["Milk and Black Sesame seeds (Tila)", "Spices", "Fruits mix", "Chemical food coloring"],
          [Language.HI]: ["पवित्र जल और काले तिल (Black Sesame)", "मसाले", "फलों का रस", "रंग"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Pitru Tarpan honors our biological roots: parents, grandparents, and ancestors.", "Sanskrit formulas call for cooling water peace (Tripti) to alleviate lineage suffering.", "Remembering past teachers and guardians saves us from ego inflation."],
        [Language.HI]: ["तर्पण हमें हमारे जैविक इतिहास और माता-पिता के ऋण (पितृ ऋण) का बोध कराता है।", "जल चढ़ाने के मंत्र पूर्वजों की चेतना की तृप्ति और आत्मिक तृप्ति (Tripti) को दर्शाते हैं।", "अपने पूर्वजों के संघर्षों का स्मरण करने से हमारे मन में विनम्रता पैदा होती है।"]
      },
      keyTerms: [
        { term: "Tarpan (तर्पण)", meaning: { [Language.EN]: "To satisfy or satisfy with cooling water.", [Language.HI]: "जल अर्पण कर पूर्वजों को तृप्त व शांत करना।" } },
        { term: "Pitru (पितृ)", meaning: { [Language.EN]: "Deceased dynamic parents and blood ancestors.", [Language.HI]: "दिवंगत माता-पिता एवं वंश श्रृंखला के पूर्वज।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What does acknowledging family history help scientifically?", [Language.HI]: "पूर्वजों का स्मरण हमें वैज्ञानिक रूप से किस तरह मजबूत बनाता है?" },
          options: {
            [Language.EN]: ["Gives sense of belonging and biological grounding", "Decreases height", "Provides gold coins", "None of these"],
            [Language.HI]: ["पारिवारिक जुड़ाव और जैविक जड़ें मजबूत महसूस कराता है", "लंबाई कम करता है", "मूर्तियां देता है", "इनमें से कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What value lies inside Ancestral prayers?", [Language.HI]: "पितृ पूजा के पीछे कौन सा मुख्य नैतिक मूल्य है?" },
      answer: { [Language.EN]: "Gratitude! Realizing that my biological body lies on the sacrifices of hundreds of past generations.", [Language.HI]: "कृतज्ञता! यह अहसास कि मेरा यह शरीर सैकड़ों पीढ़ियों के कठिन संघर्षों और त्याग का परिणाम है।" }
    }
  },
  {
    id: 19,
    title: { [Language.EN]: "Lesson 19: Vivah & Griha Pravesh Mantra", [Language.HI]: "पाठ 19: विवाह और गृह प्रवेश मंत्र" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Learn primary mantras for uniting energies during marriages", "Master housewarming blessing prayers (Griha Pravesha)", "Channel peace and stability inside brick and cement structures"],
      [Language.HI]: ["विवाह बंधन के दौरान दो आत्माओं के मिलन के मुख्य मंत्र सीखें", "गृह प्रवेश या नए घर निर्माण के समय मंगल पाठ करना सीखें", "घर के कमरों में शांति और सकारात्मक ऊर्जा का संचरण कैसे करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Today we learn how mantras mark milestones: marrying a partner or stepping into a new home. These formulas align structural and relational parameters with celestial joy.",
          [Language.HI]: "पाठ 19 में आपका स्वागत है। आज हम गृह प्रवेश और विवाह जैसे पावन अवसरों पर उच्चारित होने वाले मांगलिक मंत्रों का अर्थ और शुद्ध गायन सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Auspicious shehnai melody, happy temple music",
      visuals: "A visual showing a traditional terracotta oil lamp lighted on a wooden door decorated with mango leaves",
      cta: "Practice the peace entry mantra at your door",
      imagePrompt: "Terracotta house doorway, beautiful patterns, fresh green mango leaves (Toran), warm marigold garland."
    },
    overlayText: ["गृह प्रवेश", "Marriage Energy Unification", "Mangala Chants auspiciousness"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What auspicious leaves are typically hung at doors in Sanskrit prayers setups?", [Language.HI]: "मांगलिक उत्सव के समय मुख्य द्वार पर किस पावन वृक्ष के पत्तों का बंदनवार (तोरण) लगाया जाता है?" },
        options: {
          [Language.EN]: ["Cactus leaves", "Mango or Ashoka leaves", "Pine needles", "None"],
          [Language.HI]: ["कैक्टस के कांटे", "आम या अशोक के पत्ते (Mango/Ashoka)", "चीड़ के पत्ते", "कोई नहीं"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Griha Pravesha mantras ask Vastupurusha (space consciousness) to bless rooms with abundance.", "Marriage mantras like 'Saptapadi' bind hearts under vow of cosmic truth.", "Using positive sounds cleanses negative emotional residue from building walls."],
        [Language.HI]: ["गृह प्रवेश के मंत्र 'वास्तुपुरुष' (स्थान चेतना) से सुख, संतोष और अन्न की संपन्नता मांगते हैं।", "विवाह में 'सप्तपदी' के मंत्र दो प्राणियों के हृदय को धर्म और प्रेम के अटूट धागे में बांधते हैं।", "मधुर मांगलिक मंत्र न्यूटन के नियमों की तरह नवनिर्मित दीवारों की कंक्रीट तरंगों को शांत करते हैं।"]
      },
      keyTerms: [
        { term: "Mangalam (मंगलम्)", meaning: { [Language.EN]: "That which is auspicious, bringing ultimate structural wellness.", [Language.HI]: "जो कल्याणकारी हो और जीवन की मंगलमय यात्रा का प्रतीक हो।" } },
        { term: "Griha (गृह)", meaning: { [Language.EN]: "A home or space serving as shelter for soul.", [Language.HI]: "घर, जो केवल ईंट-पत्थर का ढांचा नहीं वरन आत्मा का पावन मंदिर है।" } }
      ],
      shloka: {
        original: "ॐ स्वस्ति न इंद्रो वृद्धश्रवाः स्वस्ति नः पूषा विश्ववेदाः।\nस्वस्ति नस्तार्क्ष्यो अरिष्टनेमिः स्वस्ति नो बृहस्पतिर्दधातु॥",
        translation: {
          [Language.EN]: "May Indra of great glory bless us; may the sun God endow us with wisdom; may celestial protector protect us.",
          [Language.HI]: "महान कीर्ति वाले देवराज इंद्र हमारा कल्याण करें, ज्ञान के देवता सूर्यदेव हमारा भला करें और देवगुरु बृहस्पति हमारी रक्षा करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which coordinate consciousness is addressed in house consecration rituals?", [Language.HI]: "भवन निर्माण और गृह प्रवेश के समय किस भौगोलिक चेतना (दिशाओं के स्वामी) की शांति की जाती है?" },
          options: {
            [Language.EN]: ["Vastu Purusha", "Marine animals", "Wind gods only", "None of these"],
            [Language.HI]: ["वास्तु पुरुष (Vastu Purusha)", "जलीय जीव", "केवल वायु देव", "इनमें से कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    focusId: "griha-pravesh-lesson", // custom id
    flashcard: {
      question: { [Language.EN]: "What is the key target of house-entry rituals?", [Language.HI]: "गृह प्रवेश अनुष्ठान का मुख्य लक्ष्य क्या है?" },
      answer: { [Language.EN]: "To clear stagnant geological currents and infuse rooms with vibrant light and healthy energy.", [Language.HI]: "स्थान के पुराने तनाव या नकारात्मक ऊर्जा को हटाकर वहां शुभ और जीवंत तरंगों को स्थापित करना।" }
    }
  },
  {
    id: 20,
    title: { [Language.EN]: "Lesson 20: Special Festival Mantras", [Language.HI]: "पाठ 20: त्योहारों के विशेष मंत्र" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Explore dynamic chants for Deepavali and Holi", "Understand spiritual symbolism of oil lamps and fires", "Sync festive days with high-vibrational collective mental thoughts"],
      [Language.HI]: ["दीपावली और होली जैसे मुख्य पर्वों के विशेष मंत्र सीखें", "दीप प्रज्वलन और यज्ञ की अग्नि के दार्शनिक अर्थ को जानें", "त्योहारों को केवल मनोरंजन की बजाय उच्च आध्यात्मिक चेतना से जोड़ें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Finalizing Part 3, we look at festival invocations: lighting lamps on Diwali or burning old baggage on Holi. Every festival carries a specific sound code of transformation.",
          [Language.HI]: "भाग 3 के अंतिम पाठ में हम त्योहारों के मन्त्र सीखेंगे। कैसे दीपावली का 'दिप-ज्योति' मंत्र अज्ञान के अंधकार को काटता है, आइए देखें।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Sweet devotional singing with flute and bells",
      visuals: "A circle of small oil lamps casting golden trembling glow on Devanagari Sanskrit letters",
      cta: "Light a small candle or lamp while chanting the light prayer",
      imagePrompt: "Row of traditional clay lamps (Diyas), glowing warm saffron sparks, holy background, spiritual festivals."
    },
    overlayText: ["तमसो मा ज्योतिर्गमय", "Inner Victory over Dark", "Festival Deepavali Light Chants"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the classic prayer asks to take us to from darkness (Tamas)?", [Language.HI]: "'तमसो मा ज्योतिर्गमय' मंत्र हमें अंधकार से किसकी ओ़र ले जाने की याचना करता है?" },
        options: {
          [Language.EN]: ["Sleep", "Light or Wisdom (Jyotir)", "Silence only", "Material gold"],
          [Language.HI]: ["गहरी नींद", "दिव्य प्रकाश या ज्ञान (Jyotir)", "केवल मौन", "सोने का सिक्का"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Diwali prayers focus on letting inner lamp of self-knowledge (Atma Jyoti) burn.", "Holi rituals symbolize burning ego (Asuric tendencies) to welcome dynamic spring purity.", "Festivals celebrate universal expansion rhythms aligning cosmic seasons."],
        [Language.HI]: ["दीपावली का मूल संदेश है हमारे भीतर की आत्म-ज्योति को जलाना ताकि अज्ञानता का नाश हो।", "होली का मुख्य पहलू है अपने भीतर के अहंकार और ईर्ष्या रूपी असुर का दहन करना।", "यह पावन त्योहार ऋतुओं के मौसमी बदलाव के साथ हमारे मन को भी प्रफुल्लित और सक्रिय बनाते हैं।"]
      },
      keyTerms: [
        { term: "Tamas (तमस)", meaning: { [Language.EN]: "Darkness, ignorance, or lazy mental status.", [Language.HI]: "अंधकार, अज्ञानता या बुद्धि का अंधापन।" } },
        { term: "Jyoti (ज्योति)", meaning: { [Language.EN]: "Light, burning flame of pure conscious wisdom.", [Language.HI]: "ईश्वरीय प्रकाश या जागृत विवेक का अमर दीया।" } }
      ],
      shloka: {
        original: "ॐ असतो मा सद्गमय तमसो मा ज्योतिर्गमय।\nमृत्योर्मा अमृतं गमय ॐ शान्तिः शान्तिः शान्तिः॥",
        translation: {
          [Language.EN]: "Lead me from false to truth, lead me from dark of ignorance to light of intelligence, lead me from mortality to spiritual eternity.",
          [Language.HI]: "हे ईश्वर! मुझे असत्य से सत्य की ओर ले जाओ, अज्ञान के अंधकार से ज्ञान के प्रकाश की ओर ले जाओ और मृत्यु के भय से अमरत्व की ओर ले जाओ।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which classic spiritual Upanishadic line prays for moving towards immortality?", [Language.HI]: "किस पावन उपनिषदिक मंत्र में मृत्यु से अमरता की ओर ले जाने की प्रार्थना की गई है?" },
          options: {
            [Language.EN]: ["Mrityorma Amritam Gamaya", "Asato Ma Sadgamaya", "Tamaso Ma Jyotirgamaya", "None"],
            [Language.HI]: ["मृत्योर्मा अमृतं गमय (Mrityorma Amritam)", "असतो मा सद्गमय", "तमसो मा ज्योतिर्गमय", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is 'Atma Jyoti'?", [Language.HI]: "'आत्मज्योति' का क्या अर्थ है?" },
      answer: { [Language.EN]: "The ultimate eternal light of inner soul that never goes out and requires no physical fuel.", [Language.HI]: "मन की वह जागृत आंतरिक शक्ति जो हमेशा सत्य का मार्ग दिखाती है और बाहरी ईंधन की मोहताज नहीं है।" }
    }
  },

  // --- PART 4 ---
  {
    id: 21,
    title: { [Language.EN]: "Lesson 21: Usage of Japamala", [Language.HI]: "पाठ 21: जपमाला का प्रयोग" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Understand structural composition of a Japamala (108 beads + 1 Meru)", "Learn correct finger posture (excluding index finger)", "Discover biological reasons behind rolling beads to calm thoughts"],
      [Language.HI]: ["जपमाला की शास्त्रीय पहचान (१०८ मनके + १ सुमेरु) समझें", "माला फेरने की सही मुद्रा (तर्जनी उंगली का त्याग) सीखें", "मनकों को थामने से दिल की धड़कन और श्वास शांत होने का वैज्ञानिक कारण जानें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Part 4: Practice and Sadhana! Today we learn about the basic tool of a chanter: the Japamala. Why does it contain 108 beads? How does avoid index finger touch?",
          [Language.HI]: "पवित्र अभ्यास भाग 4 में आपका स्वागत है। आज हम मंत्रोच्चार के सबसे बुनियादी सहायक साधन 'जपमाला' का गहरा विज्ञान सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Minimal slow ambient drone",
      visuals: "A close-up of fingers rolling dark rudraksha beads precisely, showing index finger held outside",
      cta: "Hold a rosary and count 10 slow beads focused on breathing",
      imagePrompt: "Sandalwood Japamala resting on ancient scriptures, soft natural morning shadow, serene yoga temple."
    },
    overlayText: ["१०८ मनके (108 Beads)", "Sumeru Mountain Bead", "No Index Finger Touch"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Why is the index finger kept away from touching the beads during Japa?", [Language.HI]: "जाप करते समय तर्जनी (Index) उंगली को माला के मनकों से क्यों दूर रखा जाता है?" },
        options: {
          [Language.EN]: ["Because it represents the personal ego (Ahamkara) which must not interfere", "It gets tired easily", "By accident", "It has no purpose"],
          [Language.HI]: ["क्योंकि यह व्यक्तिगत अहंकार (Ahamkara) को दर्शाती है जिसका जप में निषेध है", "यह जल्दी थक जाती है", "संयोगवश", "इसका कोई विशेष कारण नहीं है"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["The main central extra bead is called 'Sumeru' representing divine cosmic source.", "Chanting 108 times represents aligning with 12 zodiac houses and 9 solar planets (12 x 9 = 108).", "Fingertip nerve endings relate directly to coronary health which calms down through friction."],
        [Language.HI]: ["माला के मध्यवर्ती मुख्य ऊँचे दाने को 'सुमेरु' कहते हैं, जिसे लाघना नहीं चाहिए।", "१०८ की संख्या सूर्य चक्र की चाल (१२ राशियां x ९ ग्रह = १०८) के साथ भौतिक तारतम्य दर्शाती है।", "अंगूठे और उंगली का कोमल घर्षण मस्तिष्क को तुरंत शांति संदेश भेजता है जिससे धड़कन मंद होती है।"]
      },
      keyTerms: [
        { term: "Sumeru (सुमेरु)", meaning: { [Language.EN]: "The crown summit bead of a rosary, signifying divine focus.", [Language.HI]: "जपमाला का सर्वोच्च मनका जिसका दर्शन कर हम पुनः जप दिशा बदलते हैं।" } },
        { term: "Sudra (तर्जनी)", meaning: { [Language.EN]: "The index finger symbolizing target and ego.", [Language.HI]: "अंगूठे के पास वाली पहली उंगली जो आदेश या घमंड को दिखाती है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What total number of beads constitutes a standard sacred Hindu Japamala?", [Language.HI]: "एक पारंपरिक प्रामाणिक जपमाला में कुल कितने मनके (दाने) होते हैं?" },
          options: {
            [Language.EN]: ["50", "100", "108", "1000"],
            [Language.HI]: ["५०", "१००", "१०८ (108)", "१०००"]
          },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the role of Sumeru bead?", [Language.HI]: "सुमेरु मनके की क्या भूमिका है?" },
      answer: { [Language.EN]: "It serves as a physical alarm showing you have completed 108 repetitions, reminding you to reverse direction to save humility.", [Language.HI]: "यह एक अलार्म है जो १०८ मंत्र पूर्ण होने की सूचना देता है और अहंकार घटाने के लिए वहां से दिशा मोड़ने का नियम सिखाता।" }
    }
  },
  {
    id: 22,
    title: { [Language.EN]: "Lesson 22: Mantra Meditation Method", [Language.HI]: "पाठ 22: मंत्र ध्यान की विधि" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Learn correct seating posture: Padmasana or Sukhasana", "Align breathe cycle (Inhale, Hold, Exhale) with sound rhythm", "Clear emotional chatter by focusing on empty gaps between mantras"],
      [Language.HI]: ["ध्यान के लिए बैठने का सही मुद्रासन (पद्मासन या सुखासन) सीखें", "श्वास गति (पूरक, कुम्भक, रेचक) का मंत्र की गति के साथ तालमेल बिठाएं", "दो मंत्रों के बीच के खाली मौन क्षणों पर ध्यान टिकाना सीखें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 22. Sound is only one side of the coin; silence is the other. We will practice focusing on the tiny gap of silence after a mantra fades away.",
          [Language.HI]: "पाठ 22 में आपका स्वागत है। मन्त्र का स्वर केवल नदी की लहर की तरह है; शांत किनारा मौन है। आज हम ध्यान की गूढ़ विधि का अभ्यास करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Extremely deep ambient drone, no high pitches",
      visuals: "A breathing bubble showing inhalation expand and exhalation contract, helping viewers coordinate",
      cta: "Sit straight with spine aligned and follow the breathing cycle",
      imagePrompt: "Peaceful forest clearing, ancient roots, simple stone seat, early morning sunrays, absolute zen quiet."
    },
    overlayText: ["कुम्भक (Breath Retention)", "Silence Between Mantra Wave", "Straight Spine Alignment"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Where should our focus go when chanting a mantra repeatedly?", [Language.HI]: "सतत मंत्र जाप के दौरान हमारी चेतना का ध्यान कहां केंद्रित होना चाहिए?" },
        options: {
          [Language.EN]: ["On spelling errors of books", "On sound vibrations and silence between two repetitions", "On pending shopping tasks", "On outer noise of cars"],
          [Language.HI]: ["पुस्तकों की गलतियों पर", "ध्वनि की तरंगों और दो मंत्रों के बीच के मौन क्षणों पर (On vibration & silence)", "बाजार की सोच पर", "बाहरी गाड़ियों के शोर पर"]
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["A straight spine allows nervous impulses (Prana) to slide smoothly to the brain.", "Coordinate breathing: inhale one mantra, hold during mental chant, exhale slowly.", "The empty valley between chants is the gateway to samadhi."],
        [Language.HI]: ["रीढ़ की हड्डी सीधी रखने से प्राण ऊर्जा बिना बाधा के सुषुम्ना से होकर मस्तिष्क तक प्रवाहित होती है।", "श्वास नियंत्रण: मन में श्वास लेते समय मंत्र बोलें, रोकते समय ध्यान करें और छोड़ते समय समर्पण महसूस करें।", "दो मंत्रों के समाप्त होने और नए मंत्र के बीच का मौन ही 'समाधि' का गुप्त द्वार है।"]
      },
      keyTerms: [
        { term: "Sukhasana (सुखासन)", meaning: { [Language.EN]: "A comfortable cross-legged sitting posture for long focus.", [Language.HI]: "ध्यान के लिए बैठने की एक बहुत ही सरल और आरामदायक सुगठित मुद्रा।" } },
        { term: "Kumbhaka (कुम्भक)", meaning: { [Language.EN]: "Retaining the breath inside to stabilize cellular vibrations.", [Language.HI]: "श्वास को भीतर धारण करके फेफड़ों और मस्तिष्क को स्थिर करना।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What posture provides maximum alignment to the spinal nervous system?", [Language.HI]: "किस आसन मुद्रा में रीढ़ की सुई जैसी हड्डी बिल्कुल सीधी और तनाव मुक्त रहती है?" },
          options: {
            [Language.EN]: ["Sitting straight with balanced neck", "Sleeping sideways", "Leaning forward", "None of these"],
            [Language.HI]: ["गर्दन को संतुलन में रखकर सीधे बैठना (Sitting straight)", "करवट लेकर सोना", "आगे की ओर झुकना", "इनमें से कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why is the silent space between chants important?", [Language.HI]: "दो मंत्रों के बीच का मौन क्यों आवश्यक है?" },
      answer: { [Language.EN]: "It represents the absolute stillness of cosmic void where thoughts dissolve into pure joy.", [Language.HI]: "यह शून्य चेतना को दर्शाता है जहां मन रुक जाता है और परम आनंद प्रकट होता है।" }
    }
  },
  {
    id: 23,
    title: { [Language.EN]: "Lesson 23: Group Chanting & Its Effects", [Language.HI]: "पाठ 23: सामूहिक जप और उसका प्रभाव" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Study the resonant power of communal chanting (Satsanga)", "Analyze scientific changes under group sound waves coherence", "Balance individual social isolation with unified divine singing"],
      [Language.HI]: ["सामूहिक मंत्रोच्चार (सत्संग या कीर्तन) की विस्मयकारी शक्ति को जानें", "अध्ययन करें कि कैसे एक साथ कण्ठ मिलाने से तरंगों की ताकत बढ़ती है", "सामूहिक गायन से सामाजिक अकेलापन और अवसाद दूर करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 23 studies group sound fields. When multiple humans match their vocal cords, an acoustic dome is created that heals physical spaces instantly.",
          [Language.HI]: "पाठ 23 में आपका स्वागत है। जब कई लोग एक सुर में एक मंत्र का उच्चारण करते हैं, तो वह ध्वनि तरंगे गुणात्मक होकर वातावरण को पवित्र कर देती हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Lively kirtan backing with cymbals and handclaps, upbeat feel",
      visuals: "A warm gathering of spiritual seekers singing harmoniously around a central light",
      cta: "Join or initiate a weekly community chanting circle",
      imagePrompt: "Spiritual searchers gathering in ancient temple courtyard, warm lighting, smiling faces, playing clay drums, pure joy."
    },
    overlayText: ["सामूहिक नाद (Communal Voice)", "Acoustic Synchronization", "Stress Relief Satsang"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is traditional word for holy community chanting and wisdom exchange?", [Language.HI]: "एक साथ बैठकर ईश्वर चर्चा और गायन करने की इस परंपरा को क्या कहते हैं?" },
        options: {
          [Language.EN]: ["Satsanga", "Solo running", "Corporate meeting", "Laughter therapy"],
          [Language.HI]: ["सत्संग (Satsanga)", "अकेले दौड़ना", "व्यापारिक बैठक", "हंसी प्रतियोगिता"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Group resonance physically locks the heartbeat patterns of participants to a single pulse.", "It acts as a strong remedy for urban loneliness and social anxiety.", "Collective intent multiplies the spiritual purification of the surroundings."],
        [Language.HI]: ["सामूहिक गायन से उपस्थित सभी लोगों के हृदय स्पंदन की गति (Heart rhythm) एक समान हो जाती है।", "यह सामाजिक भय, अकेलेपन और मानसिक अवसाद को दूर करने का रामबाण उपाय है।", "सामूहिक रूप से मंत्र बोलने से वातावरण के सूक्ष्म प्रदूषण का अत्यधिक शीघ्र शमन होता है।"]
      },
      keyTerms: [
        { term: "Satsanga (सत्संग)", meaning: { [Language.EN]: "Assembling in the company of spiritual truth seekers.", [Language.HI]: "सत्य के संगी लोगों के साथ एकत्रित होकर विचार विनिमय करना।" } },
        { term: "Kirtana (कीर्तन)", meaning: { [Language.EN]: "A passionate call and response chanting often with music instruments.", [Language.HI]: "श्रद्धा युक्त सामूहिक भजन और मंत्रों का वाद्य यंत्रों के साथ सामूहिक कीर्तन।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "How does satsang impact human neuro-chemistry?", [Language.HI]: "सत्संग से मानव मस्तिष्क में कौन सा सुखद रसायन अधिक उत्सर्जित होता है?" },
          options: {
            [Language.EN]: ["Oxytocin (bonding & peace hormone)", "Toxic stress enzymes", "Anger chemicals", "None"],
            [Language.HI]: ["ऑक्सीटोसिन (Oxytocin - विश्वास का हार्मोन)", "जहरीले एंजाइम", "क्रोध उत्पन्न करने वाले तत्व", "कोई नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Does group chanting work faster?", [Language.HI]: "क्या सामूहिक जप अधिक तीव्रता से फल देता है?" },
      answer: { [Language.EN]: "Yes, because the combined sound energy prevents individual distractions and holds focus effortlessly.", [Language.HI]: "हाँ! क्योंकि सबके एक स्वर में होने से ध्यान भटकना रुक जाता है और चित्त स्वतः ही शांत हो जाता है।" }
    }
  },
  {
    id: 24,
    title: { [Language.EN]: "Lesson 24: Mantras and Positive Energy", [Language.HI]: "पाठ 24: मंत्र और सकारात्मक ऊर्जा" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Explore Masaru Emoto water experiment with sound vibrations", "Learn shielding daily thoughts from gossip and anger using mantra locks", "Build an invisible protective aura around personal workspace"],
      [Language.HI]: ["जल के कणों पर मन्त्र ध्वनि तरंगों के प्रभाव का वैज्ञानिक सत्य (डॉ. एमोटो प्रयोग) जानें", "व्यर्थ की निंदा, क्रोध और नकारात्मक विचारों को मन्त्र सुरक्षा कवच से रोकना सीखें", "अपने कार्यक्षेत्र के चारों ओर एक सुरक्षात्मक सात्विक आभा मंडल बनाना सीखें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Lesson 24 teaches us to protect our auric field. Words carry molecular weight. Sound shape water crystals; since our body is 70% water, chanting literally rebuilds our cells daily.",
          [Language.HI]: "पाठ 24 में आपका स्वागत है। आज हम समझेंगे कि मन्त्र की ऊर्जा हमारे पूरे आभामंडल को कैसे बलवान बनाती है। अवांछित विचारों से रक्षा का मार्ग जानें।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Resonant, deep, vibrating brass bowls melody",
      visuals: "A stunning close-up of beautifully symmetrical crystal ice patterns representing pure sound",
      cta: "Chant OM silently to balance the water molecules in your body",
      imagePrompt: "Stunning pristine ice water crystal pattern, geometrically perfect, glowing turquoise and golden light, high resolution."
    },
    overlayText: ["Water Memory Crystals", "Workspace Positive Shield", "Aura Protection Chants"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What percentage of our body is water, which makes sound vibration experiments extremely relevant?", [Language.HI]: "हमारे शरीर में लगभग कितने प्रतिशत जल होता है जिससे मन्त्र तरंगों का सीधा प्रभाव हम पर पड़ता है?" },
        options: {
          [Language.EN]: ["10%", "30%", "Around 70%", "95%"],
          [Language.HI]: ["१०%", "३०%", "लगभग ७० प्रतिशत (70%)", "९५%"]
        },
        answerIndex: 2
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Water molecules crystallize into beautiful shapes when exposed to loving mantras like Om.", "A daily chanting routine builds a subtle protective aura (Pranamaya Kosha).", "Negative words from others slide away without affecting your inner balance."],
        [Language.HI]: ["मन्त्रों की सुंदर तरंगों के संसर्ग में आते ही पानी के अणु आश्चर्यजनक ज्यामितीय आकृतियां बना लेते हैं।", "नियमित जाप से हमारे चारों ओर एक अभेद्य ऊर्जा क्षेत्र (प्राणमय कोष) मजबूत हो जाता है।", "औरों द्वारा बोले गए कटुवचन या गुस्सा आपके भीतर प्रवेश किए बिना बाहर ही बिखर जाते हैं।"]
      },
      keyTerms: [
        { term: "Atma-Kavach (आत्म-कवच)", meaning: { [Language.EN]: "The protective energetic shield made of pure thoughts.", [Language.HI]: "मन की सात्विक ऊर्जा से उत्पन्न सूक्ष्म सुरक्षा कवच।" } },
        { term: "Pranamaya-Kosha (प्राणमय कोष)", meaning: { [Language.EN]: "The energetic body that envelopes physical anatomy.", [Language.HI]: "हमारे भौतिक शरीर को घेरने वाला सूक्ष्म प्राणिक ऊर्जा मंडल।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "How do loving spiritual sounds scientifically alter water memory?", [Language.HI]: "वैज्ञानिक खोजों के अनुसार सात्विक ध्वनियाँ जल की आंतरिक संरचना को कैसे प्रभावित करती हैं?" },
          options: {
            [Language.EN]: ["They create harmonious symmetrical molecular crystals", "They make it boil", "They pollute it", "No impact"],
            [Language.HI]: ["वे जल के अणुओं को अत्यंत संतुलित व सुव्यवस्थित बना देती हैं (Harmonious crystals)", "वे पानी खौला देती हैं", "वे पानी गंदा करती हैं", "कोई प्रभाव नहीं"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How do I build a mental peace aura?", [Language.HI]: "मैं मानसिक शांति का सुरक्षा चक्र कैसे बनाऊं?" },
      answer: { [Language.EN]: "Chant with complete feeling first thing in the morning; visualize a golden bubble of peace protecting your heart.", [Language.HI]: "सुबह स्नान के बाद शांत चित्त होकर प्रेमपूर्वक जप करें; कल्पना करें कि दिव्य शांति का प्रकाश आपको घेरे हुए है।" }
    }
  },
  {
    id: 25,
    title: { [Language.EN]: "Lesson 25: Applying Mantras in Daily Life", [Language.HI]: "पाठ 25: दैनिक जीवन में मंत्रों का प्रयोग" },
    duration: "1.5 Hours",
    objectives: {
      [Language.EN]: ["Build a consolidated daily 15-minute sadhana checklist", "Incorporate mantras for modern eating and sleeping hygiene", "Celebrate completion of your 25 lessons journey"],
      [Language.HI]: ["एक सुव्यवस्थित १५ मिनट की दैनिक साधना कार्ययोजना बनाएं", "भोजन करने (भोजन मंत्र) और शयन के समय छोटे ध्यान नियमों को जोडें", "आज अपने २५ पाठों की सुखद यात्रा की सफलता का उत्सव मनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Congratulations, dear seeker! You have successfully reached the 25th lesson. Today we weave everything together: our morning palms sight, solar salutes, healing mantras, and silent meditations.",
          [Language.HI]: "बधाई हो, प्रिय सावक! आपने सफलतापूर्वक इस २५ अध्यायों के पावन कोर्स को पूरा कर लिया है। आज हम जीवनभर मन्त्रों को अपनी सांसों का हिस्सा बनाने का नियम सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Lively celebratory sitar and joyous classical drums, serene wind chime closure",
      visuals: "A golden traditional certificate parchment unfurling, with Sanskrit letters blessing 'Tejasvi Navadhitamastu'",
      cta: "Download your consolidated daily rituals sheet and start tomorrow",
      imagePrompt: "Beautiful glowing golden certificate scroll, Sanskrit inscriptions, lotus flowers, deep warm temple lamps, grand triumph."
    },
    overlayText: ["तेजस्वि नावधीतमस्तु (May our learning be vibrant)", "25 Lessons Completed", "Daily Ritual Sadhana Forever"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What sacred Vedic line means 'May our combined study be brilliant'?", [Language.HI]: "किस पावन वैदिक मंगलाचरण का अर्थ है 'हम दोनों का पढ़ा हुआ तेजस्वी हो'?" },
        options: {
          [Language.EN]: ["Tejasvi Navadhitamastu", "No study needed", "Tamaso Ma", "Idam Na Mama"],
          [Language.HI]: ["तेजस्वि नावधीतमस्तु (Tejasvi Navadhitamastu)", "पढ़ने की आवश्यकता नहीं", "तमसो मा", "इदं न मम"]
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Chanting is not a ritual of books: it is a practical technology of dynamic living.", "Chanting before meals (Bhojana Mantra) calms digestive stress, making nutrient absorption faster.", "May the peace we learned radiate to all beings around we encounter."],
        [Language.HI]: ["मंत्रोच्चार कोई सूखी रस्म नहीं है; यह वर्तमान जीवन को गरिमापूर्ण बनाने की व्यावहारिक तकनीक है।", "भोजन ग्रहण करने से पहले (भोजन मंत्र) बोलने से भोजन अमृत में बदल जाता है और तनाव कम होता है।", "हमारा स्वाध्याय सदैव सार्थक और तेजोमय रहे तथा संपूर्ण समाज का मंगल करें।"]
      },
      keyTerms: [
        { term: "Sadhana (साधना)", meaning: { [Language.EN]: "A disciplined ongoing practice to master self.", [Language.HI]: "अपनी इंद्रियों और मन को अनुशासित करने का दैनिक सतत प्रयास।" } },
        { term: "Swarupa (स्वरूप)", meaning: { [Language.EN]: "One's actual inner nature consisting of sat-chit-ananda (truth-consciousness-bliss).", [Language.HI]: "हमारा मूल आत्मिक अस्तित्व जो आनंद और प्रकाश से परिपूर्ण है।" } }
      ],
      shloka: {
        original: "ॐ सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै॥",
        translation: {
          [Language.EN]: "May the Divine protect us together, may He feed us together, may we work together with great energy, may our study be radiant, may we never hate each other.",
          [Language.HI]: "परमेश्वर हम दोनों (गुरु और शिष्य) की साथ-साथ रक्षा करें, हम दोनों का साथ-साथ पोषण करें, हम साथ-साथ अत्यधिक शौर्य के साथ काम करें, हमारा पढ़ा हुआ तेजोमय हो और हमारे बीच कभी विद्वेष न हो।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What is the ultimate destination of all Vedic study and sound chanting?", [Language.HI]: "सभी मंत्रों और स्वाध्याय का अंतिम गंतव्य क्या प्राप्त करना है?" },
          options: {
            [Language.EN]: ["Inner quietness, selfless service, and self-knowledge", "Fame in TV shows", "Eradicating other languages", "No goal exists"],
            [Language.HI]: ["आंतरिक शांति, परोपकार और आत्म-ज्ञान की प्राप्ति (Inner quietness & self-knowledge)", "टेलीविजन पर प्रसिद्धि", "अन्य भाषाओं को मिटाना", "कोई ध्येय नहीं है"]
          },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the secret of Mantra success?", [Language.HI]: "मंत्र सिद्धि या सफलता का गुप्त रहस्य क्या है?" },
      answer: { [Language.EN]: "Consistency and feeling! Chanting 10 minutes daily with deep feeling works much better than chanting 5 hours once a year.", [Language.HI]: "सतत नियम और भाव! वर्ष में एक बार ५ घंटे बोलने से कहीं बेहतर है प्रतिदिन शांत चित्त होकर केवल १० मिनट प्रेमपूर्वक जाप करना।" }
    }
  }
];
