import { Language } from '../types';
import { VedasLesson } from './vedasCourseData';

export const UPANISHADS_LESSONS: VedasLesson[] = [
  {
    id: 1,
    title: { [Language.EN]: "Lesson 1: Introduction to Upanishads", [Language.HI]: "पाठ 1: उपनिषदों का परिचय" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand the definition and root meaning of 'Upanishad'", "Learn about its place in Vedic literature as Vedanta", "Discover the core purpose of Upanishadic studies"],
      [Language.HI]: ["'उपनिषद' शब्द की परिभाषा और मूल अर्थ समझें", "वेदांत के रूप में वैदिक साहित्य में इसके स्थान को जानें", "उपनिषदिक अध्ययन के मुख्य उद्देश्य का पता लगाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Namaste! Welcome to Upanishadic Wisdom. The word Upanishad comes from 'Upa' (near), 'Ni' (down), and 'Sad' (sit), meaning 'sitting down near a teacher to receive sacred teachings'. They represent the peak of ancient Indian philosophy.",
          [Language.HI]: "नमस्ते! उपनिषदीय ज्ञान कोर्स में आपका स्वागत है। उपनिषद का अर्थ है 'गुरु के समीप श्रद्धापूर्वक बैठना'। यह ज्ञान हमें अज्ञानता से मुक्ति दिलाकर सत्य से परिचित कराता है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "There are 108 Upanishads preserved, but 10 major ones (Mukhya Upanishads) analyzed by great acharyas: Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, and Brihadaranyaka. They focus on spirituality.",
          [Language.HI]: "उपनिषदों की कुल संख्या 108 मानी गई है, जिनमें से 10 मुख्य उपनिषद अत्यंत महत्वपूर्ण हैं। इनमें ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य और बृहदारण्यक शामिल हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Soft divine sitar melody",
      visuals: "A small group of disciples sitting near an enlightened master in a peaceful forest ashram",
      cta: "Review Lesson 1 Notes",
      imagePrompt: "Disciples sitting with a serene Vedic guru under a large tree in an ancient Indian gurukul, peaceful forest, soft golden light."
    },
    overlayText: ["उपनिषद: समीप बैठना", "वेदांत: वेदों का अंतिम भाग", "परम सत्य की खोज"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is the literal meaning of 'Upanishad'?", [Language.HI]: "उपनिषद शब्द का शाब्दिक अर्थ क्या है?" },
        options: { 
          [Language.EN]: ["To run fast", "To sit down near a guru with devotion", "To read rituals", "To chant music"], 
          [Language.HI]: ["तेज दौड़ना", "गुरु के समीप श्रद्धापूर्वक बैठना", "यज्ञ करना", "संगीत गाना"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Upanishad literally means sitting down near a teacher.", "Upanishads represent the philosophical culmination called Vedanta.", "They explore eternal questions about who we are and the ultimate truth."],
        [Language.HI]: ["उपनिषद का शाब्दिक अर्थ गुरु के समीप बैठकर प्राप्त किया गया ज्ञान है।", "इन्हें वेदांत भी कहा जाता है क्योंकि ये वेदों के अंतिम दार्शनिक भाग हैं।", "इनमें आत्मा और ब्रह्म जैसे गहरे प्रश्नों पर व्यापक चर्चा की गई है।"]
      },
      keyTerms: [
        { term: "Upanishad (उपनिषद)", meaning: { [Language.EN]: "Sitting near a guru in devotion.", [Language.HI]: "गुरु के समीप श्रद्धापूर्वक बैठकर ज्ञान प्राप्त करना।" } }
      ],
      shloka: {
        original: "ॐ ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्।",
        translation: {
          [Language.EN]: "All this, whatever moves in this changing world, is enveloped by the Divine.",
          [Language.HI]: "इस परिवर्तनशील संसार में जो कुछ भी गतिशील है, वह सब ईश्वर द्वारा व्याप्त है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does Vedanta refer to?", [Language.HI]: "वेदांत किसे कहा जाता है?" },
          options: { [Language.EN]: [" संहिता", "ब्राह्मण", "आरण्यक", "उपनिषद"], [Language.HI]: ["संहिता", "ब्राह्मण", "आरण्यक", "उपनिषद"] },
          answer: 3
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the literal meaning of Upanishad?", [Language.HI]: "उपनिषद शब्द का अर्थ क्या है?" },
      answer: { [Language.EN]: "Sitting near a guru with devotion to receive sacred spiritual teachings.", [Language.HI]: "गुरु के समीप बैठकर श्रद्धापूर्वक गुप्त आध्यात्मिक ज्ञान प्राप्त करना।" }
    }
  },
  {
    id: 2,
    title: { [Language.EN]: "Lesson 2: Relation of Vedas and Upanishads", [Language.HI]: "पाठ 2: वेद और उपनिषदों का संबंध" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Learn how Vedas are partitioned into four areas", "Understand why Upanishads are called 'Vedanta'", "Discover the transition from rituals to higher wisdom"],
      [Language.HI]: ["जानें कि वेदों को चार क्षेत्रों में कैसे विभाजित किया गया है", "समझें कि उपनिषदों को 'वेदांत' क्यों कहा जाता है", "कर्मकांड से ब्रह्मज्ञान की ओर परिवर्तन को पहचानें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Every Veda is divided into four sections: Samhita (mantras), Brahmana (ritual explanation), Aranyaka (forest meditation), and finally Upanishads (philosophy).",
          [Language.HI]: "प्रत्येक वेद के चार व्यवस्थित भाग होते हैं: संहिता (मंत्र संग्रह), ब्राह्मण (यज्ञ विधि), आरण्यक (वन चिंतन) और उपनिषद (दार्शनिक ब्रह्मज्ञान)।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Because Upanishads are located at the very end of Vedas and represent the ultimate philosophy (anta), they are proudly called 'Vedanta'.",
          [Language.HI]: "चूंकि उपनिषद वेदों के अंतिम भाग में स्थित हैं और ज्ञान के सर्वोच्च शिखर को दर्शाते हैं, इसी कारण इन्हें 'वेदांत' पुकारा जाता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Vedic chants transition to serene flute solo",
      visuals: "A diagram showing the structure of Vedic literature scaling up to the Upanishads",
      cta: "Understand Vedas to Upanishads link",
      imagePrompt: "A golden book representing Vedas opening up into glowing rays of light, illustrating spiritual steps, digital art."
    },
    overlayText: ["वेदों के ४ भाग", "संहिता, ब्राह्मण, आरण्यक, उपनिषद", "वेदांत = वेदों का अंत"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Why are Upanishads called Vedanta?", [Language.HI]: "उपनिषदों को वेदांत क्यों कहा जाता है?" },
        options: { 
          [Language.EN]: ["Because they come at the beginning", "Because they come at the end of Vedas", "Because they teach sports", "Because they are written in English"], 
          [Language.HI]: ["क्योंकि ये वेदों की शुरुआत में आते हैं", "क्योंकि ये वेदों के अंतिम भाग (अंत) हैं", "क्योंकि ये खेल सिखाते हैं", "क्योंकि ये अंग्रेज़ी में लिखे हैं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Vedic literature flows from action (Karma) to supreme contemplation (Jnana).", "Upanishads form the Jnanakanda (wisdom segment) of the Vedas.", "Vedanta is the ultimate goal of all Vedic studies."],
        [Language.HI]: ["वैदिक साहित्य कर्मकांड (क्रिया) से ज्ञानकाण्ड (चिंतन) की ओर बहता है।", "उपनिषद वेदों के ज्ञानकाण्ड के मुख्य आधार स्तंभ हैं।", "वेदांत सभी वेदों का अंतिम ध्येय और परम ज्ञान है।"]
      },
      keyTerms: [
        { term: "Vedanta (वेदांत)", meaning: { [Language.EN]: "The end phase of Vedas; peak philosophy.", [Language.HI]: "वेदों का अंतिम हिस्सा; दार्शनिक पराकाष्ठा।" } }
      ],
      shloka: {
        original: "ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते।",
        translation: {
          [Language.EN]: "That is infinite, this is infinite; From infinity, infinity emerges.",
          [Language.HI]: "वह परब्रह्म भी पूर्ण है, और यह सृष्टि भी पूर्ण है। पूर्ण से ही पूर्ण की उत्पत्ति होती है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which part of Vedas focuses purely on philosophy?", [Language.HI]: "वेदों का कौन सा भाग केवल दर्शनशास्त्र पर केंद्रित है?" },
          options: { [Language.EN]: ["Samhita", "Brahmana", "Upanishad", "Aranyaka"], [Language.HI]: ["संहिता", "ब्राह्मण", "उपनिषद", "आरण्यक"] },
          answer: 2
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Why are Upanishads called Vedanta?", [Language.HI]: "उपनिषदों को वेदांत क्यों कहा जाता है?" },
      answer: { [Language.EN]: "They are the final part of Vedas (Veda-Anta) and contain the ultimate goal of Vedic wisdom.", [Language.HI]: "ये वेदों के अंतिम भाग (अंत) हैं और इनमें वेदों के ज्ञान की सर्वोत्तम पराकाष्ठा निहित है।" }
    }
  },
  {
    id: 3,
    title: { [Language.EN]: "Lesson 3: Tradition of Rishis", [Language.HI]: "पाठ 3: ऋषियों की परंपरा" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Learn about the Guru-Shishya dialogue tradition", "Identify key Upanishadic Rishis like Yajnavalkya and Pippalada", "Understand student qualities required in Gurukuls"],
      [Language.HI]: ["गुरु-शिष्य संवाद परंपरा के बारे में जानें", "याज्ञवल्क्य और पिप्पलाद जैसे महान ऋषियों को पहचानें", "गुरुकुलों में आवश्यक शिष्य के गुणों को समझें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Upanishadic wisdom is not dogma; it is a lively dialogue between enlightened gurus and curious, earnest students. Great sages like Yajnavalkya, Pippalada, and Uddalaka Aruni guided kings and seekers.",
          [Language.HI]: "उपनिषदों का ज्ञान कोई हठधर्मिता नहीं है, बल्कि यह प्रबुद्ध गुरुओं और जिज्ञासु शिष्यों के बीच हुआ मधुर संवाद है। आचार्य याज्ञवल्क्य, पिप्पलाद और ऋषि उद्दालक इसके प्रतीक हैं।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Famous conversations, like the young boy Nachiketa asking Lord Yama about the secret of life after death in Katha Upanishad, show the fearlessness of ancient spiritual search.",
          [Language.HI]: "कठोपनिषद में बालक नचिकेता और यमराज का सुप्रसिद्ध संवाद है, जहां बालक मृत्यु के पार छिपे रहस्यमय सच को जानने के लिए अटल रहता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Ancient harp and resonance drone",
      visuals: "disciples raising questions in dialogue, warm fireplace",
      cta: "Explore Sage Dialogues",
      imagePrompt: "Nachiketa talking to Lord Yama in a beautiful stone temple corridor, intense spiritual debate, digital painting with orange flames."
    },
    overlayText: ["ऋषि-परंपरा (Sages)", "नचिकेता और यमराज संवाद", "जिज्ञासा और सत्यप्रेम"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which Upanishad contains Yama-Nachiketa dialogue?", [Language.HI]: "यमराज और नचिकेता का संवाद किस उपनिषद में है?" },
        options: { 
          [Language.EN]: ["Isha", "Katha", "Mundaka", "Kena"], 
          [Language.HI]: ["ईश", "कठोपनिषद", "मुण्डक", "केन"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Upanishads preserve real spiritual queries and structured answers.", "Sages taught without rigid rituals, welcoming pure, honest questions.", "Famous characters include Shandilya, Satyakama Jabala, and Maitreyi."],
        [Language.HI]: ["उपनिषद वास्तविक आध्यात्मिक शंकाओं और उनके वैज्ञानिक समाधानों का संग्रह हैं।", "ऋषियों ने बिना किसी संकीर्णता के सत्यनिष्ठ और शुद्ध प्रश्नों का स्वागत किया।", "इनके प्रसिद्ध पात्रों में शांडिल्य, सत्यकाम जाबाल और विदुषी मैत्रेयी हैं।"]
      },
      keyTerms: [
        { term: "Gurukul (गुरुकुल)", meaning: { [Language.EN]: "Ancient forest academy run by a spiritual teacher.", [Language.HI]: "प्राचीन वन पाठशाला जहाँ गुरु के सानिध्य में ज्ञानार्जन होता था।" } }
      ],
      shloka: {
        original: "ॐ सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै।",
        translation: {
          [Language.EN]: "May the Divine protect us both; May He nourish us both; May we work together with great energy.",
          [Language.HI]: "परमेश्वर हम दोनों (गुरु-शिष्य) की रक्षा करें, हम दोनों का पोषण करें, और हम साथ मिलकर ऊर्जावान कार्य करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Who is the young seeker in Katha Upanishad?", [Language.HI]: "कठोपनिषद में छोटा जिज्ञासु बालक कौन था?" },
          options: { [Language.EN]: ["Satyakama", "Nachiketa", "Shwethaketu", "Uddalaka"], [Language.HI]: ["सत्यकाम", "नचिकेता", "श्वेतकेतु", "उद्दालक"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Suggest the main style of Upanishadic teaching.", [Language.HI]: "उपनिषदिक शिक्षा की मुख्य शैली क्या है?" },
      answer: { [Language.EN]: "The Guru-Shishya dialogue (Samvad) through interactive Q&As, metaphors, and allegories.", [Language.HI]: "गुरु-शिष्य के बीच संवाद (प्रश्नोत्तर शैली) जिसमें कहानियों और रूपकों का खुलकर प्रयोग किया जाता है।" }
    }
  },
  {
    id: 4,
    title: { [Language.EN]: "Lesson 4: Language and Style of Upanishads", [Language.HI]: "पाठ 4: उपनिषदों की भाषा और शैली" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand the sanskrit symbolism in Upanishads", "Analyze question-answer dialogic mechanics", "Learn how metaphors explain invisible cosmic concepts"],
      [Language.HI]: ["उपनिषदों में संस्कृत प्रतीकात्मकता को समझें", "प्रश्नोत्तर संवाद तंत्र का विश्लेषण करें", "जानें कि रूपक कैसे अदृश्य ब्रह्मांडीय सिद्धांतों की व्याख्या करते हैं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Upanishadic Sanskrit is rich with deep allegories and metaphors. Sages used everyday examples to show high spiritual truths—such as referencing salt dissolving in water to explain the unseen Brahman.",
          [Language.HI]: "उपनिषद की भाषा अत्यंत सुंदर, सघन और प्रतीकात्मक है। अमूर्त और अदृश्य सत्यों को समझाने के लिए बहुत ही सरल भौतिक उदाहरणों और रूपकों का उपयोग किया गया है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "They describe the human body as a chariot where the intellect is the driver, mind is the reins, and senses are the horses. This creative poetry sticks in the mind forever.",
          [Language.HI]: "वे मानव शरीर की तुलना एक रथ से करते हैं, जिसमें बुद्धि सारथी है, मन लगाम है, और ज्ञानेन्द्रियाँ मार्ग पर दौड़ने वाले घोड़े हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Vibrant flute and resonant bells",
      visuals: "Graphic overlay representing a royal chariot symbolizing human consciousness",
      cta: "Download Metaphors Guide",
      imagePrompt: "A beautiful golden chariot in starry cosmic space, with glowing arrows representing pure intellect and mind, high fantasy art."
    },
    overlayText: ["प्रतीकात्मक संस्कृत", "शरीर = रथ (Chariot)", "सच्चा सारथी = बुद्धि"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "In the chariot metaphor, what does the 'driver' represent?", [Language.HI]: "रथ के रूपक में, 'सारथी' किसे माना गया है?" },
        options: { 
          [Language.EN]: ["Ears", "The Intellect (Buddhi)", "Senses", "Hands"], 
          [Language.HI]: ["कान", "बुद्धि (Intellect)", "इन्द्रियाँ", "हाथ"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Upanishads use symbols like the banyan seed to represent infinity.", "Salt in water represents the omnipresent nature of Atman in all of space.", "The style is conversational, logical, yet poetic."],
        [Language.HI]: ["वटवृक्ष के अत्यंत सूक्ष्म बीज का उदाहरण देकर अनंत सत्य का बोध कराया जाता है।", "पानी में घुले नमक के समान आत्मा हर कण और चेतना में अदृश्य रूप से व्याप्त है।", "शैली हमेशा तर्कसंगत, खुली तथा अत्यधिक काव्यात्मक और सुरीली है।"]
      },
      keyTerms: [
        { term: "Rupaka (रूपक)", meaning: { [Language.EN]: "Metaphor or symbolic allegory.", [Language.HI]: "तुलनात्मक उदाहरण या दार्शनिक रूपक।" } }
      ],
      shloka: {
        original: "आत्मानं रथिनं विद्धि शरीरं रथमेव तु। बुद्धिं तु सारथिं विद्धि मनः प्रग्रहमेव च॥",
        translation: {
          [Language.EN]: "Know the Atman as the master of the chariot, and the body as the chariot. Know the intellect as the driver, and the mind as the reins.",
          [Language.HI]: "आत्मा को रथ का स्वामी और शरीर को रथ समझो। बुद्धि को सारथी मानो और मन को लगाम समझो।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does salt dissolving in water symbolize in Chhandogya?", [Language.HI]: "छान्दोग्य उपनिषद में जल में घुला नमक किसका प्रतीक है?" },
          options: { [Language.EN]: ["Wasting salt", "The omnipresent hidden Brahman", "Salty sea food", "Destruction of materials"], [Language.HI]: ["नमक की बर्बादी", "सर्वव्यापी अदृश्य ब्रह्म का", "नमकीन समुद्री भोजन का", "पदार्थों का विनाश"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does the chariot metaphor teach us?", [Language.HI]: "रथ का रूपक हमें क्या शिक्षा देता है?" },
      answer: { [Language.EN]: "The body is the chariot, intellect is driver, mind is reins, and senses are horses. The Soul is the master (Rathi) riding inside.", [Language.HI]: "शरीर रथ है, बुद्धि सारथी, मन लगाम और इन्द्रियाँ घोड़े हैं। आत्मा इस पूरे रथ का स्वामी (रथी) है।" }
    }
  },
  {
    id: 5,
    title: { [Language.EN]: "Lesson 5: Nature of Atman", [Language.HI]: "पाठ 5: आत्मा का स्वरूप" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand 'Atman' as the immortal observer within", "Differentiate between the temporary ego and everlasting soul", "Explain the Mahavakya 'Aham Brahmasmi'"],
      [Language.HI]: ["'आत्मा' को भीतर के अमर साक्षी के रूप में समझें", "अस्थायी अहंकार और शाश्वत आत्मा के बीच अंतर करें", "महावाक्य 'अहं ब्रह्मास्मि' की व्याख्या करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Who am I? Sages proclaim you are not merely the skin, brain, or feelings. You are the immutable consciousness behind them all, known as the Atman (Soul). It cannot be burned, wet, or destroyed.",
          [Language.HI]: "मैं कौन हूँ? ऋषियों का कहना है कि आप केवल यह शरीर, गुण या विचार नहीं हैं। आप वह दृष्टा हैं जो सब देखता है, जिसे हम 'आत्मा' कहते हैं। इसे अग्नि जला नहीं सकती।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The great saying (Mahavakya) 'Aham Brahmasmi' from Brihadaranyaka Upanishad declares: 'I am the Ultimate Divine Essence'. This removes all trace of weakness and fear from our hearts.",
          [Language.HI]: "वृहदारण्यक उपनिषद का महान महावाक्य है – 'अहं ब्रह्मास्मि' (मैं ही ब्रह्म हूँ)। यह बोध व्यक्ति को हर प्रकार के संकोच और भय से मुक्त कर देता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Ethereal space pads and veena pluck",
      visuals: "A drop of water falling into a pristine infinite ocean representing unity of soul with universe",
      cta: "Discover the immortal Atman within",
      imagePrompt: "A serene meditating silhouette surrounded by cosmic dust and glowing energy, peaceful universe backdrop, deep indigo colors."
    },
    overlayText: ["आत्मा: अमर दृष्टा", "अहं ब्रह्मास्मि (I am Brahman)", "अजर, अमर, अविनाशी"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is 'Atman' in Upanishads?", [Language.HI]: "उपनिषदों में 'आत्मा' क्या है?" },
        options: { 
          [Language.EN]: ["The changing mortal physical body", "The eternal infinite consciousness/observer", "Anger and temporary frustration", "A collection of organs"], 
          [Language.HI]: ["नश्वर भौतिक शरीर", "शाश्वत अनंत चेतना/साक्षी भाव", "क्रोध और क्षणिक चिड़चिड़ापन", "अंगों का समूह"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Atman is the immortal consciousness within every living being.", "Atman is independent of physical birth, decay, and sensory changes.", "Realizing Atman is the source of eternal peace and fearlessness."],
        [Language.HI]: ["आत्मा हर जीव के भीतर छिपी अमर, चेतन ज्योति है।", "शरीर के जन्म, विकास और मृत्यु से आत्मा पूरी तरह अप्रभावित रहती है।", "स्वयं को आत्मा के रूप में जानना ही सच्चे सुख और निर्भयता का एकमात्र आधार है।"]
      },
      keyTerms: [
        { term: "Atman (आत्मा)", meaning: { [Language.EN]: "The true self, divine spark within.", [Language.HI]: "सच्चा आत्मतत्व, प्रत्येक जीव का आंतरिक ईश्वरीय प्रकाश।" } }
      ],
      shloka: {
        original: "न जायते म्रियते वा विपश्चिन्नायं कुतश्चिन्न बभूव कश्चित्। अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे॥",
        translation: {
          [Language.EN]: "Atman is neither born, nor does it die; it is eternal, constant, and ancient. It is not slain when the body is slain.",
          [Language.HI]: "यह आत्मा न कभी जन्म लेती है, न मरती है। यह अजन्मा, नित्य, शाश्वत और पुरातन है। शरीर के नष्ट होने पर भी यह नष्ट नहीं होती।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which Mahavakya translates to 'I am Brahman'?", [Language.HI]: "कौन सा महावाक्य यह सिद्ध करता है कि 'मैं ब्रह्म हूँ'?" },
          options: { [Language.EN]: ["Tat Tvam Asi", "Aham Brahmasmi", "Pragnanam Brahma", "Satyamev Jayate"], [Language.HI]: ["तत्त्वमसि", "अहं ब्रह्मास्मि", "प्रज्ञानं ब्रह्म", "सत्यमेव जयते"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is Atman?", [Language.HI]: "आत्मा क्या है?" },
      answer: { [Language.EN]: "Atman is the immortal, birthless, and deathless inner viewer (conscious witness) in all beings.", [Language.HI]: "आत्मा सभी जीवों के भीतर स्थित कभी न मिटने वाला, अजन्मा और अमर साक्षी चेतन तत्व है।" }
    }
  },
  {
    id: 6,
    title: { [Language.EN]: "Lesson 6: Nature of Brahman", [Language.HI]: "पाठ 6: ब्रह्म का स्वरूप" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Explain the definition of 'Brahman' as cosmic reality", "Contrast Nirguna (formless) and Saguna (personal) Brahman", "Understand how Brahman sustains the universe"],
      [Language.HI]: ["ब्रह्मांडीय वास्तविकता के रूप में 'ब्रह्म' की परिभाषा स्पष्ट करें", "निर्गुण (निराकार) और सगुण (साकार) ब्रह्म में अंतर करें", "समझें कि ब्रह्म सृष्टि का भरण-पोषण कैसे करता है"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "If Atman is the ocean inside, Brahman is the ocean outside. Brahman is the supreme cosmic reality, the ultimate material and efficient cause of all existence. It is infinite, silent, and sublime.",
          [Language.HI]: "यदि आत्मा भीतर की चेतन सत्ता है, तो ब्रह्म बाहरी जगत की परम सत्ता है। 'ब्रह्म' का अर्थ है जो अनंत है, जो सम्पूर्ण ब्रह्मांड को ऊर्जा प्रदान करता है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Brahman has two aspects: Nirguna (attributeless, formless ground of being) and Saguna (expressed with form, attributes, and worship). Sages say they are just two viewpoints of the same single light.",
          [Language.HI]: "ब्रह्म के दो मुख्य रूप हैं: निर्गुण ब्रह्म (जिसका कोई आकार, सीमा या गुण निर्धारित नहीं है) और सगुण ब्रह्म (जो साकार रूप और दैवीय गुणों के साथ पूजा जाता है)।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Symphonic orchestration with warm flutes",
      visuals: "A transition from starry darkness to a highly luminous sunburst representing divine presence",
      cta: "Explore Saguna vs Nirguna Brahman",
      imagePrompt: "An abstract canvas depicting swirls of silver, gold, and dark sapphire, showing a cosmic eye or force of infinite creation, stellar space art."
    },
    overlayText: ["ब्रह्म = अनंत सत्ता", "निर्गुण (Formless) + सगुण (With attributes)", "सत्यं ज्ञानमनन्तं ब्रह्म"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is Nirguna Brahman?", [Language.HI]: "निर्गुण ब्रह्म का मूल अर्थ क्या है?" },
        options: { 
          [Language.EN]: ["Brahman with physical weapons", "Formless, infinite, and attribute-free divine ground", "An anger deity", "A temporary mortal human king"], 
          [Language.HI]: ["हथियारधारी देव", "बिना आकार, नाम या सीमाओं के अनंत परम सत्य", "क्रोधित देवता", "अस्थायी नश्वर मानव राजा"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Brahman is the origin, container, and final destination of all creation.", "Nirguna Brahman is the non-dual absolute beyond words.", "Saguna Brahman manifest as Ishvara, guiding the cosmos with love."],
        [Language.HI]: ["ब्रह्म ही संसार का आदिश्रोत, पालनकर्ता और अंत का लय स्थान है।", "निर्गुण ब्रह्म वाणी और कल्पना से परे शुद्ध अद्वैत सत्ता है।", "सगुण ब्रह्म ईश्वर रूप में करुणा और नियमों के साथ ब्रह्मांड का संचालन करता है।"]
      },
      keyTerms: [
        { term: "Brahman (ब्रह्म)", meaning: { [Language.EN]: "The ultimate absolute cosmic reality.", [Language.HI]: "सच्ची शाश्वत ब्रह्मांडीय सत्ता।" } }
      ],
      shloka: {
        original: "सत्यं ज्ञानमनन्तं ब्रह्म। यो वेद निहितं गुहायां परमे व्योमन्॥",
        translation: {
          [Language.EN]: "Brahman is Truth, Knowledge, and Infinity. He who knows Him hidden in the cave of the heart attains supreme bliss.",
          [Language.HI]: "ब्रह्म सत्य, ज्ञान और अनंत है। उसे जो कोई भी हृदय की गुहा में अनुभव करता है, वह परम आनंद को प्राप्त करता है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What qualities represent Nirguna Brahman?", [Language.HI]: "निर्गुण ब्रह्म की क्या विशेषता है?" },
          options: { [Language.EN]: ["Specific traits", "No Form or Quality", "Heavy physical weight", "Visible boundaries"], [Language.HI]: ["विशेष गुण", "निराकार और निर्गुणत्व", "भारी शारीरिक वजन", "दृश्यमान सीमाएं"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How are Nirguna and Saguna Brahman connected?", [Language.HI]: "निर्गुण और सगुण ब्रह्म कैसे अंतर्संबंधित हैं?" },
      answer: { [Language.EN]: "Nirguna is formless steam, while Saguna is the molded ice. Both are water — the same divine absolute.", [Language.HI]: "निर्गुण निराकार भाप की तरह है, और सगुण जमी हुई बर्फ की तरह। दोनों तत्वतः जल ही हैं — अर्थात् एक ही ईश्वर।" }
    }
  },
  {
    id: 7,
    title: { [Language.EN]: "Lesson 7: Relation of Jiva and Brahman", [Language.HI]: "पाठ 7: जीव और ब्रह्म का संबंध" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Explain the schools of Advaita, Dvaita, and Vishishtadvaita", "Compare non-dual, dual, and qualified non-dual views", "Explain the Mahavakya 'Tat Tvam Asi'"],
      [Language.HI]: ["अद्वैत, द्वैत और विशिष्टाद्वैत दर्शन को स्पष्ट करें", "एकता और भिन्नता के वैचारिक दृष्टिकोणों की तुलना करें", "महावाक्य 'तत्त्वमसि' की व्याख्या करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Are we separate from God? Sages offer different viewpoints: Adi Shankara teaches Advaita (complete non-duality—you are Brahman!), Madhvacharya teaches Dvaita (duality—the soul is a humble servant of God).",
          [Language.HI]: "क्या हम ईश्वर से अलग हैं? हमारे दर्शन में तीन मुख्य राहें हैं: आदि शंकराचार्य का अद्वैतवाद (जीव और ईश्वर पूर्णतः एक हैं!), श्री माध्वाचार्य का द्वैतवाद (जीव और ईश्वर हमेशा भिन्न हैं)।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Ramanujacharya teaches Vishishtadvaita (qualified non-duality—the soul is a distinct part within the supreme body of Brahman). The Mahavakya 'Tat Tvam Asi' from Chandogya Upanishad means 'That Thou Art'.",
          [Language.HI]: "श्री रामानुजाचार्य का विशिष्टाद्वैतवाद कहता है कि जीव ईश्वर का ही हिस्सा है। छान्दोग्य उपनिषद का महान वाक्य है – 'तत्त्वमसि' (वह तुम ही हो)।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Intense deep meditative sitar chord sequence",
      visuals: "A sunbeam passing through thick forest leaves; splitting into distinct colors yet originating from one sun",
      cta: "Explore Non-duality lessons",
      imagePrompt: "A sun shining through misty clouds in the high Himalayas, scattering pure yellow light rays, highly serene photo render."
    },
    overlayText: ["अद्वैत: शंकराचार्य (One)", "द्वैत: माध्वाचार्य (Separate)", "तत्वमसि (That Thou Art)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the Mahavakya 'Tat Tvam Asi' mean?", [Language.HI]: "'तत्त्वमसि' महावाक्य का वास्तविक अर्थ लिखिए?" },
        options: { 
          [Language.EN]: ["That is far away", "That Supreme Divine Reality is You", "Money is everything", "Do not write questions"], 
          [Language.HI]: ["वह बहुत दूर है", "वह परम दिव्य सत्ता तुम ही हो", "धन ही सब कुछ है", "प्रश्नों को मत संजोएं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Advaita states the apparent difference between Soul and God is temporary illusion.", "Dvaita maintains clear independent eternal separation for sweet devotion.", "Vishishtadvaita views everything unified yet retaining internal beautiful traits."],
        [Language.HI]: ["अद्वैत दर्शन मानता है कि जीव और ब्रह्म के बीच का अंतर केवल अज्ञान की वजह से है।", "द्वैत दर्शन के अनुसार ईश्वर मालिक है और जीव उनका शाश्वत प्रिय सेवक है।", "विशिष्टाद्वैत मानता है कि जीव परमात्मा का अभिन्न अंग होते हुए भी विशिष्ट है।"]
      },
      keyTerms: [
        { term: "Advaita (अद्वैत)", meaning: { [Language.EN]: "Non-duality; absolute oneness.", [Language.HI]: "दो न होना; जीव और ब्रह्म की पूर्ण एकता।" } }
      ],
      shloka: {
        original: "स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा तत्त्वमसि श्वेतकेतो इति।",
        translation: {
          [Language.EN]: "That which is the finest essence — this whole world has that as its soul. That is Reality. That is Atman. That Thou Art, O Shwethaketu!",
          [Language.HI]: "वह जो सबसे सूक्ष्म सार है — उसी को यह पूरा संसार आत्मा मानता है। वही परम सत्य है। वही आत्मा है। हे श्वेतकेतु, वह परम सत्य तुम ही हो!"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Who is the main proponent of Advaita philosophy?", [Language.HI]: "अद्वैत सिद्धांत के मुख्य प्रतिपादक आचार्य कौन थे?" },
          options: { [Language.EN]: ["Madhvacharya", "Adi Shankaracharya", "Ramanujacharya", "Valmiki"], [Language.HI]: ["माध्वाचार्य", "आदि शंकराचार्य", "रामानुजाचार्य", "वाल्मीकि"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What does Advaita declare?", [Language.HI]: "अद्वैत सिद्धांत क्या घोषणा करता है?" },
      answer: { [Language.EN]: "There is no difference between your deepest pure self (Atman) and the supreme cosmic ground (Brahman).", [Language.HI]: "आपके भीतर की वास्तविक शुद्ध चेतना (आत्मा) और ब्रह्मांड की परम सत्ता (ब्रह्म) में कोई मौलिक भेद नहीं है।" }
    }
  },
  {
    id: 8,
    title: { [Language.EN]: "Lesson 8: Maya and Reality", [Language.HI]: "पाठ 8: माया और वास्तविकता" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Define 'Maya' as the cosmic power of illusion", "Understand why the sensory world is called temporary", "Analyze the classic rope-and-snake metaphor"],
      [Language.HI]: ["भ्रम की ब्रह्मांडीय शक्ति के रूप में 'माया' को परिभाषित करें", "समझें कि इंद्रियगत जगत को अस्थायी क्यों कहा जाता है", "प्रसिद्ध रस्सी और सांप के रूपक का विश्लेषण करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Why do we feel separated? Sages explain through the concept of 'Maya' (the veil of illusion). Sages use the analogy of a rope (which in dim light looks like a scary snake). The fear is real, but the snake is completely imaginary.",
          [Language.HI]: "हम परमात्मा से पृथक क्यों महसूस करते हैं? ऋषियों ने इसका श्रेय 'माया' (अज्ञान/भ्रम) को दिया है। जैसे धुंधले उजाले में पड़ी एक हानिरहित रस्सी भयानक सांप जैसी दिखती है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Once you bring a bright lamp, you see it was only a rope. Similarly, once the lamp of spiritual knowledge is lit, the separate illusions of the material world dissolve, revealing only Brahman.",
          [Language.HI]: "जैसे मशाल जलाने पर पता चलता है कि वह केवल रस्सी थी, ठीक वैसे ही ज्ञान का प्रकाश होने पर यह माया रूपी संसार मिट जाता है और केवल ब्रह्म शेष रहता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Mysterious acoustic sitar and ambient chime sequences",
      visuals: "A hand lighting an oil lamp in a dark room; revealing true textures",
      cta: "Learn about Rope-Snake metaphor",
      imagePrompt: "An oil lamp (diyas) burning brightly in a darkened wooden room, golden light scattering on floorboards, highly realistic."
    },
    overlayText: ["माया = सांसारिक भ्रम (Illusion)", "रस्सी और सांप का उदाहरण", "ज्ञान की रोशनी = सत्य"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "In the rope-and-snake metaphor, what does the 'snake' represent?", [Language.HI]: "रस्सी और सांप के रूपक में, 'सांप' किसका प्रतिनिधित्व करता है?" },
        options: { 
          [Language.EN]: ["The absolute cosmic truth", "The illusion/fear created by Maya", "A real venomous animal", "None of these"], 
          [Language.HI]: ["परम सत्य का", "माया द्वारा उत्पन्न क्षणिक भ्रम/भय का", "वास्तविक जहरीला जीव", "इनमें से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Maya is the creative veil of the universe which makes one look like many.", "Maya hides the absolute Brahman and projects the mortal universe.", "Removing Maya requires intellectual light and spiritual surrender (Bhakti)."],
        [Language.HI]: ["माया ब्रह्मांड की वह रचनात्मक शक्ति है जो एक सत्य को अनेक रूपों में दिखाती है।", "यह परम सत्य को छिपाती है और परिवर्तनशील नश्वर जगत को सच दिखाती है।", "माया के परदे को हटाने के लिए विवेक की जागृति और समर्पण आवश्यक है।"]
      },
      keyTerms: [
        { term: "Maya (माया)", meaning: { [Language.EN]: "Cosmic illusion or relative projection.", [Language.HI]: "परम वास्तविकता को छिपाने वाला सांसारिक भ्रम या पर्दा।" } }
      ],
      shloka: {
        original: "भूयश्चैतेन रूपेण त्वां पश्यामि जगन्मयम्।",
        translation: {
          [Language.EN]: "Again I see Thee, O Supreme and Infinite Spirit, pervading all things and names.",
          [Language.HI]: "हे जगत के स्वामी पूर्ण परमात्मा, मैं पुनः आपको सभी रूपों और नामों में व्याप्त देख रहा हूँ।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does a rope represent in the classic metaphor?", [Language.HI]: "रस्सी-सांप के उदाहरण में रस्सी किसका प्रतीक है?" },
          options: { [Language.EN]: ["Sorrow", "Ultimate Reality", "The snake", "Danger"], [Language.HI]: ["दुःख", "वास्तविक सत्य (Reality)", "सर्प का", "खतरा"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is Maya?", [Language.HI]: "माया क्या है?" },
      answer: { [Language.EN]: "The divine cosmic illusion that makes us perceive the temporary material world as the absolute permanent truth.", [Language.HI]: "वह ईश्वरीय शक्ति जो हमें परिवर्तनशील भौतिक संसार को ही एकमात्र अंतिम सत्य समझने पर मजबूर करती है।" }
    }
  },
  {
    id: 9,
    title: { [Language.EN]: "Lesson 9: Shravana, Manana and Nididhyasana", [Language.HI]: "पाठ 9: श्रवण, मनन और निदिध्यासन" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Learn the three sequential stages of receiving truth", "Apply listening, analyzing, and meditating in life", "Understand how superficial facts become real experience"],
      [Language.HI]: ["सत्य प्राप्त करने के तीन क्रमिक चरणों को जानें", "जीवन में सुनने, विश्लेषण करने और ध्यान लगाने को लागू करें", "समझें कि कैसे सतह का ज्ञान वास्तविक अनुभव में बदलता है"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "How do we get spiritual knowledge? Sages outline three clean steps: First is Shravana (hearing the pure truths from scriptures & the teacher with complete focus).",
          [Language.HI]: "हम असली ज्ञान कैसे हासिल करें? ऋषियों ने इसकी तीन सीढ़ियां बताई हैं: पहली है 'श्रवण' (पवित्र ज्ञान को गुरु के मुख से अत्यंत शांत मन से सुनना)।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Second is Manana (contemplating, reflecting, and testing those truths logically in your own intellect). Third is Nididhyasana (deep, continuous meditation to absorb those truths directly into your heartbeat).",
          [Language.HI]: "दूसरी सीढ़ी है 'मनन' (सुने हुए विचारों पर गहराई से विचार और तर्क करना)। तीसरी सीढ़ी है 'निदिध्यासन' (उसे ध्यान के माध्यम से अपने जीवन का हिस्सा बना लेना)।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Extremely quiet ambient flute",
      visuals: "Disciples walking silently under huge forest branches, pondering deeply",
      cta: "Practice the 3 Steps",
      imagePrompt: "An ancient Indian seeker sitting alone by a calm small stream, hand on chin, thinking under willow leaves, peaceful pastel oil painting style."
    },
    overlayText: ["श्रवण (Shravana) - Listening", "मनन (Manana) - Contemplating", "निदिध्यासन (Nididhyasana) - Absorbing"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Name the first step of learning in Vedas?", [Language.HI]: "ज्ञान प्राप्ति का प्रथम चरण कौन सा है?" },
        options: { 
          [Language.EN]: ["Nididhyasana", "Shravana (Listening)", "Sleeping", "Singing songs"], 
          [Language.HI]: ["निदिध्यासन", "श्रवण (सुनना/पठन)", "सोना", "गीत गाना"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Shravana is active respectful listening without prejudice.", "Manana removes doubts by applying honest intellectual inquiry.", "Nididhyasana unites the mind with the truth, transforming character."],
        [Language.HI]: ["श्रवण का अर्थ है बिना किसी संशय के शांत चित्त से पवित्र ज्ञान सुनना।", "मनन संदेह को दूर करने के लिए विचारों का बौद्धिक और तार्किक विश्लेषण है।", "निदिध्यासन ज्ञान को आत्मसात कराने वाला सतत गहरा ध्यान है।"]
      },
      keyTerms: [
        { term: "Shravana (श्रवण)", meaning: { [Language.EN]: "Hearing or receiving Vedic truth.", [Language.HI]: "आध्यात्मिक उपदेशों को ध्यानपूर्वक सुनना।" } }
      ],
      shloka: {
        original: "श्रोतव्यः श्रुतिवाक्येभ्यो मन्तव्यश्चोपपत्तिभिः। मत्वा च सततं ध्येय एते दर्शनहेतवः॥",
        translation: {
          [Language.EN]: "The Self must be heard from Vedas, reasoned about with logic, and meditated upon continuously. These are the steps to realization.",
          [Language.HI]: "आत्मा के बारे में वेदों से सुनना चाहिए, उस पर तर्कपूर्वक मनन करना चाहिए, और सतत ध्यान लगाना चाहिए। यही साक्षात्कार के मार्ग हैं।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does Nididhyasana mean?", [Language.HI]: "निदिध्यासन का सात्विक अर्थ क्या है?" },
          options: { [Language.EN]: ["Writing exam notes", "Deep continuous meditation/internalization", "Debating with others", "Buying scriptures"], [Language.HI]: ["परीक्षा नोट्स लिखना", "गहन सतत ध्यान और आत्मसात्करण", "दूसरों से बहस करना", "ग्रंथों को खरीदना"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Can you list Shravana, Manana and Nididhyasana?", [Language.HI]: "श्रवण, मनन और निदिध्यासन को संक्षेप में बताएं?" },
      answer: { [Language.EN]: "Listening to the truth (Shravana), pondering over it (Manana), and meditating to experience it (Nididhyasana).", [Language.HI]: "सत्य को ध्यान से सुनना (श्रवण), उस पर बौद्धिक विचार करना (मनन), और उसे आत्मसात करने के लिए ध्यान करना (निदिध्यासन)।" }
    }
  },
  {
    id: 10,
    title: { [Language.EN]: "Lesson 10: Meditation and Samadhi", [Language.HI]: "पाठ 10: ध्यान और समाधि" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Discover Upanishing techniques for focus and inner space", "Understand the state of thoughtless silence (Samadhi)", "Build quiet mental habits for digital life"],
      [Language.HI]: ["एकाग्रता और आंतरिक शांति के लिए उपनिषदिक तकनीकों की खोज करें", "विचारहीन शांति (समाधि) की स्थिति को समझें", "डिजिटल जीवन के लिए शांत मानसिक आदतें बनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "How do we quiet our messy minds?Sages instruct us to sit upright and withdraw our active senses into our hearts. Meditation (Dhyana) is the steady, continuous flow of awareness toward a single focus.",
          [Language.HI]: "हम अपने अशांत चंचल मन को शांत कैसे करें? ऋषियों का कहना है कि सीधा बैठें और अपनी ज्ञानेंद्रियों को नदी की धाराओं की तरह पीछे की ओर मोड़ें।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "When the mind gets completely still, thoughts dissolve like snow in summer. This blissful thoughtless silence is Samadhi, where all suffering ceases and our true luminous self shines.",
          [Language.HI]: "जब विचार पूरी तरह थम जाते हैं, तो मन महासागर की भांति प्रशांत हो जाता है। इसी विचारशून्य परम आनंद को 'समाधि' कहा जाता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Solo Indian flute with extreme low tone drone",
      visuals: "A close-up of a lotus bud slowly blossoming under bright sunlight",
      cta: "Practice Upanishad Meditation",
      imagePrompt: "A single pink lotus flower blossoming on water, with circular morning ripples expanding outward, elegant vector photography print."
    },
    overlayText: ["ध्यान (Meditation) - Dhyana", "इन्द्रियों का निग्रह (Control)", "समाधि (Samadhi) - Supreme stillness"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is the ultimate state of thoughtless stillness called in Upanishads?", [Language.HI]: "विचारशून्य पूर्ण मानसिक शांति की स्थिति को उपनिषदों में क्या कहा गया है?" },
        options: { 
          [Language.EN]: ["Samadhi", "Worrying", "Running", "Debate"], 
          [Language.HI]: ["समाधि", "चिंता करना", "दौड़ना", "वाद-विवाद"] 
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Dhyana is the regular uninterrupted flow of peaceful thoughts toward the inner soul.", "Samadhi is the absorption of our limited ego into the cosmic self.", "Practice reduces anxiety, bringing deep focus and emotional balance."],
        [Language.HI]: ["ध्यान आत्मा की ओर बहने वाली मन की अविरल शीतल धारा है।", "समाधि में हमारे छोटे स्वार्थी अहंकार का परम ब्रह्म में विलीनीकरण हो जाता है।", "नियमित अभ्यास से भय शांत होता है और मानसिक एकाग्रता बढ़ती है।"]
      },
      keyTerms: [
        { term: "Samadhi (समाधि)", meaning: { [Language.EN]: "The state of profound quiet and ultimate oneness.", [Language.HI]: "चित्त की एकाग्रता की परम शांत अवस्था।" } }
      ],
      shloka: {
        original: "यदा पञ्चावतिष्ठन्ते ज्ञानानि मनसा सह। बुद्धिश्च न विचेष्टति तामाहुः परमां गतिम्॥",
        translation: {
          [Language.EN]: "When the five senses, along with the mind, are completely still, and the intellect is quiet, that is called the supreme state.",
          [Language.HI]: "जब मन सहित पाँचों इन्द्रियाँ पूर्णतः स्थिर हो जाती हैं, और बुद्धि भी चेष्टा करना छोड़ देती है, उस अवस्था को 'परम गति' कहते हैं।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What is Dhyana defined as?", [Language.HI]: "ध्यान का मूल दार्शनिक स्वरूप क्या है?" },
          options: { [Language.EN]: ["Continuous flow of focused awareness", "Sleeping during study", "Loud emotional singing", "None of these"], [Language.HI]: ["एकाग्र मन की सतत अविरल चेतना", "पढ़ाई के समय सो जाना", "जोर-जोर से चिल्लाकर गाना", "इनमें से कोई नहीं"] },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is Samadhi?", [Language.HI]: "समाधि क्या है?" },
      answer: { [Language.EN]: "The ultimate peak state of meditation where the mind is completely still and the individual soul feels its absolute oneness with Brahman.", [Language.HI]: "ध्यान की वह सर्वोच्च अवस्था जहाँ मन पूरी तरह शांत हो जाता है और जीव निर्भय होकर ब्रह्म में तल्लीन हो जाता है।" }
    }
  },
  {
    id: 11,
    title: { [Language.EN]: "Lesson 11: Prana and Omkara", [Language.HI]: "पाठ 11: प्राण और ओंकार" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Analyze force of Prana as vital respiratory energy", "Understand the spiritual geometry of 'OM' (AUM)", "Learn how breathing patterns heal body and brain"],
      [Language.HI]: ["प्राण की शक्ति का प्राणविद्या के रूप में विश्लेषण करें", "'ॐ' (AUM) की आध्यात्मिक ज्यामिति को समझें", "जानें कि श्वास के नियमन से शरीर और मस्तिष्क का स्वास्थ्य कैसे सुधरता है"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Upanishads explain 'Prana' – the hidden vital life force keeping every cell in our body energetic. Sages teach Prana-Vidya (breath mastery) for health, peace, and long life.",
          [Language.HI]: "उपनिषदों में 'प्राण' का विस्तृत विवरण है – वह जीवन ऊर्जा जो हमारे शरीर के हर हिस्से को जीवित और गतिशील रखती है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The cosmic sonic symbol of this absolute truth is 'OM' (chanted as A-U-M). Mandukya Upanishad explains AUM represents the waking state (A), dreaming state (U), deep sleep (M), and the silence beyond (Turiya).",
          [Language.HI]: "इस ब्रह्मांड की महाध्वनि 'ॐ' (अ-उ-म) है। माण्डूक्य उपनिषद के अनुसार, ये तीन अक्षर जाग्रत, स्वप्न, सुषुप्ति और चौथे परम पद 'तुरीय' को दर्शाते हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Deep vibrational OM drone with low throat chant resonance",
      visuals: "A slowly rotating graphic of Sanskrit OM character glowing of saffron gold light in outer space",
      cta: "Chant OM to quiet the brain",
      imagePrompt: "Symmetric beautiful abstract galaxy cluster shaped like the Sanskrit OM symbol, glowing gold and crimson nebulae, cosmic theme."
    },
    overlayText: ["प्राण (Prana) - Life Force", "ओंकार (OM / AUM) - Absolute Sound", "तुरीय (Turiya) - Pure Silence"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which Upanishad explains the deep spiritual states of 'AUM'?", [Language.HI]: "'ॐ' (AUM) के विराट आध्यात्मिक अर्थ की व्याख्या किस उपनिषद में मिलती है?" },
        options: { 
          [Language.EN]: ["Mandukya Upanishad", "Isha", "Katha", "Kena"], 
          [Language.HI]: ["माण्डूक्य उपनिषद", "ईश", "कठ", "केन"] 
        },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Prana is not just air, but the subtle energy flowing in cosmic channels.", "OM represents the totality of sound, speech, and existence.", "Turiya is the fourth pure state of non-dual consciousness beyond sleep and waking."],
        [Language.HI]: ["प्राण केवल हवा नहीं है, बल्कि हमारे शरीर में बहने वाली सर्वोच्च प्राणशक्ति है।", "ओंकार समस्त ब्रह्मांडीय ध्वनियों, वाणी और हमारे अस्तित्व का प्रतिनिधित्व करता है।", "तुरीय चौथा परम पद है जो जाग्रत और गहरी निद्रा से परे आत्मा की शुद्ध आनंदमयी अवस्था है।"]
      },
      keyTerms: [
        { term: "AUM (ओंकार)", meaning: { [Language.EN]: "The primal sound of creation.", [Language.HI]: "सृष्टि का मूल स्वर या अनाहत नाद।" } }
      ],
      shloka: {
        original: "ओमित्येकाक्षरं ब्रह्म व्याहरन्मामनुस्मरन्। यः प्रयाति त्यजन्देहं स याति परमां गतिम्॥",
        translation: {
          [Language.EN]: "He who departs, leaving the body, while repeating the single-syllabled Brahman 'OM' and thinking of Me, reaches the supreme goal.",
          [Language.HI]: "जो मनुष्य 'ॐ' का उच्चारण करते हुए और मुझ सच्चिदानंद परमात्मा का ध्यान करते हुए शरीर त्यागता है, वह परम गति को प्राप्त होता है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "How many states of consciousness are mapped in Mandukya?", [Language.HI]: "माण्डूक्य उपनिषद में चेतना की कितनी अवस्थाएं बताई गई हैं?" },
          options: { [Language.EN]: ["Three", "Four", "Two", "Five"], [Language.HI]: ["तीन", "चार", "दो", "पांच"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Suggest the four states of AUM according to Mandukya.", [Language.HI]: "माण्डूक्य उपनिषद के अनुसार, ॐ के चार स्तर कौन से हैं?" },
      answer: { [Language.EN]: "Waking (Jagrat - A), Dreaming (Svapna - U), Deep Sleep (Sushupti - M), and Pure Consciousness (Turiya - Silence).", [Language.HI]: "जाग्रत (अ), स्वप्न (उ), सुषुप्ति (म), और विदेही शुद्ध चेतना की परम साक्षी अवस्था (तुरीय - मौन)।" }
    }
  },
  {
    id: 12,
    title: { [Language.EN]: "Lesson 12: Balance of Karma and Jnana", [Language.HI]: "पाठ 12: कर्म और ज्ञान का संतुलन" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand the synthesis of path of action (Karma) and path of realization (Jnana)", "Identify how selfish action causes stress", "Learn how selfless duties purify our minds"],
      [Language.HI]: ["कर्म मार्ग (कर्म) और ज्ञान मार्ग (ज्ञान) के समन्वय को समझें", "पहचानें कि कैसे स्वार्थी कर्म अशांति का कारण बनते हैं", "जानें कि निस्वार्थ सेवा हमारे मन को कैसे शुद्ध करती है"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Should we leave our simple responsibilities and hide in forests? Sages strongly say: No! The Upanishads teach that running away is not wisdom. A healthy life requires balance between dynamic work (Karma) and deep wisdom (Jnana).",
          [Language.HI]: "क्या हमें अपने कर्तव्यों को छोड़कर पहाड़ों में छिप जाना चाहिए? ऋषियों का उत्तर है - बिल्कुल नहीं! उपनिषद जीवन से भागना नहीं, बल्कि जागना सिखाते हैं।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Isha Upanishad teaches us that work done as a beautiful selfless offering to the divine without selfish attachment does not bind us. It becomes a shining vehicle for liberation.",
          [Language.HI]: "ईशोपनिषद में स्पष्ट कहा गया है कि निष्काम भावना से किए गए कर्तव्य मनुष्य को कर्म के बंधन में नहीं बांधते बल्कि मन को निर्मल करते हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Encouraging veena with classical rhythmic pakhawaj patterns",
      visuals: "A farmer happily planting crops under warm sunshine with a serene bright glowing face",
      cta: "Practice Action without Attachment",
      imagePrompt: "A happy Indian farmer in organic fields under sunny clouds looking skyward, stylized digital art with saffron gradients."
    },
    overlayText: ["कर्म + ज्ञान का मिलन", "निष्काम कर्म (Selfless Duty)", "कर्तव्य ही पूजा है"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Is running away from our world required to receive wisdom according to Isha Upanishad?", [Language.HI]: "क्या ज्ञान के लिए जीवन से भागना आवश्यक है?" },
        options: { 
          [Language.EN]: ["Yes, absolutely", "No, we must perform our duties selflessly with wisdom", "We should completely quit studying", "None of the above"], 
          [Language.HI]: ["हाँ, बिल्कुल आवश्यक है", "नहीं, हमें ज्ञान के साथ निष्काम भाव से कर्तव्यों का पालन करना चाहिए", "हमें पढ़ाई पूरी तरह छोड़ देनी चाहिए", "उपरोक्त में से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Running from duties creates hidden ego, true wisdom embraces responsibilities.", "Karma-Yoga (selfless actions) purifies the heart, preparing it for Jnana.", "Perform worldly duties as a joyful instrument of the Divine."],
        [Language.HI]: ["कर्तव्यों से भागना अहंकार को जन्म देता है, जबकि बुद्धिमान मनुष्य सेवा भाव से कार्य करता है।", "निष्काम कर्म करने से अंतःकरण पवित्र होता है, जिससे आत्मज्ञान सुलभ हो जाता है।", "संसार के दायित्वों को ईश्वर की इच्छा मानकर प्रसन्नतापूर्वक पूर्ण करें।"]
      },
      keyTerms: [
        { term: "Karma-Yoga (कर्मयोग)", meaning: { [Language.EN]: "Selfless action performed for general benefit.", [Language.HI]: "बिना स्वार्थ के लोकहित में कर्तव्य पूर्ण करना।" } }
      ],
      shloka: {
        original: "कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः। एवं त्वयि नान्यथेतोऽस्ति न कर्म लिप्यते नरे॥",
        translation: {
          [Language.EN]: "Always performing selfless works here, one should desire to live for a hundred years. There is no other way to ensure work does not bind you.",
          [Language.HI]: "संसार में निष्काम भाव से कर्म करते हुए मनुष्य को सौ वर्ष जीने की इच्छा करनी चाहिए। इसके अलावा कर्मों के बंधन से बचने का कोई और मार्ग नहीं है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "According to Upanishads, how should work be performed?", [Language.HI]: "उपनिषदों के अनुसार प्रत्येक कार्य किस भाव से करना चाहिए?" },
          options: { [Language.EN]: ["With extreme selfish greed", "Selflessly without craving results", "Angrily to show power", "With complete laziness"], [Language.HI]: ["भारी स्वार्थ और लालच से", "फलों की लालसा के बिना निष्काम होकर", "शक्ति दिखाने के लिए क्रोधित होकर", "पूर्ण आलस्य के साथ"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Explain how Karma and Jnana are balanced.", [Language.HI]: "कर्म और ज्ञान के संतुलन को कैसे समझाएं?" },
      answer: { [Language.EN]: "Keep your hands active in serving humanity (Karma) while keeping your mind resting in the supreme awareness of Brahman (Jnana).", [Language.HI]: "हाथों को संसार की निस्वार्थ सेवा और कर्म में लगाएं रखें, और मन को ब्रह्म के अखंड ध्यान में स्थिर रखें।" }
    }
  },
  {
    id: 13,
    title: { [Language.EN]: "Lesson 13: Dharma and Truth", [Language.HI]: "पाठ 13: धर्म और सत्य" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand 'Dharma' as cosmic moral laws", "Explain why the national slogan 'Satyameva Jayate' originates in Mundaka", "Establish standard truths of personal character"],
      [Language.HI]: ["ब्रह्मांडीय नैतिक नियमों के रूप में 'धर्म' को समझें", "स्पष्ट करें कि राष्ट्रीय आदर्श वाक्य 'सत्यमेव जयते' मुण्डक से कैसे निकला", "व्यक्तिगत चरित्र के प्रामाणिक मूल्यों को स्थापित करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "What is the highest law?Sages call it Dharma (cosmic justice, righteous conduct, and environmental moral laws). At the center of Dharma is absolute Truth (Satya) — which is the supreme foundation of all nature.",
          [Language.HI]: "सच्चा जीवन-नियम क्या है? हमारे यहाँ इसे 'धर्म' और 'सत्य' कहा गया है। धर्म वह नैतिक शक्ति है जो समाज को सँभालती है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The famous motto of India, 'Satyameva Jayate' (Truth alone Triumphs), originates from the Mundaka Upanishad. Sages declare that a life built on tiny lies eventually collapses; but a life built on pure TRUTH stands like a mountain forever.",
          [Language.HI]: "हमारा राष्ट्रीय आदर्श वाक्य 'सत्यमेव जयते' (सत्य की ही विजय होती है) मुण्डकोपनिषद से लिया गया है। सत्य ही वह मार्ग है जो देवयान तक ले जाता है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Luminous, majestic shehnai tune with backing tanpura",
      visuals: "A stone-carved pillar containing Lion Capital of Ashoka standing glowing under sunlight",
      cta: "Embody Satyameva Jayate",
      imagePrompt: "Ashoka Pillar lion capital beautifully sculpted in red sandstone, soft glowing golden background sunset, ancient stone art."
    },
    overlayText: ["सत्यमेव जयते (Truth Triumphs)", "मुण्डकोपनिषद (Mundaka)", "धर्म = सुव्यवस्था की धुरी"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "From which Upanishad does the slogan 'Satyameva Jayate' come?", [Language.HI]: "'सत्यमेव जयते' मूलतः किस उपनिषद से आता है?" },
        options: { 
          [Language.EN]: ["Kena", "Mundaka Upanishad", "Chhandogya", "Maandukya"], 
          [Language.HI]: ["केन", "मुण्डकोपनिषद", "छान्दोग्य", "माण्डूक्य"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Dharma is the moral fiber holding communities and ecosystems together.", "Truth is not merely saying things correctly, but alignment with reality.", "A truthful character is the first qualification of a spiritual student."],
        [Language.HI]: ["धर्म वह सर्वहितकारी व्यवस्था और ढांचा है जिससे समाज और पर्यावरण जुड़ा है।", "सत्य का तात्पर्य केवल सच बोलना नहीं बल्कि अपने विचारों में ईमानदार रहना है।", "सच्चरित्रता ही आध्यात्मिक पथ पर चलने वाले विद्यार्थी का मुख्य आभूषण है।"]
      },
      keyTerms: [
        { term: "Satya (सत्य)", meaning: { [Language.EN]: "TRUTH; that which does not decay or lie.", [Language.HI]: "अपरिवर्तनीय शाश्वत सच।" } }
      ],
      shloka: {
        original: "सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः।",
        translation: {
          [Language.EN]: "Truth alone triumphs, not falsehood; By truth is laid out the divine path to the supreme goal.",
          [Language.HI]: "केवल सत्य की ही विजय होती है, असत्य की नहीं। सत्य के द्वारा ही मोक्ष प्राप्ति का दिव्य मार्ग प्रशस्त होता है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does Satya literally represent?", [Language.HI]: "सत्य दार्शनिक रूप से क्या दर्शाता है?" },
          options: { [Language.EN]: ["Temporary fake rumors", "Unchanging real ground of existence", "A small personal secret", "None of these"], [Language.HI]: ["अस्थायी झूठी अफवाहें", "अस्तित्व का कभी न बदलने वाला वास्तविक आधार", "एक छोटा सा व्यक्तिगत रहस्य", "इनमें से कोई नहीं"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is Satyameva Jayate?", [Language.HI]: "सत्यमेव जयते का मूल क्या है?" },
      answer: { [Language.EN]: "Truth alone triumphs, not falsehood. This is the ultimate law of character found in Mundaka Upanishad.", [Language.HI]: "'सत्य की ही जीत होती है, झूठ की नहीं।' मुण्डक उपनिषद का यह सिद्धांत हमारे जीवन और राष्ट्रीय चरित्र का आधार है।" }
    }
  },
  {
    id: 14,
    title: { [Language.EN]: "Lesson 14: Renunciation and Sannyasa", [Language.HI]: "पाठ 14: त्याग और संन्यास" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Learn internal meaning of 'Sannyasa' as mental freedom", "Understand how physical greed binds human mind", "Apply non-possessiveness (Aparigraha) in digital materialism"],
      [Language.HI]: ["मानसिक स्वतंत्रता के रूप में 'संन्यास' के आंतरिक अर्थ को जानें", "समझें कि कैसे भौतिक लालच मानव मन को बांधता है", "डिजिटल उपभोक्तावाद में संचयहीनता (अपरिग्रह) लागू करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Does Sannyasa mean wearing colored robes and running to the mountains? The Upanishads define true Sannyasa as an internal detachment of mind from greed, pride, and ego.",
          [Language.HI]: "क्या संन्यास का अर्थ सब कुछ छोड़ कर केवल गेरुए वस्त्र धारण कर लेना है? नहीं! उपनिषद कहते हैं कि असली संन्यास हमारे विचारों और अहंकार का त्याग है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "In Isha Upanishad, the first shloka says: 'Tena Tyaktena Bhunjitha' – 'Enjoy the world by letting go of your endless possessiveness!' Experience things joyfully, but don't hold them tightly as an owner.",
          [Language.HI]: "ईशोपनिषद की महान युक्ति है – 'तेन त्यक्तेन भुञ्जीथा' (त्याग पूर्वक उपभोग करो!)। संसार में वस्तुओं का आनंद लें, मगर उनके प्रति आसक्त न हों।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Vairagya-themed slow santoor solos with backing drone",
      visuals: "A dry leaf gently flying away with the wind, representing total ease and light freedom",
      cta: "Practice Tyaktena Bhunjitha",
      imagePrompt: "A floating orange autumn leaf caught in a gentle cool breeze over a placid mountain lake, cinematic lighting, 4K digital art."
    },
    overlayText: ["तेन त्यक्तेन भुञ्जीथा (Enjoy through letting go)", "संन्यास = आंतरिक आसक्ति का त्याग", "लोभ विहीन जीवन-दृष्टि"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is key message of phrase 'Tena Tyaktena Bhunjitha'?", [Language.HI]: "'तेन त्यक्तेन भुञ्जीथा' का जीवन-संदेश क्या है?" },
        options: { 
          [Language.EN]: ["Possess and accumulate everything by force", "Enjoy the world with a sense of detachment, sharing selflessly", "Run away without ever working", "Cry over lost items"], 
          [Language.HI]: ["बलपूर्वक सब कुछ छीनकर संग्रह कर लें", "त्याग भाव के साथ संसार का आनंद लें तथा साझा करें", "बिना काम किए भाग जाएं", "खोई हुई वस्तुओं पर रोएं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["True Sannyasa is state of mind, not outer outfits or locations.", "Internal detachment reduces anxiety of loss and fear of criticism.", "Share your resources lovingly with society: 'Do not covet others wealth.'"],
        [Language.HI]: ["असली संन्यास कोई लिबास नहीं बल्कि मानसिक सरलता और राग-द्वेष का अभाव है।", "आंतरिक अनासक्ति हर वस्तु के खोने के भय और व्यर्थ की चिंता को मिटा देती है।", "अपने अधिकारों का त्याग भाव से उपभोग करें और किसी के भी धन का लालच न करें।"]
      },
      keyTerms: [
        { term: "Aparigraha (अपरिग्रह)", meaning: { [Language.EN]: "Non-possessiveness or limiting greed.", [Language.HI]: "आवश्यकता से अधिक वस्तुओं का संग्रह न करना।" } }
      ],
      shloka: {
        original: "ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्। तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥",
        translation: {
          [Language.EN]: "All this is enveloped by God. Enjoy it with a spirit of sacrifice and detachment. Do not covet the wealth of anyone.",
          [Language.HI]: "यह सब कुछ परमात्मा का ही निवासस्थान है। इस संसार का त्यागपूर्वक सहभाग करें। किसी अन्य के धन का लालच न करें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which Upanishad opens with the instruction 'Enjoy through letting go'?", [Language.HI]: "किस उपनिषद की शुरुआत 'त्याग के साथ उपभोग' की शिक्षा से होती है?" },
          options: { [Language.EN]: ["Katha", "Isha Upanishad", "Mundaka", "Kena"], [Language.HI]: ["कठ", "ईशोपनिषद", "मुण्डक", "केन"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Explain 'Tena Tyaktena Bhunjitha'.", [Language.HI]: "'तेन त्यक्तेन भुञ्जीथा' का अर्थ क्या है?" },
      answer: { [Language.EN]: "Enjoy the gifts of nature with a feeling of sharing and detachment, without being trapped in greedy ownership.", [Language.HI]: "संसार की वस्तुओं का सुख भोगें, मगर स्वार्थी मालिक बनकर नहीं, बल्कि प्रभु का उपहार समझकर त्याग भाव से।" }
    }
  },
  {
    id: 15,
    title: { [Language.EN]: "Lesson 15: Interpretation of Sorrow and Joy", [Language.HI]: "पाठ 15: सुख और दुख की व्याख्या" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand equanimity (Samatva) in ups and downs of life", "Learn why sensory pleasures are temporary and limited", "Build a steady interior harbor against failures"],
      [Language.HI]: ["जीवन के उतार-चढ़ाव में समत्वभाव (तटस्थता) की स्थिति को जानें", "समझें कि भौतिक सुख अस्थायी और सीमित क्यों हैं", "अ असफलताओं के विरुद्ध एक मजबूत आंतरिक आधार निर्मित करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "How do we survive setbacks? Sages explain that pleasure and pain are mere passing weather waves. Pleasures based only on sensory objects eventually turn into sorrow when they are lost.",
          [Language.HI]: "हम असफलताओं से कैसे निपटें? ऋषियों का कहना है कि सुख और दुख मौसम की तरह आते-जाते हैं। केवल भौतिक वस्तुओं से मिलने वाला सुख अंततः दुख देता है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "True intelligence is Samatva-Bhav (perfect mental balance). By aligning our awareness with the immortal Atman within, we discover a silent joy (Ananda) that is independent of outside circumstances.",
          [Language.HI]: "सच्ची बुद्धिमत्ता 'समत्वभाव' है। जब हमारी चेतना बदलती परिस्थितियों के पार स्थित आत्मा से जुड़ती है, तो हमें वह आनंद मिलता है जो संसार की वस्तु पर निर्भर नहीं है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Equilibrium-themed classical serene sitar patterns",
      visuals: "A sturdy tall mountain peak standing undisturbed amidst stormy blowing winds",
      cta: "Build Inner Equanimity",
      imagePrompt: "A tall majestic mountain peak standing solid in snow and clouds, surrounded by dramatic dark clouds but lit at top by golden sunshine."
    },
    overlayText: ["सुख-दुःख में संतुलन", "समत्वं योग उच्यते", "आंतरिक आनंद (Silent Joy)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is 'Samatva'?", [Language.HI]: "'समत्वभाव' का अर्थ क्या है?" },
        options: { 
          [Language.EN]: ["To cry over tiny gains", "Equanimity and steady balance in pleasure or pain", "To run away in fear", "None of these"], 
          [Language.HI]: ["बात-बात पर जोर से रो पड़ना", "सुख और दुख में समान शांत बौद्धिक संतुलन बनाए रखना", "डर कर भाग जाना", "इनमें से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Outside situations constantly change; inner observer remains constant.", "Ananda is not fleeting excitement, but deep peace of self-knowledge.", "Reacting with excessive anger or greed drains our intellectual energy."],
        [Language.HI]: ["बाहरी परिस्थितियाँ लगातार बदलती रहती हैं मगर हमारे भीतर का दृष्टा हमेशा स्थिर रहता है।", "आनंद कोई क्षणिक उत्तेजना नहीं है, बल्कि आत्मज्ञान की परम शाश्वत शांति है।", "अत्यधिक क्रोध और लोभ में प्रतिक्रिया करने से हमारा विवेक और ऊर्जा संकट में पड़ जाती है।"]
      },
      keyTerms: [
        { term: "Samatva (समत्व)", meaning: { [Language.EN]: "Mental equanimity; balance.", [Language.HI]: "सुख-दुख में विचलित न होने की श्रेष्ठ शांत मनःस्थिति।" } }
      ],
      shloka: {
        original: "यस्मिन्सर्वाणि भूतान्यात्मैवाभूद्विजानतः। तत्र को मोहः कः शोक एकत्वमनुपश्यतः॥",
        translation: {
          [Language.EN]: "For the wise who sees all beings as his own Atman, where can there be delusion, where can there be sorrow, seeing that oneness?",
          [Language.HI]: "जिस ज्ञानी के लिए सभी प्राणी उसकी अपनी आत्मा ही हो गए हैं, उस एकता को देखने वाले के लिए कहाँ कोई मोह और कहाँ कोई शोक हो सकता है?"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What is 'Ananda' in Vedanta?", [Language.HI]: "वेदांत के अनुसार 'आनंद' क्या है?" },
          options: { [Language.EN]: ["fleeting sensory happiness", "everlasting deep inner bliss of Atman", "winning a small lottery", "laughing loudly"], [Language.HI]: ["अस्थायी इंद्रियजन्य सुख", "आत्मा की शाश्वत गंभीर शांति और परम संतोष", "एक छोटी सी लॉटरी जीतना", "बिना कारण जोर से हँसना"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How does Upanishad view joy and sorrow?", [Language.HI]: "उपनिषद सुख-दुख को किस प्रकार देखते हैं?" },
      answer: { [Language.EN]: "They are temporary waves on the surface. Real joy (Ananda) is found beneath, in the quiet depth of your inner Soul.", [Language.HI]: "सुख और दुख मन की सतह की मौसमी लहरें हैं। वास्तविक परम सुख (आनंद) भीतर आत्मा की शांत गहराई में ही निहित है।" }
    }
  },
  {
    id: 16,
    title: { [Language.EN]: "Lesson 16: Death and Immortality", [Language.HI]: "पाठ 16: मृत्यु और अमरत्व" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Understand the ancient fear of death and how Upanishads solve it", "Explain the concept of transmigration of souls", "Realize Atman as birthless and deathless"],
      [Language.HI]: ["मृत्यु के आदि-भय और उपनिषदों द्वारा इसके समाधान को समझें", "आत्मा के पुनर्जन्म और शाश्वत चक्र की व्याख्या करें", "आत्मा को अजन्मा और अमर रूप में महसूस करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Are we born to die? Katha Upanishad explains beautifully that just as a person discards worn-out clothes and puts on new ones, the inner soul discards a decaying body and adopts a new physical shell.",
          [Language.HI]: "क्या हमारा जन्म केवल मरने के लिए हुआ है? कठोपनिषद हमें आश्वस्त करता है कि जैसे मनुष्य पुराने वस्त्रों को उतारकर नए वस्त्र धारण करता है, ठीक वैसे ही आत्मा पुराने नश्वर शरीर को छोड़ती है।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The ultimate destination is to slide out of this birth-death cycle completely by realizing our immortal nature. Since we were never born as a physical body, we can never truly die. This removes all fear from our soul.",
          [Language.HI]: "परम लक्ष्य अपनी अमरता को जानकर जन्म और मृत्यु के इस चक्र से पूर्ण मुक्ति (मोक्ष) पाना है। हम आत्मा हैं, इसलिए हम कभी मिट नहीं सकते।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Vedic chants for Moksha, deep strings and solemn drone",
      visuals: "A bright star shining constantly in the center of orbiting planets",
      cta: "Overcome fear of death",
      imagePrompt: "A beautiful bright white star sitting stationary in deep deep indigo space, with gentle circular dust trails, vector illustration style."
    },
    overlayText: ["आत्मा = अमर (Immortal)", "शरीर = नश्वर (Mortal)", "भय मुक्ति (Freedom from Fear)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "According to Katha Upanishad, does the Atman die when the body perish?", [Language.HI]: "कठोपनिषद के अनुसार, क्या शरीर के नष्ट होने पर आत्मा मरती है?" },
        options: { 
          [Language.EN]: ["Yes, it dies within a second", "No, it is unborn, eternal, and immortal", "It changes into wind only", "None of these"], 
          [Language.HI]: ["हाँ, यह तुरंत मर जाती है", "नहीं, यह अजन्मा, नित्य और पूर्णतया अमर है", "यह केवल हवा में बदल जाती है", "इनमें से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Death is only a scenic custom transition of the body; Atman is unaffected.", "Fear of death exists as long as we falsely identify as physical body.", "Realizing immortality brings final release from anxiety and grief."],
        [Language.HI]: ["मृत्यु केवल शरीर का रूपांतरण है; आत्मा इससे हमेशा अप्रभावित रहती है।", "मृत्यु का डर तभी तक है जब तक हम स्वयं को केवल यह शरीर मानते हैं।", "अपनी अमरता का बोध दुखों और सांसारिक संकोचों से हमेशा के लिए मुक्त कर देता है।"]
      },
      keyTerms: [
        { term: "Amritatva (अमरत्व)", meaning: { [Language.EN]: "Immortality or state of deathlessness.", [Language.HI]: "जन्म-मृत्यु के बंधनों से परे अमर होने का सत्य भाव।" } }
      ],
      shloka: {
        original: "मृत्योः स मृत्युमाप्नोति य इह नानेव पश्यति। मनसैवेदमाप्तव्यं नेह नानास्ति किञ्चन॥",
        translation: {
          [Language.EN]: "He goes from death to death who sees multiplicity here. By mind alone is this to be realized: there is no multiplicity whatsoever here.",
          [Language.HI]: "वह मनुष्य मृत्यु से मृत्यु की ओर भटकता है जो यहाँ अनेकता देखता है। मन से ही यह साक्षात्कार किया जाता है कि यहाँ कोई अनेकता नहीं है, सब एक ही है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What is the true immortal element inside us?", [Language.HI]: "हमारे भीतर वास्तविक अमर तत्व कौन सा है?" },
          options: { [Language.EN]: ["Body", "Atman", "Nails", "Hair"], [Language.HI]: ["शरीर", "आत्मा (Atman)", "नाखून", "बाल"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How do Upanishads explain death?", [Language.HI]: "उपनिषद मृत्यु को कैसे समझाते हैं?" },
      answer: { [Language.EN]: "The body changes like a worn-out garment, but the spark of Atman within is completely indestructible.", [Language.HI]: "शरीर फटे हुए वस्त्रों की तरह बदला जाता है, लेकिन भीतर स्थित आत्मा का प्रकाश हमेशा अभेद्य और अखंड रहता है।" }
    }
  },
  {
    id: 17,
    title: { [Language.EN]: "Lesson 17: Upanishads and Modern Science", [Language.HI]: "पाठ 17: उपनिषद और आधुनिक विज्ञान" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Compare Upanishadic consciousness with quantum physics", "Understand the concept of unified field and non-duality", "Analyze quotes from Western physicists validating Vedanta"],
      [Language.HI]: ["क्वांटम भौतिकी के साथ उपनिषदिक चेतना सिद्धांत की तुलना करें", "एकीकृत क्षेत्र (unified field) और अद्वैत की अवधारणा को समझें", "वेदांत को प्रमाणित करने वाले पश्चिमी भौतिकविदों के कथनों का विश्लेषण करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Is this ancient science outdated? Sages and modern quantum physicists actually align. Founders of quantum mechanics like Erwin Schrödinger and Werner Heisenberg found answers in Vedantic non-duality.",
          [Language.HI]: "क्या यह ज्ञान पुराना पड़ गया है? आधुनिक क्वांटम भौतिकी और हमारी उपनिषद चेतना वास्तव में आपस में मेल खाती हैं।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Science proves that behind different separate atoms exists one single continuous energy field. Upanishads declared this thousands of years ago: Sarvam Khalvidam Brahma – 'All this is indeed one Divine Brahman!'",
          [Language.HI]: "भौतिक विज्ञान सिद्ध करता है कि सारी भौतिक वस्तुएं मूलतः एक ऊर्जा क्षेत्र हैं। उपनिषदों ने बहुत पहले ही कहा था – 'सर्वं खल्विदं ब्रह्म' (यह सब वास्तव में ब्रह्म ही है)।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Futuristic synthetic classical mashup, very majestic",
      visuals: "A digital grid representation morphing into sacred geometry patterns",
      cta: "Explore Physics and Vedanta links",
      imagePrompt: "Glowing blue molecular bonds and atomic structures morphing into a beautiful divine mandala pattern, 3D render, dark background."
    },
    overlayText: ["विज्ञान + वेदांत (Science & Vedanta)", "सर्वं खल्विदं ब्रह्म (All is Brahman)", "क्वांटम भौतिकी (Quantum Physics)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which pioneer of Quantum Physics found inspiration in Vedanta?", [Language.HI]: "क्वांटम भौतिकी के किस प्रणेता को वेदों और उपनिषदों से गहरा रुझान और प्रेरणा मिली थी?" },
        options: { 
          [Language.EN]: ["Isaac Newton", "Erwin Schrödinger", "Galileo", "Thomas Edison"], 
          [Language.HI]: ["आइजक न्यूटन", "इरविन श्रोडिंगर (Erwin Schrödinger)", "गैलीलियो", "थॉमस एडिसन"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Quantum physics highlights that observer and observed are deeply entangled.", "Vedantic non-duality views the cosmos as a single unified ocean of consciousness.", "Ancient Rishis used intuitive scientific logic to map mental realities."],
        [Language.HI]: ["क्वांटम भौतिकी मानती है कि दृष्टा और दृश्य गहरे स्तर पर आपस में जुड़े हुए हैं।", "वेदांत का अद्वैतवाद ब्रह्मांड को चेतना का एक ही अखंड महासागर मानता है।", "प्राचीन ऋषियों ने मानसिक और आध्यात्मिक सत्यों को खोजने के लिए वैज्ञानिक विधियों का प्रयोग किया।"]
      },
      keyTerms: [
        { term: "Chetena (चेतना)", meaning: { [Language.EN]: "CONSCIOUSNESS or primary awareness.", [Language.HI]: "वास्तविक होश या आंतरिक बोध।" } }
      ],
      shloka: {
        original: "सर्वं खल्विदं ब्रह्म तज्जलानिति शान्त उपासीत।",
        translation: {
          [Language.EN]: "All this is indeed Brahman. From Him all things emerge, in Him they dissolve, and in Him they are sustained; meditate silently on this.",
          [Language.HI]: "यह सब कुछ वास्तव में ब्रह्म ही है। सब कुछ उसी से उत्पन्न होता है और उसी में समा जाता है। मनुष्य को शांत होकर इसकी उपासना करनी चाहिए।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which phrase translates to 'All this is indeed Brahman'?", [Language.HI]: "किस वाक्य का अनुवाद 'यह सब वास्तव में ब्रह्म ही है' है?" },
          options: { [Language.EN]: ["Neti Neti", "Sarvam Khalvidam Brahma", "Tattvamasi", "Aparigraha"], [Language.HI]: ["नेति नेति", "सर्वं खल्विदं ब्रह्म", "तत्त्वमसि", "अपरिग्रह"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "How does Quantum Physics link with Upanishads?", [Language.HI]: "आधुनिक विज्ञान और उपनिषदों में क्या संबंध है?" },
      answer: { [Language.EN]: "Both agree that the material solid world is a projection of one unified energetic reality (Consciousness / Unified Field).", [Language.HI]: "दोनों इस बात पर सहमत हैं कि बाहरी ठोस संसार तरंगों के रूप में एक ही मूल तत्व (ऊर्जा/चेतना) की ही अभिव्यक्ति है।" }
    }
  },
  {
    id: 18,
    title: { [Language.EN]: "Lesson 18: Upanishads and Society", [Language.HI]: "पाठ 18: उपनिषद और समाज" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Learn how Upanishads establish social equality and compassion", "Explain the concept of 'Vasudhaiva Kutumbakam'", "Build habits of empathy and community service"],
      [Language.HI]: ["जानें कि उपनिषद सामाजिक समानता और करुणा को कैसे स्थापित करते हैं", "'वसुधैव कुटुम्बकम्' की अवधारणा को समझें", "सहानुभूति और सामुदायिक सेवा की आदतें बनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "Do Upanishads support division in society? No! Upanishads instruct that since the same Divine Brahman/Atman resides inside every single person, all humans are fundamentally equal.",
          [Language.HI]: "क्या उपनिषद समाज में भेदभाव सिखाते हैं? बिल्कुल नहीं! उपनिषद सिखाते हैं कि चूँकि परमात्मा सभी मनुष्यों के भीतर रहते हैं, अतः सब एक समान हैं।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "The famous concept 'Vasudhaiva Kutumbakam' (The world is one family) represents this non-dual social view. When we treat others with prejudice, we hurt ourselves. True spiritual devotion manifests as active welfare of all.",
          [Language.HI]: "'वसुधैव कुटुम्बकम्' (पूरी धरती ही हमारा परिवार है) उपनिषदिक दर्शन का सामाजिक व्यावहारिक रूप है। दूसरों की सेवा ही सच्ची पूजा है।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Compassionate, warm flute and acoustic string notes",
      visuals: "People of different ages and backgrounds sitting closely sharing food happily with glowing faces",
      cta: "Embody Vasudhaiva Kutumbakam",
      imagePrompt: "A group of diverse children looking at a glowing holographic globe of our earth, smiling under starry night sky, oil paint style."
    },
    overlayText: ["वसुधैव कुटुम्बकम् (World is one family)", "सभी जीवों में एक आत्मा", "करुणा और समानता (Equality)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is meaning of the phrase 'Vasudhaiva Kutumbakam'?", [Language.HI]: "'वसुधैव कुटुम्बकम्' का दार्शनिक अर्थ क्या है?" },
        options: { 
          [Language.EN]: ["My country is the only best nation", "The entire world is one loving family", "We should fight with neighbors", "None of the above"], 
          [Language.HI]: ["केवल मेरा देश ही सर्वश्रेष्ठ है", "यह सम्पूर्ण वसुधा (धरती) ही हमारा परिवार है", "हमें पड़ोसियों से लड़ना चाहिए", "उपरोक्त में से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Inner divinity removes all superficial class, color, or gender pride.", "Compassion to others is serving the Atman hidden inside them.", "Peace is only possible when we view our shared cosmic family with respect."],
        [Language.HI]: ["आंतरिक देवत्व का बोध जाति, वर्ग या रंगभेद जैसी सामाजिक बुराइयों को जड़ से मिटा देता है।", "दूसरों पर दया करना असल में उनके भीतर छिपी परमात्मा की ही सेवा करना है।", "शांति तभी आ सकती है जब हम समस्त संसार को संकीर्णताओं से ऊपर उठकर एक परिवार मानें।"]
      },
      keyTerms: [
        { term: "Kutumbakam (कुटुम्बकम्)", meaning: { [Language.EN]: "Loving absolute household or family.", [Language.HI]: "एक आत्मीय स्नेहमयी परिवार।" } }
      ],
      shloka: {
        original: "अयं निजः परो वेति गणना लघुचेतसाम्। उदारचरितानां तु वसुधैव कुटुम्बकम्॥",
        translation: {
          [Language.EN]: "This is my own and that is a stranger, is the calculation of narrow-minded people. For the generous, the entire world is their family.",
          [Language.HI]: "यह मेरा है और वह पराया, ऐसी गणना संकुचित मन वाले लोग करते हैं। उदार चरित्र वालों के लिए तो पूरी पृथ्वी ही एक कुशल कुटुंब (परिवार) है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which text has popularised the vision of Global Family?", [Language.HI]: "वैश्विक कुटुंब की अद्भुत भावना किस विचारधारा से पूरे विश्व में फैली?" },
          options: { [Language.EN]: ["Vedic Philosophy", "Unchecked Capitalism", "Blind Materialism", "None of these"], [Language.HI]: ["वैदिक धर्म-दर्शन (उपनिषद)", "पूंजीवाद", "केवल भौतिकवाद", "इनमें से कोई नहीं"] },
          answer: 0
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Give the core social message of Upanishads.", [Language.HI]: "उपनिषदों का मुख्य सामाजिक संदेश क्या है?" },
      answer: { [Language.EN]: "Vasudhaiva Kutumbakam: because one divine soul resides inside everyone, we are all part of one single global family.", [Language.HI]: "वसुधैव कुटुम्बकम् – चूँकि सबके भीतर एक ही चेतना बहती है, अतः समस्त संसार हमारा अपना आत्मीय परिवार है।" }
    }
  },
  {
    id: 19,
    title: { [Language.EN]: "Lesson 19: Upanishads and Leadership", [Language.HI]: "पाठ 19: उपनिषद और नेतृत्व" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Apply self-control as secret of high leadership", "Understand decision making through quiet clean intellect (Sattva)", "Map qualities of an ideal visionary leader"],
      [Language.HI]: ["उच्च नेतृत्व के रहस्य के रूप में आत्म-नियंत्रण को लागू करें", "शांत स्वच्छ बुद्धि (सत्व) के माध्यम से निर्णय लेना समझें", "एक आदर्श दूरदर्शी नेता के गुणों को रेखांकित करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "How do we guide teams?Sages explain: A person who cannot lead himself can never lead others. True leadership requires self-control (Jitendriya) and a quiet, unbiased intellect.",
          [Language.HI]: "हम टीमों का नेतृत्व कैसे करें? ऋषियों का कहना है कि जो व्यक्ति पहले स्वयं को नियंत्रित नहीं कर सकता, वह दूसरों को क्या संभालेगा।"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Upanishad guides us to make decisions from Sattva-Guna (purity, clarity, and kindness) instead of Rajas (greed) or Tamas (delusion). A visionary leader serves as an unattached guardian of his people.",
          [Language.HI]: "निर्णय लेते समय संकीर्ण लाभ (रजस) या क्रोध (तमस) को छोड़कर शुद्ध सत्य और निष्पक्षता (सत्व) का आश्रय लें। तभी आप एक महान नेता बन पाएंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Inspirational santoor beats with steady sitar drone",
      visuals: "A wise King Janaka hosting debates respectfully under open skies",
      cta: "Practice Sattvic Leadership",
      imagePrompt: "An ancient Indian courtroom with a wise calm king listening respectfully to sages, open pillars, warm sunlight, digital painting style."
    },
    overlayText: ["सत्वगुण (Sattva-Guna) - Purity", "आत्म-नियंत्रण (Self-Control)", "निष्पक्ष निर्णय (Fair Decisions)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is the primary requirement of a good leader according to Upanishads?", [Language.HI]: "उपनिषदों के अनुसार एक अच्छे नेता की प्राथमिक योग्यता क्या है?" },
        options: { 
          [Language.EN]: ["Tons of money and fear elements", "Self-control and quiet, unbiased intellect (Sattva)", "Anger and loud shouting voices", "None of these"], 
          [Language.HI]: ["असीमित धन और भय फैलाना", "आत्म-नियंत्रण और शांत, निष्पक्ष बुद्धि (सत्वगुण)", "क्रोध और चिल्लाने वाली कर्कश आवाज", "इनमें से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["High self-direction builds lasting moral authority in leaders.", "Sattvic clarity enables long-term selfless decisions.", "Janaka is the ideal 'Rajarshi' (Sages King) who ruled without attachment."],
        [Language.HI]: ["आत्म-नियंत्रण रखने वाले नेता ही समाज में सच्चा नैतिक अधिकार प्राप्त करते हैं।", "सत्वगुण की शुद्धि से लिए गए निर्णय हमेशा दूरगामी और सर्वहितकारी होते हैं।", "राजा जनक इसके आदर्श प्रतीक हैं, जिन्होंने राजा रहते हुए भी वैराग्य भाव से प्रजासेवा की थी।"]
      },
      keyTerms: [
        { term: "Sattva (सत्व)", meaning: { [Language.EN]: "Purity, goodness, and logical clarity.", [Language.HI]: "पवित्रता, शांत बुद्धि और मानसिक संतुलन।" } }
      ],
      shloka: {
        original: "श्रेयश्च प्रेयश्च मनुष्यमेतस्तौ सम्परीत्य विविनक्ति धीरः।",
        translation: {
          [Language.EN]: "The good (Shreya) and the pleasant (Preya) both present themselves to man. The wise examines them and chooses the good over the temporary pleasant.",
          [Language.HI]: "मनुष्य के सामने दोनों मार्ग आते हैं – श्रेय (कल्याणकारी सत्य) और प्रेय (क्षणिक प्यारा लगने वाला विलास)। बुद्धिमान व्यक्ति श्रेय को ही चुनता है।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which state of mind represents purity and calmness?", [Language.HI]: "मन की कौन सी अवस्था पवित्रता और स्थिरता को दर्शाती है?" },
          options: { [Language.EN]: ["Tamas", "Sattva", "Rajas", "All of these"], [Language.HI]: ["तमस", "सत्व", "रजस", "ये सभी"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "Who is an ideal leader according to Upanishads?", [Language.HI]: "उपनिषदों के अनुसार आदर्श नेता कौन है?" },
      answer: { [Language.EN]: "A Rajarshi (eg. King Janaka): one who possesses self-control, works purely for society's welfare, and decides with Sattvic clarity.", [Language.HI]: "एक 'राजर्षि' (जैसे राजा जनक) – वह जो पूर्ण संयमी हो, आसक्ति रहित होकर कार्य करे, और हमेशा सत्य और सत्व के साथ निर्णय करे।" }
    }
  },
  {
    id: 20,
    title: { [Language.EN]: "Lesson 20: Upanishadic Wisdom in Daily Life", [Language.HI]: "पाठ 20: दैनिक जीवन में उपनिषदिक ज्ञान" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Integrate meditation, truth, and letting go in active life", "Maintain clean inner peace in modern digital noise", "Overcome stress and achieve continuous joy"],
      [Language.HI]: ["सक्रिय जीवन में ध्यान, सत्य और वैराग्य को एकीकृत करें", "आधुनिक डिजिटल शोर में स्वच्छ आंतरिक शांति बनाए रखें", "तनाव को दूर करें और निरंतर आनंद प्राप्त करें"]
    },
    script: [
      {
        timestamp: "[0:00-3:00]",
        speakerText: {
          [Language.EN]: "We have reached our final lesson! How do we bring Upanishads into our study desk, office, and home? It is very practical: Practice 5 minutes of quiet breathing (AUM) every morning to align your Prana.",
          [Language.HI]: "हम अपने इस पावन सफर के अंतिम पायदान पर पहुँच गए हैं! इस ज्ञान को हम अपनी पढ़ाई, काम और दैनिक दिनचर्या में कैसे अपनाएँ?"
        }
      },
      {
        timestamp: "[3:00-10:00]",
        speakerText: {
          [Language.EN]: "Act with absolute honesty and truth (Satya) in minor things. Enjoy your achievements, but let go of painful possessiveness (Tyaktena Bhunjitha). By anchoring yourself in the Atman, you are completely free.",
          [Language.HI]: "दैनिक जीवन में छोटे-छोटे कार्यों में पूर्ण सत्यनिष्ठ रहें। प्रभु द्वारा दी गई जिम्मेदारियों को कुशलता से निभाएं और आंतरिक आनंद में स्थिर रहें।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Beautiful crescendo of classical sitar, flutes and morning tanpura, very uplifting",
      visuals: "A bright glowing morning sunrise shining over flowing crystal river waters, green plants bowing",
      cta: "Live the Upanishad Wisdom!",
      imagePrompt: "A gorgeous morning sunrise over a pristine transparent river, green grass and wild flowers, glowing with life and gold dew, photorealistic 8K."
    },
    overlayText: ["सदाचार और स्वाध्याय (Self-Study)", "ॐ शांति शांति शांति (Om Shanti)", "दिव्य जीवन (Divine Living)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "How do we effectively live Upanishad teachings in modern life?", [Language.HI]: "आधुनिक जीवन में उपनिषदों की शिक्षा को कैसे जिएं?" },
        options: { 
          [Language.EN]: ["By arguing on internet", "By practicing silence, selfless duties, sharing, and truthfulness of character", "By completely ignoring health", "None of these"], 
          [Language.HI]: ["इन्टरनेट पर अपशब्ध बोलकर", "नियमित मौन ध्यान, निष्काम सेवा, दयालुता और सत्य आचरण द्वारा", "स्वास्थ्य की पूरी उपेक्षा करके", "इनमें से कोई नहीं"] 
        },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["A healthy daily schedule should blend activity with silent reflection.", "Respect all life forms knowing the shared unified divine within.", "Live fearlessly knowing your immortal core is safe from worldly storms."],
        [Language.HI]: ["एक स्वस्थ दैनिक जीवन में क्रियाशीलता के साथ शांत एकांत चिंतन अवश्य होना चाहिए।", "सभी जंतुओं और मनुष्यों का आदर करें क्योंकि सबके भीतर एक ही आत्मा जागृत है।", "शांत और निर्भय होकर जिएं क्योंकि सांसारिक तूफानों से आपकी मूल आत्मा कभी नष्ट नहीं हो सकती।"]
      },
      keyTerms: [
        { term: "Shanti (शांति)", meaning: { [Language.EN]: "Supreme cosmic and individual absolute peace.", [Language.HI]: "अंतिम शांत चैतन्य अवस्था।" } }
      ],
      shloka: {
        original: "ॐ असतो मा सद्गमय। तमसो मा ज्योतिर्गमय। मृत्योर्माऽमृतं गमय। ॐ शान्तिः शान्तिः शान्तिः॥",
        translation: {
          [Language.EN]: "Lead me from ignorance to truth. Lead me from darkness to light. Lead me from death to immortality. Om Peace Peace Peace.",
          [Language.HI]: "मुझे असत्य से सत्य की ओर ले जाएं। मुझे अंधकार से प्रकाश की ओर ले जाएं। मुझे मृत्यु से अमरता की ओर ले जाएं। ॐ शांति शांति शांति।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "What does repeating 'Shanti' three times represent?", [Language.HI]: "तीन बार 'शांति' कहने का क्या दार्शनिक आधार है?" },
          options: { [Language.EN]: ["To clear voice", "Removal of three types of suffering (physical, natural, cosmic)", "To call students", "No meaning"], [Language.HI]: ["गला साफ करना", "मनुष्यों के तीन दोषों (दैहिक, दैविक, भौतिक) का निवारण", "विद्यार्थियों को पुकारना", "कोई दार्कनिक अर्थ नहीं"] },
          answer: 1
        }
      ]
    },
    flashcard: {
      question: { [Language.EN]: "What is the ultimate destination of Upanishadic lifestyle?", [Language.HI]: "उपनिषदिक जीवन का परम लक्ष्य क्या है?" },
      answer: { [Language.EN]: "To live in constant awareness of your Atman, loving all beings and acting as a fearless instrument of peace.", [Language.HI]: "हर क्षण स्वयं को आत्मा के रूप में अनुभव करना, सभी जीवों से प्रेम करना और निर्भय शांति दूत बनकर आचरण करना।" }
    }
  }
];
