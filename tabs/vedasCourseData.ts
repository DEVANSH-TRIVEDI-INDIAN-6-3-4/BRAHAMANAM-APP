import { Language } from '../types';

export interface VedasLesson {
  id: number;
  title: { [Language.EN]: string; [Language.HI]: string };
  duration: string;
  objectives: { [Language.EN]: string[]; [Language.HI]: string[] };
  script: {
    timestamp: string;
    speakerText: { [Language.EN]: string; [Language.HI]: string };
  }[];
  productionNotes: {
    bgMusic: string;
    visuals: string;
    cta: string;
    imagePrompt: string;
  };
  overlayText: string[];
  revisionQuiz: {
    question: { [Language.EN]: string; [Language.HI]: string };
    options: { [Language.EN]: string[]; [Language.HI]: string[] };
    answerIndex: number;
  }[];
  pdfNotes: {
    summaryPoints: { [Language.EN]: string[]; [Language.HI]: string[] };
    keyTerms: { term: string; meaning: { [Language.EN]: string; [Language.HI]: string } }[];
    shloka?: { original: string; translation: { [Language.EN]: string; [Language.HI]: string } };
    mcqs: {
      question: { [Language.EN]: string; [Language.HI]: string };
      options: { [Language.EN]: string[]; [Language.HI]: string[] };
      answer: number;
    }[];
  };
  flashcard?: {
    question: { [Language.EN]: string; [Language.HI]: string };
    answer: { [Language.EN]: string; [Language.HI]: string };
  };
}

export const VEDAS_LESSONS: VedasLesson[] = [
  {
    id: 1,
    title: { [Language.EN]: "Lesson 1: What are Vedas?", [Language.HI]: "लेसन 1: वेद क्या हैं" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Understand the definition and root meaning of 'Veda'", "Name the four Vedas and their core topics", "Distinguish between Jnanakanda & Dharma Granthas"],
      [Language.HI]: ["'वेद' शब्द की परिभाषा और मूल अर्थ समझें", "चार वेदों के नाम और उनके मुख्य विषय जानें", "ज्ञानग्रंथ और केवल धर्मग्रंथ के अंतर को पहचानें"]
    },
    script: [
      {
        timestamp: "[0:00-1:30]",
        speakerText: {
          [Language.EN]: "Namaste friends! Welcome to the Introduction to Vedas course. Let us explore what Vedas (Rig-Veda) are. The word 'Veda' comes from the Sanskrit root 'Vid', which means supreme knowledge. They are not merely religious books, but complete repositories of wisdom.",
          [Language.HI]: "नमस्ते दोस्तों! 'वेदों का परिचय' पाठ्यक्रम के इस सफर में आपका स्वागत है। 'वेद' शब्द संस्कृत के 'विद्' धातु से बना है, जिसका अर्थ है – ज्ञान। वेद केवल पूजा-पाठ की किताबें नहीं हैं, बल्कि ये मानव सभ्यता के सबसे प्राचीन ज्ञानग्रंथ हैं।"
        }
      },
      {
        timestamp: "[1:30-4:30]",
        speakerText: {
          [Language.EN]: "There are four primary Vedas: Rig-Veda (mantras), Yajur-Veda (rituals), Sama-Veda (melodies), and Atharva-Veda (daily life & health). Just like a farmer in Harda, Madhya Pradesh needs deep knowledge of soil, seasons, and water to harvest, the Vedas provide us with direct knowledge about nature, life, science, and the cosmos.",
          [Language.HI]: "मुख्य रूप से चार वेद हैं: ऋग्वेद (Rig-Veda) - मन्त्र और सूक्त, यजुर्वेद (Ya-ju-rve-da) - यज्ञ और विधि, सामवेद (Sa-ma-veda) - संगीत और स्वर, और अथर्ववेद (A-thar-va-veda) - दैनिक जीवन और चिकित्सा। जैसे मध्यप्रदेश के हर्दा (Harda) में एक किसान को अच्छी खेती के लिए भूमि, मिट्टी और ऋतु का व्यावहारिक ज्ञान चाहिए, वैसे ही वेद हमें प्रकृति के साथ संतुलन का ज्ञान देते हैं।"
        }
      },
      {
        timestamp: "[4:30-8:00]",
        speakerText: {
          [Language.EN]: "Let's summarize. Vedas represent the ultimate harmony between spirituality (Atman) and humanity. In the next lesson, we will dive deep into the oldest scripture, the Rig-Veda.",
          [Language.HI]: "संक्षेप में कहें तो, वेद आध्यात्मिकता और सांसारिक व्यवहारिकता का अद्भुत संगम हैं। अगले लेसन में हम दुनिया के सबसे पुराने लिखित ग्रंथ – ऋग्वेद की गहराई में उतरेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Soft classical Indian flute & master sitar, low volume background ambient.",
      visuals: "Camera pans slowly over ancient palm-leaf scriptures, showing Narmada River flowing by fields.",
      cta: "Download Lesson 1 PDF Notes & Attempt Quiz",
      imagePrompt: "A digital art scene of an ancient Indian sage reading a glowing manuscript of Vedas under a giant banyan tree, Narmada river flowing nearby, fields of Harda village in background, warm earthy tones, digital art style with warm gold light."
    },
    overlayText: ["वेद = ज्ञान (Knowledge)", "चार वेद: ऋग, यजु, साम, अथर्व", "ज्ञानग्रंथ + व्यावहारिक विज्ञान"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What is the root Sanskrit meaning of the word 'Veda'?", [Language.HI]: "'वेद' शब्द का मूल संस्कृत अर्थ क्या है?" },
        options: { [Language.EN]: ["To Know / Knowledge", "Rituals", "Music", "Rules"], [Language.HI]: ["जानना / परम ज्ञान", "कर्मकांड", "संगीत", "कानून"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "How many Vedas are there in total?", [Language.HI]: "कुल कितने वेद हैं?" },
        options: { [Language.EN]: ["Three", "Four", "Five", "Two"], [Language.HI]: ["तीन", "चार", "पांच", "दो"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["The term Veda represents deep eternal cosmic knowledge.", "Four branches cover ceremonies, melody, prayers, and health science.", " Vedas maintain regular focus on environmental balance and human welfare."],
        [Language.HI]: ["वेद का अर्थ सर्वोच्च शाश्वत ज्ञान है जो समय से परे है।", "चार विभाग मुख्य रूप से प्रार्थना, अनुष्ठान, संगीत और दैनिक आयुर्वेद विज्ञान को दर्शाते हैं।", "वेदों में पर्यावरण संरक्षण और समाज के तालमेल पर विशेष बल दिया गया है।"]
      },
      keyTerms: [
        { term: "Vid (विद्)", meaning: { [Language.EN]: "Sanskrit root meaning to know or comprehend.", [Language.HI]: "संस्कृत का मूल धातु जिसका अर्थ जानना या समझना है।" } },
        { term: "Rig (ऋग्)", meaning: { [Language.EN]: "Praise or verse containing sacred words.", [Language.HI]: "स्तुति या मन्त्र जिनमे पवित्र शब्द निहित हैं।" } }
      ],
      shloka: {
        original: "ॐ असतो मा सद्गमय। तमसो मा ज्योतिर्गमय। मृत्योर्माऽमृतं गमय॥",
        translation: {
          [Language.EN]: "Lead me from ignorance to truth; Lead me from darkness to light; Lead me from death to immortality.",
          [Language.HI]: "मुझे असत्य से सत्य की ओर ले चलें; मुझे अंधकार से प्रकाश की ओर ले चलें; मुझे मृत्यु से अमरता की ओर ले चलें।"
        }
      },
      mcqs: [
        {
          question: { [Language.EN]: "Which section of Vedas deals with melodies and chanting?", [Language.HI]: "वेदों का कौन सा भाग संगीत और गीतों से संबंधित है?" },
          options: { [Language.EN]: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"], [Language.HI]: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"] },
          answer: 2
        }
      ]
    }
  },
  {
    id: 2,
    title: { [Language.EN]: "Lesson 2: Rigveda Introduction", [Language.HI]: "लेसन 2: ऋग्वेद परिचय" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Identify Rigveda as the oldest literary heritage of humanity", "Recall 10 Mandalas, 1028 Suktas, and 10,462 mantras", "Understand the significance of Gayatri Mantra and Nasadiya Sukta"],
      [Language.HI]: ["ऋग्वेद को दुनिया का सबसे प्राचीन ज्ञानग्रंथ मानें", "10 मण्डल, 1028 सूक्त और 10,462 मन्त्रों की संरचना समझें", "गायत्री मन्त्र और सृष्टि उत्पत्ति के नासदीय सूक्त का महत्व जानें"]
    },
    script: [
      {
        timestamp: "[0:00-1:30]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 2! Today we discuss the oldest scripture known to mankind: the Rig-Veda (Rig-Veda). It is set in pristine, ancient poetic meters.",
          [Language.HI]: "नमस्कार दोस्तों! दूसरे लेसन में आपका स्वागत है। आज हम बात करेंगे मानव जाति के सबसे प्राचीन काव्यमयी धरोहर – ऋग्वेद (Rig-Veda) की।"
        }
      },
      {
        timestamp: "[1:30-5:00]",
        speakerText: {
          [Language.EN]: "Rig-Veda contains 10 sections called Mandalas, 1028 hymnal Suktas, and 10,462 rich mantras. The famous Gayatri Mantra is located in the 3rd Mandala. Just like the continuous water of river Narmada in our Harda district nourishes the crops of MP without stopping, the holy mantras of Rigveda have served to quench the spiritual thirst of humanity for millennia. It also contains the Nasadiya Sukta, which talks about the origin of the cosmos.",
          [Language.HI]: "ऋग्वेद में 10 मण्डल, 1028 सूक्त और 10,462 मन्त्र संकलित हैं। प्रसिद्ध गायत्री मन्त्र इसी के तीसरे मण्डल में उल्लेखित है। जैसे हमारे हर्दा जिले से बहने वाली नर्मदा नदी की धारा बिना रुके मध्य प्रदेश के खेतों को सींचती है, वैसे ही ऋग्वेद के मन्त्रों ने सदियों से मानव चेतना को ज्ञान से अभिषिक्त किया है। इसमें सृष्टि की उत्पत्ति पर विचार करने वाला महान 'नासदीय सूक्त' भी है, जो विज्ञान और दर्शन की वैज्ञानिक व्याख्या करता है।"
        }
      },
      {
        timestamp: "[5:00-8:00]",
        speakerText: {
          [Language.EN]: "Rigveda teaches us synchronization and brotherhood. In the next lesson, we will look at Yajurveda, which details the practice of Yajnas.",
          [Language.HI]: "ऋग्वेद हमें सामंजस्य और आपसी भ्रातृत्व सिखाता है। अगले लेसन में हम यजुर्वेद और यज्ञ विधियों की चर्चा करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Vedic chanting and slow strings, deep resonance.",
      visuals: "Visuals of sun rising over a valley with sages chanting.",
      cta: "Explore Rigveda Translations and Download Lesson 2 PDF",
      imagePrompt: "A majestic golden sunrise rising behind distant snowy mountains, an open Rigveda birch-bark scripture resting on a platform with glowing light, hyperrealistic 4K digital art with saffron accents."
    },
    overlayText: ["ऋग्वेद: सबसे प्राचीन ग्रंथ", "10 मण्डल (Mandalas), 1028 सूक्त (Suktas)", "गायत्री मन्तर: तृतीय मण्डल", "नासदीय सूक्त: ब्रह्मांडीय उत्पत्ति"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "In which Mandala of Rigveda is the Gayatri Mantra found?", [Language.HI]: "ऋग्वेद के किस मण्डल में गायत्री मन्त्र मिलता है?" },
        options: { [Language.EN]: ["1st Mandala", "3rd Mandala", "10th Mandala", "5th Mandala"], [Language.HI]: ["प्रथम मण्डल", "तृतीय मण्डल", "दसवां मण्डल", "पांचवां मण्डल"] },
        answerIndex: 1
      },
      {
        question: { [Language.EN]: "How many total Suktas (hymns) does the Rigveda contain?", [Language.HI]: "ऋग्वेद में कुल कितने सूक्त हैं?" },
        options: { [Language.EN]: ["1000", "1028", "10462", "500"], [Language.HI]: ["1000", "1028", "10462", "500"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Rigveda is classified as the compilation of prayers praising deities.", "It showcases advanced philosophical speculation in Nasadiya Sukta.", "The text emphasizes cooperative assembly (Sangathan) and shared growth."],
        [Language.HI]: ["ऋग्वेद मूल रूप से देवताओं की स्तुति में रचे गए मंत्रों का संग्रह है।", "इसमें नासदीय सूक्त के रूप में सृष्टि उत्पत्ति का वैज्ञानिक दर्शन मिलता है।", "यह ग्रंथ सामूहिक संवाद, एकता और कल्याण पर विशेष प्रकाश डालता है।"]
      },
      keyTerms: [
        { term: "Mandala (मण्डल)", meaning: { [Language.EN]: "One of the ten books/chapters of the Rigveda.", [Language.HI]: "ऋग्वेद के दस मुख्य भागों या अध्यायों में से एक।" } },
        { term: "Sukta (सूक्त)", meaning: { [Language.EN]: "A group of Vedic mantras; literally means well-spoken words.", [Language.HI]: "वैदिक मन्त्रों का समूह, जिसका शाब्दिक अर्थ है – सुंदर उक्ति।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which Sukta in Rigveda inquiries into cosmic creation?", [Language.HI]: "ऋग्वेद का कौन सा सूक्त सृष्टि की उत्पत्ति पर प्रश्न उठाता है?" },
          options: { [Language.EN]: ["Purusha Sukta", "Gayatri Sukta", "Nasadiya Sukta", "Saraswati Sukta"], [Language.HI]: ["पुरुष सूक्त", "गायत्री सूक्त", "नासदीय सूक्त", "सरस्वती सूक्त"] },
          answer: 2
        }
      ]
    }
  },
  {
    id: 3,
    title: { [Language.EN]: "Lesson 3: Yajurveda Introduction", [Language.HI]: "लेसन 3: यजुर्वेद परिचय" },
    duration: "7 min",
    objectives: {
      [Language.EN]: ["Learn how Yajurveda is dedicated to Yajnas and rituals", "Contrast Shukla and Krishna Yajurveda", "Discover Rudram and Mrityunjaya connections"],
      [Language.HI]: ["यजुर्वेद किस प्रकार यज्ञ और अनुष्ठानों से जुड़ा है जानें", "शुक्ल यजुर्वेद और कृष्ण यजुर्वेद के बीच का अंतर समझें", "रुद्रम और महामृत्युंजय मन्त्र की कड़ियों को जानें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Namaste! In Lesson 3, we dive into Yajur-Veda, which is the guidebook of Vedic rites, fire sacrifices (Yajna), and scientific geometry.",
          [Language.HI]: "प्रणाम दोस्तों! तीसरे लेसन में हम जानेंगे यजुर्वेद (Ya-ju-rve-da) के बारे में, जो वैज्ञानिक यज्ञों, वेदियों और क्रियाशील अनुष्ठानों का मुख्य मार्गदर्शक है।"
        }
      },
      {
        timestamp: "[1:00-4:30]",
        speakerText: {
          [Language.EN]: "Yajurveda is divided into two parts: Shukla (White) and Krishna (Black) Yajurveda. It contains formulas for constructing Yajnasalas. Think of how we in MP construct temporary pavilions for big local block festivals or temple offerings in Harda; similarly, the Yajurveda provides exact mathematical blueprints for building altars using geometrical designs.",
          [Language.HI]: "यजुर्वेद के दो मुख्य भेद हैं: शुक्ल यजुर्वेद और कृष्ण यजुर्वेद। इसमें यज्ञ वेदी बनाने के लिए सुंदर ज्यामितीय रेखाचित्र और मन्त्र दिए गए हैं। उदाहरण के तौर पर जैसे हमारे हर्दा में बड़े त्योहारों या भागवत कथा के लिए विशेष यज्ञ मंडप बनाए जाते हैं, यजुर्वेद ठीक वैसा ही सटीक गणितीय और वैज्ञानिक ढांचा सदियों पहले से ही प्रदान करता है।"
        }
      },
      {
        timestamp: "[4:30-7:00]",
        speakerText: {
          [Language.EN]: "This Veda houses Sri Rudram, and is deeply linked to the Maha Mrityunjaya mantra. In next lesson, dynamic melodic Sama-Veda will be introduced.",
          [Language.HI]: "इसी वेद में शिव की स्तुतिरूप 'श्री रुद्रम्' समाहित है जो 'महामृत्युंजय मंत्र' से जुड़ा है। अगले अध्याय में हम सामवेद के संगीत नादों में चलेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Warm veena string solos and ritual fire sound effects.",
      visuals: "A small sacred fire pit (Havan Kund) being lit with ghee offerings, smoke patterns mimicking geometry.",
      cta: "Learn Yajna Geometry & Download Lesson 3 PDF",
      imagePrompt: "A sacred fire yajna ritual in an ancient open stone pavilion, flames rising upward reflecting golden embers, geometrical patterns, digital art, Indian oil painting rendering."
    },
    overlayText: ["यजुर्वेद: यज्ञ और कर्मकांड सूत्र", "शुक्ल यजुर्वेद (Shukla) + कृष्ण यजुर्वेद (Krishna)", "शिव आराधना: श्री रुद्रम्", "यज्ञ वेदियों का ज्यामितीय गणित"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which Veda emphasizes formulas of building fire altars?", [Language.HI]: "अग्निकुंड वेदियों के निर्माण सूत्रों पर किस वेद में बल दिया गया है?" },
        options: { [Language.EN]: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"], [Language.HI]: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"] },
        answerIndex: 1
      },
      {
        question: { [Language.EN]: "What are the two major divisions of Yajurveda called?", [Language.HI]: "यजुर्वेद के दो प्रमुख भाग कौन से हैं?" },
        options: { [Language.EN]: ["Shukla & Krishna", "Purva & Uttara", "Samhita & Aranyaka", "Jnana & Karma"], [Language.HI]: ["शुक्ल और कृष्ण", "पूर्व और उत्तर", "संहिता और आरण्यक", "ज्ञान और कर्म"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Yajurveda offers instructions on worship structure.", "Highly scientific links to geometry, calculation and architectural planning.", "Includes prayers seeking universal sound health and community cooperation."],
        [Language.HI]: ["यजुर्वेद पूजा विधियों और भौतिक यज्ञ संरचनाओं के क्रियान्वयन का निर्देश देता है।", "इसका ज्यामिति, रेखागणित और निर्माण योजना से गहरा वैज्ञानिक संबंध है।", "यह मानव मात्र की आरोग्य प्राप्ति और सुखद समन्वय की प्रार्थनाओं से युक्त है।"]
      },
      keyTerms: [
        { term: "Yajna (यज्ञ)", meaning: { [Language.EN]: "Deed of worship or scientific sacrificial offerings in a holy fire.", [Language.HI]: "हवन, देवपूजन, परोपकार और औषधीय द्रव्यों का अग्नि में समर्पण।" } },
        { term: "Shukla (शुक्ल)", meaning: { [Language.EN]: "Literally means 'white' or pure, referring to the clear poetic prose order.", [Language.HI]: "शाब्दिक अर्थ 'उजला/श्वेत', जो सुव्यवस्थित पद्य-रूप मन्त्रों को दर्शाता है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What sacred chants are contained within the Yajurveda?", [Language.HI]: "यजुर्वेद में कौन सी सुप्रसिद्ध शिव स्तुति पाई जाती है?" },
          options: { [Language.EN]: ["Gayatri Mantra", "Sri Rudram", "Purusha Sukta", "Aham Brahmasmi"], [Language.HI]: ["गायत्री मन्त्र", "श्री रुद्रम्", "पुरुष सूक्त", "अहम् ब्रह्मास्मि"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 4,
    title: { [Language.EN]: "Lesson 4: Samaveda Introduction", [Language.HI]: "लेसन 4: सामवेद परिचय" },
    duration: "6 min",
    objectives: {
      [Language.EN]: ["Understand Samaveda as the origin of Indian classical music", "Recognize its derivation of melodies from Rigvedic mantras", "Learn about the Udgata singer priest and sound vibrations"],
      [Language.HI]: ["सामवेद को भारतीय शास्त्रीय संगीत का उद्गम स्रोत मानें", "समझें कि कैसे इसके राग और स्वर ऋग्वेद के मंत्रों पर आधारित हैं", "उद्गाता ऋषि और पवित्र ध्वनि कम्पनों का महत्व समझें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 4! Today we explore Sama-Veda, the sweet singing source of Indian classical music, ragas, and chants.",
          [Language.HI]: "नमस्ते! जीवन को संगीत से सजाने वाले चौथे लेसन में आपका स्वागत है। आज हम पढ़ेंगे सामवेद (Sa-ma-veda) के बारे में, जो भारतीय शास्त्रीय संगीत का उद्गम है।"
        }
      },
      {
        timestamp: "[1:00-3:30]",
        speakerText: {
          [Language.EN]: "Sama-Veda takes verses from Rigveda and teaches how to sing them in specific melodies. Think of a devotional Bhajan sung at Narmada Ghats in Harda. The same text, when spoken normally, is simple; but when sung with classical Ragas (melodies), it touches the depths of the heart. Sama-Veda is exactly that spiritual songbook.",
          [Language.HI]: "सामवेद ऋग्वेद के मन्त्रों को लेकर उन्हें मधुर रागों में गाना सिखाता है। जैसे हमारे हर्दा में नर्मदा घाट पर जब सामान्य भजन को राग और सुर के साथ गाया जाता है, तो वह सीधा हृदय को छूता है। सामवेद भी ऋग्वेद के मन्त्रों को गायन योग्य सुरों (साम) में ढालने वाला दिव्य ग्रंथ है।"
        }
      },
      {
        timestamp: "[3:30-6:00]",
        speakerText: {
          [Language.EN]: "The singing priest is called Udgata. It proves how profound sound vibrations can heal the mind. Next up, we will meet Atharvaveda – the guide of daily life.",
          [Language.HI]: "इस वेद का गायन करने वाले पुरोहित को 'उद्गाता' कहते हैं। यह सिद्ध करता है कि ध्वनि कम्पन किस प्रकार चित्त को शांत कर सकते हैं। अगले लेसन में हम दैनिक दिनचर्या और अथर्ववेद का अध्ययन करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Traditional bamboo flute and strings, deep resonant drone.",
      visuals: "A musician singing warmly on a temple platform with classical instruments like the veena and tanpura.",
      cta: "Listen to Vedic Chanting Melodies & Download Lesson 4 PDF",
      imagePrompt: "A peaceful classical Indian saint playing a traditional wooden Veena on the banks of a serene river, warm golden setting sun, misty air, digital painting style."
    },
    overlayText: ["सामवेद: संगीत का आधार", "ऋग्वेद से चुने गए मन्त्र", "उद्गाता पुरोहित (The Chanting Sage)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which Veda is known as the origin of Indian Classical Music?", [Language.HI]: "किस वेद को भारतीय शास्त्रीय संगीत की जननी माना जाता है?" },
        options: { [Language.EN]: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"], [Language.HI]: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"] },
        answerIndex: 2
      },
      {
        question: { [Language.EN]: "What is the priest who sings the Samaveda hymns called?", [Language.HI]: "सामवेद के मन्त्रों का गायन करने वाले पुरोहित क्या कहलाते हैं?" },
        options: { [Language.EN]: ["Hota", "Adhvaryu", "Udgata", "Brahma"], [Language.HI]: ["होता", "अध्वर्यु", "उद्गाता", "ब्रह्मा"] },
        answerIndex: 2
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Samaveda converts basic mantras of Rigveda into beautiful vocal nodes.", "Deeply integrated with therapy using natural vibration and sound frequencies.", "Krishna mentions inside Bhagavad Gita: 'Of the Vedas, I am Samaveda.'"],
        [Language.HI]: ["सामवेद ऋग्वेद के मन्त्रों को मधुर गायन और स्वरों में रूपांतरित करता है।", "इसका गहरा सम्बन्ध नाद विज्ञान, ध्वनि कम्पन और मानसिक उपचार से है।", "स्वयं भगवान श्रीकृष्ण ने गीता में कहा है कि – 'वेदों में मैं सामवेद हूँ।'"]
      },
      keyTerms: [
        { term: "Saman (सामन्)", meaning: { [Language.EN]: "A song, melody or chanting tune.", [Language.HI]: "एक पवित्र गीत, तान या गायन की धुन।" } },
        { term: "Svara (स्वर)", meaning: { [Language.EN]: "Musical note or pitch frequency system.", [Language.HI]: "संगीत का स्वर या विशिष्ट सुर पद्धति।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "In the Gita, which Veda does Sri Krishna identify himself with?", [Language.HI]: "श्रीमद्भगवद्गीता में श्री कृष्ण ने स्वयं को कौन सा वेद बताया है?" },
          options: { [Language.EN]: ["Rig", "Yajur", "Sama", "Atharva"], [Language.HI]: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"] },
          answer: 2
        }
      ]
    }
  },
  {
    id: 5,
    title: { [Language.EN]: "Lesson 5: Atharvaveda Introduction", [Language.HI]: "लेसन 5: अथर्ववेद परिचय" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Understand Atharvaveda as the handbook of daily life", "Discover its links to Ayurveda and organic medicine", "Learn about 20 Kandas and Brahmaveda"],
      [Language.HI]: ["अथर्ववेद को दैनिक जीवन और व्यावहारिक अनुभवों का मार्गदर्शक मानें", "इसका आयुर्वेद, कृषि विज्ञान और औषधि से संबंध जानें", "20 काण्डों और ब्रह्मवेद के इतिहास को समझें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Namaste. Lesson 5 brings us to Atharva-Veda, which focuses directly on daily life, chemistry, herbs, Ayurveda, house building, and community peace.",
          [Language.HI]: "पांचवें लेसन में आपका स्वागत है। आज हम बात करेंगे चौथे वेद – अथर्ववेद (A-thar-va-veda) की, जिसका संबंध हमारे प्रत्यक्ष जीवन, जड़ी-बूटी, आयुर्वेद और गृहस्थ जीवन से है।"
        }
      },
      {
        timestamp: "[1:00-4:30]",
        speakerText: {
          [Language.EN]: "Atharvaveda contains 20 Kandas and focuses heavily on cures for illnesses. Let's look at a local Harda village market. Farmers look for exact botanical answers to save their crops or herbal concoctions (Kadha) to heal children from common flu; similarly, the Atharvaveda serves as an ancient encyclopedia of botany, ecology, and daily household prosperity.",
          [Language.HI]: "अथर्ववेद में 20 काण्ड हैं और इसका मुख्य बल रोग-निवारण और औषधियों पर है। उदाहरण के लिए, जैसे हमारे हर्दा (Harda) के ग्रामीण हाट-बाजारों में लोग फसलों की सुरक्षा और बच्चों की सर्दी-खांसी के लिए देसी जड़ी-बूटियों (काढ़ा) की तलाश करते हैं, वैसे ही अथर्ववेद में हमारी पृथ्वी, पर्यावरण, वनस्पति अनुसंधान और उत्तम स्वास्थ्य का ज्ञान निहित है।"
        }
      },
      {
        timestamp: "[4:30-8:00]",
        speakerText: {
          [Language.EN]: "This Veda is also known as Brahmaveda because it addresses the supreme director priest, Brahma. Excellent! In the next lesson, we will learn about Vedic Sanskrit and its beautiful musical tonal accents.",
          [Language.HI]: "इसे 'ब्रह्मवेद' भी कहा जाता है क्योंकि यह यज्ञ का निरीक्षण करने वाले मुख्य ब्रह्मा जी से संबंध रखता है। अगले लेसन में हम वेदों की प्राचीन भाषा (वैदिक संस्कृत) और उसके अद्भुत स्वरों को जानेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Earthy, organic acoustic sounds, folk flute, very gentle.",
      visuals: "Visuals of green medicinal herbs, tulsi leaves, a clean homestead garden in an Indian village.",
      cta: "Sponsor Herbal Studies & Download Lesson 5 PDF Notes",
      imagePrompt: "A dense organic herb garden with early morning dew on tulsi and neem leaves, glowing golden sunlight, a wooden shelf with traditional clay pots, realistic 4K digital art."
    },
    overlayText: ["अथर्ववेद: दैनिक जीवन और आयुर्वेद", "20 काण्ड (20 Kandas)", "आरोग्य + पर्यावरण चेतना", "ब्रह्मवेद (The Master Guide)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which ancient medical science has its roots in the Atharvaveda?", [Language.HI]: "किस प्राचीन चिकित्सा पद्धति का मूल स्रोत अथर्ववेद माना जाता है?" },
        options: { [Language.EN]: ["Ayurveda", "Acupuncture", "Siddha", "Unani"], [Language.HI]: ["आयुर्वेद", "एक्यूपंक्चर", "सिद्ध", "यूनानी"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "How many Kandas (sections) are there in Atharvaveda?", [Language.HI]: "अथर्ववेद में कुल कितने काण्ड हैं?" },
        options: { [Language.EN]: ["10", "20", "30", "15"], [Language.HI]: ["10", "20", "30", "15"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Atharvaveda focuses on physical healing, protection, and positive family values.", "Contains rich hymns praising Earth as mother: 'Bhumi Mata Putroham Prithivyah'.", "Provides early models of community hygiene and pure water restoration."],
        [Language.HI]: ["अथर्ववेद शारीरिक स्वास्थ्य, घरेलू संबंधों और शांतिपूर्ण सह-अस्तित्व पर केंद्रित है।", "इसमें प्रसिद्ध भूमिसूक्त है जो पृथ्वी को माता मानता है – 'माता भूमिः पुत्रोऽहं पृथिव्याः'।", "यह स्वस्थ समुदाय, स्वच्छ जल संग्रहण और सामाजिक स्वच्छता के उपाय प्रस्तुत करता है।"]
      },
      keyTerms: [
        { term: "Bheshaja (भेषज)", meaning: { [Language.EN]: "A medicine, curative formulation or herbal drug.", [Language.HI]: "औषधि, जड़ी-बूटी या किसी रोग की रोक-थाम का उपचार।" } },
        { term: "Bhumi Sukta (भूमिसूक्त)", meaning: { [Language.EN]: "Hymn in Atharvaveda dedicated to Mother Earth and nature conservation.", [Language.HI]: "अथर्ववेद का वह सूक्त जो धरती माता की स्तुति और पर्यावरण संरक्षण पर बात करता है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which Veda contains the famous declaration 'Earth is my mother, I am her child'?", [Language.HI]: "प्रसिद्ध घोषणा 'पृथ्वी मेरी माता है और मैं उसका पुत्र हूँ' किस वेद में है?" },
          options: { [Language.EN]: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"], [Language.HI]: ["ऋग्वेद", "यजुर्वेद", "सामवेद", "अथर्ववेद"] },
          answer: 3
        }
      ]
    }
  },
  {
    id: 6,
    title: { [Language.EN]: "Lesson 6: The Language of Vedas", [Language.HI]: "लेसन 6: वेदों की भाषा (वैदिक संस्कृत)" },
    duration: "7 min",
    objectives: {
      [Language.EN]: ["Contrast Vedic Sanskrit with Classical Sanskrit", "Understand the three accents: Udatta, Anudatta, and Svarita", "Appreciate how correct acoustics preserve meaning"],
      [Language.HI]: ["वैदिक संस्कृत और बाद की लौकिक संस्कृत के अंतर को समझें", "तीन स्वरों का परिचय पाएं: उदात्त, अनुदात्त और स्वरित", "ध्वनि शास्त्र (acoustics) की शुद्धता का महत्व जानें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 6! Today we study Vedic Sanskrit, which is different from Classical Sanskrit used by Kalidasa; it is highly musical, vibrant, and precise.",
          [Language.HI]: "छठे लेसन में स्वागत है दोस्तों! आज हम बात करेंगे वेदों की अलौकिक भाषा – वैदिक संस्कृत (Vedic Sanskrit) की, जो बाद की लौकिक संस्कृत से कहीं अधिक काव्यात्मक और संगीतमय है।"
        }
      },
      {
        timestamp: "[1:05-4:20]",
        speakerText: {
          [Language.EN]: "Vedic Sanskrit uses three primary pitch accents: Udatta (high), Anudatta (low), and Svarita (circumflex). In Harda, MP, when we call someone from across the village street, our voice naturally goes up and down to change meaning. In Vedas, changing pitch completely alters the meaning. That is why chants require strict oral preservation.",
          [Language.HI]: "वैदिक संस्कृत में मुख्यतः तीन स्वर विन्यास या लहजे होते हैं: उदात्त (उंचा स्वर), अनुदात्त (नीचा स्वर), और स्वरित (मध्यम स्वर)। जैसे हमारे ग्रामीण मध्य प्रदेश या हर्दा में जब हम दूर खड़े किसी व्यक्ति को आवाज देते हैं, तो हमारे सुर बदलते हैं जिससे बात का अर्थ स्पष्ट होता है। वेदों में भी स्वर बदलने से मन्त्र का अर्थ बदल जाता है, इसीलिए इनका प्राचीनकाल से ही सटीक उच्चारण सीखा जाता है।"
        }
      },
      {
        timestamp: "[4:20-7:00]",
        speakerText: {
          [Language.EN]: "Acoustics were the ancient science to keep information clean. In the next lesson, we will see the four layers of Vedic Literature: Samhita, Brahmana, Aranyaka, and Upanishads.",
          [Language.HI]: "ध्वनि विज्ञान मन्त्रों की सत्यता बनाए रखने की प्राचीन वैज्ञानिक विधि थी। अगले लेसन में हम वेदों के चार मुख्य स्तरों: संहिता, ब्राह्मण, आरण्यक और उपनिषद् की चर्चा करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Solo Indian flute mimicking Udatta and Anudatta intervals, simple and clean.",
      visuals: "Interactive text transitions showing accent markers (swara lines) moving over Sanskrit letters.",
      cta: "Download Lesson 6 Pronunciation Guide PDF",
      imagePrompt: "An elegant sheet of handwritten Sanskrit manuscript, golden letters with subtle accent marks visible above and below text, ancient warm paper texture, microscopic 4K view."
    },
    overlayText: ["वैदिक संस्कृत: काव्यात्मक और संगीतमय", "तीन स्वर: उदात्त, अनुदात्त, स्वरित", "उच्चारण शुद्धता = अर्थ की रक्षा"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What are the three core tonal accents of Vedic Sanskrit?", [Language.HI]: "वैदिक संस्कृत के तीन स्वर भेद कौन से हैं?" },
        options: { [Language.EN]: ["Udatta, Anudatta, Svarita", "Rig, Yajur, Sama", "Udgata, Hota, Brahma", "Alpa, Madhya, Dirgha"], [Language.HI]: ["उदात्त, अनुदात्त, स्वरित", "ऋग, यजु, साम", "उद्गाता, होता, ब्रह्मा", "अल्प, मध्य, दीर्घ"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "How does pitch shift affect Vedic mantras?", [Language.HI]: "वैदिक मंत्रों में स्वर बदलने से क्या प्रभाव पड़ता है?" },
        options: { [Language.EN]: ["It shifts or completely destroys the meaning", "It has zero impact", "It changes speed from slow to fast", "It only affects English meanings"], [Language.HI]: ["इसका मंत्र के अर्थ पर भारी प्रभाव पड़ता है या अर्थ बदल जाता है", "इससे कोई फर्क नहीं पड़ता", "इससे गति धीमी या तेज हो जाती है", "यह केवल अंग्रेजी के अर्थ को प्रभावित करता है"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Vedic Sanskrit is fluid and rich in grammatical forms.", "Accents act like musical scores ensuring text safety through centuries.", "Vocalization serves spiritual alignment of personal consciousness."],
        [Language.HI]: ["वैदिक संस्कृत व्याकरण की दृष्टि से अत्यधिक समृद्ध और अत्यंत व्यावहारिक है।", "इसके स्वर चिन्हांकन संगीत सुरों की तरह कार्य करते हैं जो मंत्रों को शुद्ध रखते हैं।", "इन तरंगों का सही उच्चारण मन और मस्तिष्क की तरंगों को संतुलित करता है।"]
      },
      keyTerms: [
        { term: "Udatta (उदात्त)", meaning: { [Language.EN]: "Sanskrit term representing raised high pitch tone.", [Language.HI]: "वैदिक स्वर प्रणाली में ऊंचे और स्पष्ट स्वर को कहते हैं।" } },
        { term: "Swara (स्वर)", meaning: { [Language.EN]: "The pitch or intonation system in phonetics.", [Language.HI]: "ध्वनि की तीव्रता और चढ़ाव-उतार की प्रणाली।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which accent represents the low baseline pitch in Vedic Sanskrit?", [Language.HI]: "वैदिक संस्कृत में नीचे वाले मूल स्वर को क्या कहते हैं?" },
          options: { [Language.EN]: ["Udatta", "Anudatta", "Svarita", "Pratishatya"], [Language.HI]: ["उदात्त", "अनुदात्त", "स्वरित", "प्रतिशाख्य"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 7,
    title: { [Language.EN]: "Lesson 7: Structure of Vedic Literature (Four Layers)", [Language.HI]: "लेसन 7: संहिता, ब्राह्मण, आरण्यक, उपनिषद्" },
    duration: "9 min",
    objectives: {
      [Language.EN]: ["Define Samhita, Brahmana, Aranyaka, and Upanishad", "Contrast Karmakanda (action/ritual) with Jnanakanda (wisdom/philosophy)", "See the chronological evolution of sacred thought"],
      [Language.HI]: ["संहिता, ब्राह्मण, आरण्यक और उपनिषद् के स्वरूप को समझें", "कर्मकाण्ड (अनुष्ठान) और ज्ञानकाण्ड (सत्य दर्शन) के अंतर को जानें", "ज्ञान के वैदिक क्रमिक विकास को पहचानें"]
    },
    script: [
      {
        timestamp: "[0:00-1:30]",
        speakerText: {
          [Language.EN]: "Namaste! In Lesson 7, we study how each Veda consists of four distinct layers mapping the journey of human life: Samhita, Brahmana, Aranyaka, and Upanishad.",
          [Language.HI]: "नमस्ते प्रिय दोस्तों! आज सातवें लेसन में हम समझेंगे कि हर वेद के भीतर चेतना के विकास के चार विशिष्ट स्तर होते हैं: संहिता, ब्राह्मण, आरण्यक और अंततः उपनिषद्।"
        }
      },
      {
        timestamp: "[1:30-5:30]",
        speakerText: {
          [Language.EN]: "Samhitas are pure mantras; Brahmanas explain rituals; Aranyakas are forest texts for reflection; Upanishads contain the highest absolute philosophy. Just like a student in MP starts learning in a local primary school, then matures to high school, and finally enters degree research, a person's life evolves from active action (Karmakanda - Samhita/Brahmana) into deep inward thinking (Jnanakanda - Upanishads).",
          [Language.HI]: "संहिता मन्त्रों का मूल संग्रह है; ब्राह्मण ग्रंथ अनुष्ठान सिखाते हैं; आरण्यक एकांत चिंतन के ग्रंथ हैं; और उपनिषद् जीवन के सर्वोच्च दार्शनिक ज्ञान का भंडार हैं। उदाहरण के तौर पर जैसे मध्य प्रदेश का कोई विद्यार्थी पहले प्राथमिक पाठशाला जाता है, फिर हाई स्कूल में अनुभव लेता है, और अंत में विश्वविद्यालय में शोध कार्य करता है; ठीक वैसे ही वैदिक जीवन कर्मकाण्ड (संहिता-ब्राह्मण) से परिपक्व होकर अध्यात्म के शिखर ज्ञानकाण्ड (उपनिषद्) तक पहुंचता है।"
        }
      },
      {
        timestamp: "[5:30-9:00]",
        speakerText: {
          [Language.EN]: "This systematic structure takes you from basic outer actions to inner cosmic self-realization. In the next lesson, we will see how this vast scripture survived without written books – the Guru-Shishya tradition.",
          [Language.HI]: "यह वैज्ञानिक क्रम हमें बाहरी नियमों से उठाकर आंतरिक अध्यात्म की ओर ले जाता है। अगले अध्याय में हम बिना किताबों के वेदों को सुरक्षित रखने वाली – गुरु-शिष्य परंपरा का रहस्य समझेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Devotional tanpura and veena, slowly rising in energy.",
      visuals: "A diagrammatic layout showing a tree growing with roots as Samhita and fruits as Upanishads.",
      cta: "View Interactive Layer Map & Download Lesson 7 PDF Notes",
      imagePrompt: "An artistic representation of a ancient forest grove with golden rays filtering through tall trees, four steps of stone leading to a high light source, digital art, meditative calm atmosphere."
    },
    overlayText: ["संहिता (Samhita) - मंत्र संग्रह", "ब्राह्मण (Brahmana) - यज्ञ व्याख्या", "आरण्यक (Aranyaka) - वन चिंतन", "उपनिषद् (Upanishad) - अंत ज्ञानकाण्ड"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which layer of the Vedas contains pure mantras?", [Language.HI]: "वेदों के किस स्तर में शुद्ध मंत्र संकलित हैं?" },
        options: { [Language.EN]: ["Samhita", "Brahmana", "Aranyaka", "Upanishad"], [Language.HI]: ["संहिता", "ब्राह्मण", "आरण्यक", "उपनिषद्"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "To which kanda (section) do the Upanishads belong?", [Language.HI]: "उपनिषद् किस काण्ड (अनुभाग) के अन्तर्गत आते हैं?" },
        options: { [Language.EN]: ["Karmakanda (Action)", "Jnanakanda (Wisdom)", "Upa-Kanda (Sub-rituals)", "None of the above"], [Language.HI]: ["कर्मकाण्ड", "ज्ञानकाण्ड", "उपा-काण्ड", "इनमे से कोई नहीं"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Samhita and Brahmana form the active external worship guide of early Veda.", "Aranyaka bridges external fire sacrifice into interior psychological study.", "Upanishad means sitting close to the guru to learn deep self truths (Atman)."],
        [Language.HI]: ["संहिता और ब्राह्मण यज्ञ की बाहरी विधियों और पूजा के नियामक हैं।", "आरण्यक बाहरी यज्ञ को आंतरिक मानसिक ध्यान में बदलने की कड़ी है।", "उपनिषद् का अर्थ गुरु के समीप बैठकर परम सत्य और आत्मा के गूढ़ रहस्य को सीखना है।"]
      },
      keyTerms: [
        { term: "Karmakanda (कर्मकाण्ड)", meaning: { [Language.EN]: "The division of Vedas centered on actions, rituals, and ceremonies.", [Language.HI]: "वेदों का वह भाग जो क्रियाशील यज्ञों, कर्तव्यों और आचरण पर टिका है।" } },
        { term: "Jnanakanda (ज्ञानकाण्ड)", meaning: { [Language.EN]: "The contemplative, philosophical essence ending in final liberation.", [Language.HI]: "चिन्तनप्रधान भाग जिसमें तत्वज्ञान और मोक्ष पर चर्चा होती है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which section constitutes the conceptual crown (Vedanta) of Vedic literature?", [Language.HI]: "वैदिक साहित्य का दार्शनिक मुकुट (वेदांत) किसे माना जाता है?" },
          options: { [Language.EN]: ["Samhita", "Brahmana", "Aranyaka", "Upanishads"], [Language.HI]: ["संहिता", "ब्राह्मण", "आरण्यक", "उपनिषद्"] },
          answer: 3
        }
      ]
    }
  },
  {
    id: 8,
    title: { [Language.EN]: "Lesson 8: The Guru-Shishya Tradition & Oral Transmission", [Language.HI]: "लेसन 8: ऋषि परंपरा और मौखिक संप्रेषण" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Explore the ancient Guru-Shishya educational system", "Discover how Sanskrit recitation rules acted as human-error checking algorithms", "Learn recitation patterns: Samhita, Pada, Krama, Jata, and Ghana Pathas"],
      [Language.HI]: ["प्राचीन गुरु-शिष्य शिक्षा प्रणाली और आचार्यों को जानें", "समझें कि कैसे सस्वर पाठ के नियमों ने बिना पेन-पेपर के लिपियों को सुरक्षित रखा", "पाठ पद्धतियों को जानें: संहिता, पद, क्रम, जटा और घन पाठ"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 8! Today we discuss the Guru-Shishya tradition. Without physical print or digitial servers, how did our ancestors keep millions of verses alive for 5,000 years with 100% accuracy?",
          [Language.HI]: "नमस्कार दोस्तों! आठवें लेसन में आपका स्वागत है। आज हम बात करेंगे उस प्राचीन गुरु-शिष्य परंपरा की, जिसने कंप्यूटर, कागज़ या प्रिंटर के बिना वेदों के लाखों मन्त्रों को अक्षुण्ण रखा।"
        }
      },
      {
        timestamp: "[1:00-4:30]",
        speakerText: {
          [Language.EN]: "They created advanced oral transmission structures. The text of Vedas was encoded with beautiful mathematical permutations called Pathas: Pada Patha, Jata Patha, and Ghana Patha, where words are repeated forwards and backwards. Imagine a traditional weaver in Harda weaving a pattern on a beautiful saree. If even one thread goes wrong, the design is altered. In the same way, the ancient sages developed these verbal weaving algorithms to ensure no word could be added, updated, or deleted.",
          [Language.HI]: "ऋषियों ने वेदों की सुरक्षा के लिए 'पाठ' की अति-उन्नत वैज्ञानिक तकनीकें बनाईं। उन्हें अलग-अलग गतियों में याद कराया जाता था जैसे - पद पाठ, जटा पाठ और घन पाठ, जहाँ मन्त्र के शब्दों को गणितीय क्रम में आगे-पीछे दोहराया जाता है। जैसे मध्यप्रदेश के ग्रामीण क्षेत्रों या हमारे हर्दा (Harda) में बुनकर हथकरघा पर ताने-बाने से जटिल डिजाइन बनाते हैं; वैसे ही ऋषियों ने ध्वनि का ऐसा ताना-बाना (algorithms) तैयार किया कि एक अक्षर भी बदल नहीं सकता।"
        }
      },
      {
        timestamp: "[4:30-8:00]",
        speakerText: {
          [Language.EN]: "This systematic mnemonic mechanism is recognized by UNESCO as intangible human heritage. Next up: we will analyze the timeline and historical geography of Vedas.",
          [Language.HI]: "ध्वनि सुरक्षा की इस अद्भुत प्रणाली को यूनेस्को (UNESCO) ने भी विश्व की अमूर्त सांस्कृतिक धरोहर माना है। अगले अध्याय में हम वेदों के इतिहास और कालचक्र पर चर्चा करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Rhythmic clapping or soft mridangam following Vedic chanting speed, majestic.",
      visuals: "A young student sitting opposite a wise elder sage under open skies, repeating vocal phrases with expressive hand hand mudras representing pitch accents.",
      cta: "Explore UNESCO Intangible Cultural Heritage Records & Download Lesson 8 PDF",
      imagePrompt: "An aerial wide shot of a traditional Gurukul courtyard, young children sitting cross-legged around an older wise guru, golden sunlight streaming, palm tree shadows, classical digital art style."
    },
    overlayText: ["गुरु-शिष्य परंपरा (Oral Tradition)", "गणितीय पाठ पद्धतियां: पद, जटा, घन पाठ", "UNESCO: अमूर्त सांस्कृतिक धरोहर"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which advanced permutation chanting method is used to preserve Vedas?", [Language.HI]: "वेदों को कंठस्थ रखने के लिए कौन सी उन्नत पाठ शैली प्रयुक्त होती है?" },
        options: { [Language.EN]: ["Ghana Patha (with words back and forth)", "Simple prose reading", "Whispering", "Silent reflection Only"], [Language.HI]: ["घन पाठ (गणितीय क्रम में शब्दों का फेरबदल)", "सरल गद्य वाचन", "फुसफुसाना", "केवल मौन चिंतन"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "Which global agency designated Vedic chanting as an intangible heritage?", [Language.HI]: "किस वैश्विक संस्था ने वैदिक जप को मानव धरोहर मानकर मान्यता दी है?" },
        options: { [Language.EN]: ["NASA", "UNESCO", "WHO", "UNICEF"], [Language.HI]: ["नासा (NASA)", "यूनेस्को (UNESCO)", "डब्ल्यूएचओ", "यूनिसेफ"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Intonation rules served as natural error-check algorithms preventing text changes.", "Gurukuls provided value-centered character training alongside pure chanting.", "Traditional memorization has been proven to increase cerebral hippocampus volume."],
        [Language.HI]: ["वैदिक पाठ की विशिष्ट कड़ियां बिना कागज-कलम के अक्षरों को शुद्ध रखने वाले अद्भुत सुरक्षा सूत्र हैं।", "गुरुकुलों में कठिन अभ्यास के साथ चरित्र-निर्माण और मानवीय आदर्शों का ज्ञान दिया जाता था।", "इस सस्वर मौखिक प्रणाली से छात्रों की स्मरण शक्ति एवं बौद्धिक एकाग्रता अत्यधिक प्रखर होती थी।"]
      },
      keyTerms: [
        { term: "Shsruti (श्रुति)", meaning: { [Language.EN]: "That which is heard; another traditional name for Vedas.", [Language.HI]: "वह ज्ञान जिसे सुना गया हो; वेदों का अन्य महत्वपूर्ण नाम।" } },
        { term: "Ghana Patha (घन पाठ)", meaning: { [Language.EN]: "Most complex mathematical arrangement of reciting words: A-B-B-A-A-B-C...", [Language.HI]: "मन्त्रों को रटने की सबसे जटिल और गणितीय ध्वनि व्यवस्था।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What is the traditional term for Vedas meaning 'revelation via listening'?", [Language.HI]: "सुनने के माध्यम से ज्ञान की प्राप्ति के कारण वेदों को पारम्परिक रूप से क्या कहा जाता है?" },
          options: { [Language.EN]: ["Smriti", "Shruti", "Sutra", "Itihasa"], [Language.HI]: ["स्मृति", "श्रुति", "सूत्र", "इतिहास"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 9,
    title: { [Language.EN]: "Lesson 9: Historical & Geographical Context of Vedas", [Language.HI]: "लेसन 9: वेदों का ऐतिहासिक संदर्भ" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Understand the timeline of Vedic era (approx 2000-1000 BCE)", "Locate the Sapta-Sindhu region and dry bed of River Saraswati", "Discuss connections with Indus Valley Civilization"],
      [Language.HI]: ["वैदिक कालखंड (लगभग 2000 से 1000 ईसा पूर्व) का वैज्ञानिक पक्ष जानें", "सप्त-सिन्धु क्षेत्र और प्राचीन सरस्वती नदी की महत्वपूर्ण भौगोलिक स्थिति पहचानें", "सिंधु घाटी सभ्यता के पुरातात्विक कड़ियों को समझें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 9! Today we place the Vedas in history and map. Sages lived in Sapta-Sindhu, the land of seven rivers, and sung praises of River Saraswati.",
          [Language.HI]: "नमस्ते! नौवें लेसन में आपका स्वागत है। आज हम वेदों के इतिहास और भूगोल को समझेंगे। हमारे ऋषियों ने 'सप्त-सिन्धु' प्रदेश में बैठकर इन मन्त्रों की रचना की थी।"
        }
      },
      {
        timestamp: "[1:10-4:35]",
        speakerText: {
          [Language.EN]: "The Vedas frequently praise the mighty River Saraswati, which geological satellites have mapped as a massive paleochannel in northwest India. Think of how rivers like Narmada shape the history, culture, and agriculture of MP. Similarly in ancient India, the mighty rivers supported large centers of wisdom, which are now being validated by modern archeology.",
          [Language.HI]: "वेदों में महासरस्वती नदी की दिव्य स्तुति की गई है। आधुनिक उपग्रह चित्रों और मिट्टी के वैज्ञानिक विश्लेषण से सिद्ध हो चुका है कि यह सूख चुकी प्राचीन नदी सचमुच राजस्थान-हरियाणा से होकर बहती थी। जैसे हमारी नर्मदा मैया मध्य प्रदेश के इतिहास और लोक जीवन की धमनियां हैं, वैसे ही सप्त-सिन्धु की नदियां प्राचीन भारत के सामाजिक विकास का मुख्य केंद्र थीं। यह सिंधु घाटी सभ्यता की कड़ियों से भी जुड़ता है।"
        }
      },
      {
        timestamp: "[4:35-8:00]",
        speakerText: {
          [Language.EN]: "Ancient geography fits beautifully with modern satellite findings. In the next lesson, we will look at the majestic Upanishadic philosophy: Atman and Brahman.",
          [Language.HI]: "यह ऐतिहासिक भूगोल सिद्ध करता है कि वेद कपोलकल्पित नहीं बल्कि प्रत्यक्ष भौतिक सत्य का दर्शन हैं। अगले लेसन में हम परम दर्शन की बातें करेंगे – आत्मा और ब्रह्म।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Earthy sitar and wooden flute melodies with steady slow tabla beat.",
      visuals: "Transitions from modern satellite tracking paleochannels to ancient hand-drawn maps of the Indus/Saraswati stream beds.",
      cta: "Explore Satellite Geological Evidence of River Saraswati & Download Lesson 9 PDF",
      imagePrompt: "A high-altitude scientific satellite view rendered as digital art, tracing a glowing blue water paleochannel of ancient Saraswati river slicing through sandy terrains into the ocean, 4K."
    },
    overlayText: ["वैदिक कालखंड (Vedic Timeline)", "सप्त-सिन्धु (Land of 7 Rivers)", "सरस्वती नदी: उपग्रह द्वारा सत्य प्रमाणित"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which grand ancient river is highly praised in Rigveda but subsequently dried up?", [Language.HI]: "ऋग्वेद में किस महान नदी का बार-बार उल्लेख है जो कालान्तर में लुप्त हो गई?" },
        options: { [Language.EN]: ["Ganga", "Saraswati", "Yamuna", "Godavari"], [Language.HI]: ["गंगा", "सरस्वती", "यमुना", "गोदावरी"] },
        answerIndex: 1
      },
      {
        question: { [Language.EN]: "What does the word 'Sapta-Sindhu' literally represent?", [Language.HI]: "'सप्त-सिन्धु' शब्द का भौगोलिक रूप से क्या अर्थ है?" },
        options: { [Language.EN]: ["Seven Oceans", "Land of Seven Rivers", "Seven Mountains", "Seven Valleys"], [Language.HI]: ["सात समुद्र", "सात नदियों का क्षेत्र", "सात पर्वत", "सात घाटियां"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Geological surveys confirm paleochannel of Saraswati matching Vedas accounts.", "Indus Valley settlements match the description of copper and bronze age sites.", "The geography is deep, covering local mountains, winds, rainfall, and dynamic ecology."],
        [Language.HI]: ["भू-वैज्ञानिक सर्वेक्षणों ने सरस्वती नदी के प्रवाह मार्ग की पुष्टि की है जो वैदिक वर्णनों से मेल खाता है।", "सिंधु घाटी सभ्यता और वैदिक समाज के बीच कई सांस्कृतिक समानताओं का पुरातात्विक प्रमाण मिलता है।", "वेदों का भूगोल अत्यंत व्यापक है जिसमें पहाड़ों, हवाओं, बादलों और जैविक विविधताओं की विस्तारपूर्वक चर्चा की गई है।"]
      },
      keyTerms: [
        { term: "Saraswati (सरस्वती)", meaning: { [Language.EN]: "Revered in Vedas as the supreme river ('Nditama') and goddess of wisdom.", [Language.HI]: "वेदों में नदियों की माता ('नदीतमा') तथा ज्ञान की देवी के रूप में प्रतिष्ठित।" } },
        { term: "Paleochannel (पूर्वावशेष प्रवाह)", meaning: { [Language.EN]: "An ancient dried riverbed discovered through geologic scanning.", [Language.HI]: "भूतकाल की सूखी हुई नदी की धारा का उपग्रह द्वारा खोजा गया मार्ग।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "What title is given to River Saraswati in the Rigveda?", [Language.HI]: "ऋग्वेद में सरस्वती नदी को किस सर्वोच्च नाम से पुकारा गया है?" },
          options: { [Language.EN]: ["Gangaji", "Nadi-tama", "Sindhu-sagar", "Saryu-Ghat"], [Language.HI]: ["गंगाजी", "नदी-तमा", "सिन्धु-सागर", "सरयू-घाट"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 10,
    title: { [Language.EN]: "Lesson 10: Vedas & Philosophy (Atman, Brahman & Moksha)", [Language.HI]: "लेसन 10: वेद और दर्शन (आत्मा, ब्रह्म और मोक्ष)" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Define Atman, Brahman, and their divine unity", "Understand life's ultimate goal: Moksha (liberation)", "Explore Mahavakyas: 'Aham Brahmasmi' & 'Tat Tvam Asi'"],
      [Language.HI]: ["आत्मा, ब्रह्म और उनके परम अद्वैत संबंध को सरल रूप में समझें", "जीवन के सर्वोच्च लक्ष्य मोक्ष (मुक्ति) की अवधारणा स्पष्ट करें", "महावाक्यों का सार जानें: 'अहम् ब्रह्मास्मि' और 'तत् त्वम् असि'"]
    },
    script: [
      {
        timestamp: "[0:00-1:30]",
        speakerText: {
          [Language.EN]: "Namaste. In Lesson 10, we ascend to the philosophical mountaintop: Vedanta. Sages realized that the individual soul (Atman) and the supreme reality (Brahman) are one.",
          [Language.HI]: "प्रणाम! दसवें लेसन में हम वेदों के ज्ञान के सर्वोच्च शिखर पर पहुँच रहे हैं – वेदांत दर्शन। ऋषियों ने अनुभव किया कि हमारी आत्मा और यह विराट चराचर ब्रह्मांड (ब्रह्म) अलग नहीं बल्कि एक ही हैं।"
        }
      },
      {
        timestamp: "[1:30-5:00]",
        speakerText: {
          [Language.EN]: "Two great declarations or Mahavakyas teach this: 'Aham Brahmasmi' (I am Brahman) and 'Tat Tvam Asi' (You are That). Think of water in a small earthen pot. If the pot breaks, the water inside merges back into the grand celestial River Narmada. In the same way, when personal ego disappears, our individual self matches the supreme universal canvas. This ultimate freedom is Moksha.",
          [Language.HI]: "उपनिषदों के दो महान महावाक्य हमें यह रहस्य सिखाते हैं: 'अहम् ब्रह्मास्मि' (मैं ही ब्रह्म हूँ) और 'तत् त्वम् असि' (तुम ही वह सत्य हो)। जरा सोचिए जैसे हमारे हर्दा (Harda) में एक छोटे मिट्टी के घड़े में नर्मदा जल भरा है। यदि घड़ा फूट जाए, तो उसका जल पुनः विशाल नर्मदा धारा में मिलकर एक हो जाता है। ठीक वैसे ही हमारे अंदर का अहंकार हटते ही हमारी आत्मा उस अनंत परमात्मा से एकाकार हो जाती है। इसी परम आनंद का नाम मोक्ष है।"
        }
      },
      {
        timestamp: "[5:00-8:00]",
        speakerText: {
          [Language.EN]: "Vedic philosophy teaches fearlessness because our true self is immortal. In the next lesson, we will look at how the Vedas apply to modern lifestyles, yoga, and science.",
          [Language.HI]: "यह दर्शन हमें भयमुक्त और स्वतंत्र बनाता है, क्योंकि हमारी आत्मा अजर-अमर है। अगले अध्याय में हम वेदों और आधुनिक काल के विज्ञान (योग, गणित) की प्रासंगिकता जानेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Serene Indian classical solo flute and temple bell gong chime, highly meditative.",
      visuals: "A droplet dropping into an expansive clear lake, triggering ripples that expand outwards.",
      cta: "Explore Meditative Upanishadic Mahavakyas & Download Lesson 10 PDF Guide",
      imagePrompt: "An abstract beautiful cosmic digital art of an glowing human energy silhouette in meditation merging with infinite star nebulae in space, glowing warm energy threads."
    },
    overlayText: ["वेदांत दर्शन: आत्मा (Self) = ब्रह्म (Universe)", "महावाक्य: अहम् ब्रह्मास्मि", "महावाक्य: तत् त्वम् असि", "जीवन का चरम: मोक्ष (Liberation)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the core Upanishadic statement 'Tat Tvam Asi' mean?", [Language.HI]: "उपनिषद वाक्य 'तत् त्वम् असि' का आध्यात्मिक भावार्थ क्या है?" },
        options: { [Language.EN]: ["You are That cosmic truth", "We are strangers", "Life is illusion Only", "Nothing is real"], [Language.HI]: ["तुम ही वह परमतत्व हो", "हम अजनबी हैं", "जीवन केवल भ्रम है", "कुछ भी वास्तविक नहीं है"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "What is the ultimate state of spiritual freedom and bliss in Vedic tradition?", [Language.HI]: "वैदिक संस्कृति में पूर्ण दुःख निवारण और आनंद की सर्वोच्च अवस्था क्या कहलाती है?" },
        options: { [Language.EN]: ["Karma", "Moksha", "Samsara", "Yajna"], [Language.HI]: ["कर्म", "मोक्ष", "संसार", "यज्ञ"] },
        answerIndex: 1
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Atman represents the localized focus, Brahman is the non-dual supreme sheet.", "Samsara is the cyclical web of cause and effect fueled by unresolved desires.", "Mahavakyas serve as direct contemplative aids for deep meditation."],
        [Language.HI]: ["आत्मा हमारे भीतर छुपा चैतन्य है, और ब्रह्म इस सम्पूर्ण सृष्टि का मूल आधार है।", "अनुत्तरित इच्छाओं और कर्मों के चक्रव्यूह का नाम ही संसार है।", "महावाक्य ध्यानियों के लिए सीधे आत्म-साक्षात्कार के प्रत्यक्ष मंत्र साधन थे।"]
      },
      keyTerms: [
        { term: "Brahman (ब्रह्म)", meaning: { [Language.EN]: "The ultimate, unchanging, infinite and non-dual spiritual reality.", [Language.HI]: "सृष्टि का अजन्मा, अनंत, सर्वव्यापी और अंतिम परम आधार।" } },
        { term: "Atman (आत्मा)", meaning: { [Language.EN]: "The eternal inner consciousness or individual soul.", [Language.HI]: "जीव के शरीर के भीतर छुपा चैतन्य, जो अजर-अमर है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which term defines the ultimate liberation of soul in Hindu philosophy?", [Language.HI]: "हिंदू दर्शन में आत्मा की मुक्ति की चरम अवस्था को क्या कहते हैं?" },
          options: { [Language.EN]: ["Yajna", "Dharmasala", "Moksha", "Kandika"], [Language.HI]: ["यज्ञ", "धर्मशाला", "मोक्ष", "कण्डिका"] },
          answer: 2
        }
      ]
    }
  },
  {
    id: 11,
    title: { [Language.EN]: "Lesson 11: Modern Relevance (Yoga, Ayurveda & Vedic Maths)", [Language.HI]: "लेसन 11: वेदों की आधुनिक प्रासंगिकता" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Recognize Vedic roots in Yoga and modern mindfulness", "Discover the deep green ecology inside the Vedas", "Introduce basics of Vedic Mathematics"],
      [Language.HI]: ["योग और मानसिक शांत चेतना के दर्शन में वेदों की भूमिका समझें", "वेदों में छुपे 'पर्यावरण संरक्षण और हरित वैज्ञानिक चिंतन' को जानें", "वैदिक गणित (Vedic Mathematics) के बुनियादी सिद्धांतों से परिचित हों"]
    },
    script: [
      {
        timestamp: "[0:00-1:10]",
        speakerText: {
          [Language.EN]: "Welcome to Lesson 11! Today we examine how ancient Vedas solve 21st-century problems – from anxiety to environmental crisis.",
          [Language.HI]: "नमस्ते दोस्तों! ग्यारहवें अध्याय में आपका स्वागत है। आज हम जानेंगे कि कैसे हजारों साल पुराने वेद हमारी 21वीं सदी की आधुनिक समस्याओं का वैज्ञानिक समाधान देते हैं।"
        }
      },
      {
        timestamp: "[1:10-4:40]",
        speakerText: {
          [Language.EN]: "Ancient Rishis valued nature deeply. They wrote mantras to absolute ecological peace, praying for forests, water, and trees. We also see Vedic Mathematics, which teaches lightning-fast calculations. Think of a shopkeeper in Harda vegetable market calculating sums fast using mental short keys. Vedic mathematics does exactly that, simplifying complex algebra into quick patterns.",
          [Language.HI]: "ऋषियों ने प्रकृति का बहुत ध्यान रखा था। उन्होंने औषधियों, जंगलों, वायु और जल की शुद्धता के मंत्र लिखे थे। वेदों से ही 'वैदिक गणित' भी निकला है जो गणनाओं को बिजली की गति से हल करना सिखाता है। जैसे हमारे हर्दा (Harda) के बाजारों में छोटे दुकानदार बिना पेन-पेपर के पल भर में गणित की बड़ी गणना कर लेते हैं, वैसे ही वैदिक गणित के सूत्र बिना कैलकुलेटर के बड़े-बड़े गुणन और भाग हल कर देते हैं।"
        }
      },
      {
        timestamp: "[4:40-8:00]",
        speakerText: {
          [Language.EN]: "Vedas present a beautiful lifestyle of harmony with Earth. In the next chapter, we will learn how you can begin studying the Vedas yourself using audio and texts.",
          [Language.HI]: "वेदों का ज्ञान हमें प्रकृति के दोहन के बजाय उसके पोषण का मार्ग दिखाता है जो वर्तमान पर्यावरण संकट का समाधान है। अगले लेसन में हम सीखेंगे कि हम खुद वेदों का विधिवत अध्ययन कैसे शुरू कर सकते हैं।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Warm acoustic guitar and dynamic bamboo flute, inspiring.",
      visuals: "Split screens showing modern solar panels and wind turbines alongside holy lines from Vedic texts detailing tree protection.",
      cta: "Try a Vedic Math Exercise & Download Lesson 11 Summary PDF",
      imagePrompt: "A sleek workspace with a laptop displaying mathematical equations, next to a blooming small green plan, saffron beads on table, modern high key digital lighting, 4K."
    },
    overlayText: ["वेदों की आधुनिक प्रासंगिकता", "वैदिक पर्यावरण शास्त्र (Green Ecology)", "वैदिक गणित: तीव्र मानसिक गणना सूत्र", "योग और स्वास्थ्य विज्ञान"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "How do Vedic verses look at nature and trees?", [Language.HI]: "वैदिक मंत्र प्रकृति और पेड़ों को किस स्थान पर देखते हैं?" },
        options: { [Language.EN]: ["With extreme respect and divinity", "Only as fuel or resource", "They do not mention nature", "Only in ancient poetry"], [Language.HI]: ["अत्यंत सम्मान, पूजनीय और संरक्षण भाव से", "केवल ईंधन या संसाधन के रूप में", "वे इसका उल्लेख नहीं करते", "केवल काल्पनिक कविताओं में"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "Vedic Mathematics simplifies calculations through what means?", [Language.HI]: "वैदिक गणित गणनाओं को किसके माध्यम से आसान और तीव्र बनाता है?" },
        options: { [Language.EN]: ["Dynamic mental formulas (Sutras)", "Using digital calculators", "Memory recall only", "Using complex abacus boards"], [Language.HI]: ["मानसिक सूत्रों और नियमों (Sutras) के द्वारा", "कैलकुलेटर के प्रयोग से", "केवल रटने से", "अबेकस के प्रयोग से"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Vedic environmental science details clean water cycle, soil nutrition, and pure air.", "Ayurveda describes balanced diet (Ahara) and clean seasonal detoxifications.", "Vedic math consists of 16 core sutras for highly simplified calculation structures."],
        [Language.HI]: ["वैदिक पर्यावरण विज्ञान में जल चक्र, मृदा विज्ञान और वायु शुद्धि का विस्तृत ज्ञान है।", "आयुर्वेद के अनुसार संतुलित आहार (आहार) और ऋतु परिवर्तन के अनुसार शरीर शुद्धि आवश्यक है।", "वैदिक गणित में 16 मुख्य सूत्र हैं जो बड़ी गणनाओं को अत्यंत सरल और तीव्र बना देते हैं।"]
      },
      keyTerms: [
        { term: "Shanti Mantra (शांति मंत्र)", meaning: { [Language.EN]: "A prayer for supreme peace over the sky, space, trees, and earth.", [Language.HI]: "सम्पूर्ण आकाश, पाताल, वनस्पति और पृथ्वी पर शांति का प्रार्थना मंत्र।" } },
        { term: "Vedic Math (वैदिक गणित)", meaning: { [Language.EN]: "Calculations book structured by Swami Bharati Krishna Tirtha.", [Language.HI]: "स्वामी भारती कृष्ण तीर्थ जी द्वारा संकलित वैदिक अंकगणित की प्रणाली।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "How many main sutras (formulas) exist in Vedic Mathematics?", [Language.HI]: "वैदिक गणित में कुल कितने प्रमुख सूत्र हैं?" },
          options: { [Language.EN]: ["10", "16", "24", "8"], [Language.HI]: ["10", "16", "24", "8"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 12,
    title: { [Language.EN]: "Lesson 12: How to Study the Vedas", [Language.HI]: "लेसन 12: वेदों का अध्ययन कैसे करें" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Identify credible books, audio translations, and gurus", "Learn self-study resources like NIOS, BAPS, and Vedic Gurukuls", "Avoid cold academic reading without understanding context"],
      [Language.HI]: ["विश्वसनीय पुस्तकों, मंत्रोच्चार ऑडियो और आचार्यों की पहचान करें", "स्वाध्याय के आधुनिक संस्थानों जैसे NIOS, BAPS और वेद गुरुकुलों को जानें", "बिना पृष्ठभूमि और संदर्भ समझे केवल शाब्दिक अनुवाद के खतरों से बचें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Greetings! Today in Lesson 12, we discuss how you can begin your own systematic study of these beautiful scriptures.",
          [Language.HI]: "प्रणाम! बारहवें लेसन में आपका स्वागत है। आज हम बात करेंगे कि स्वयं आप घर बैठे या संस्थानों से जुड़कर वेदों का सच्चा ज्ञान और अध्ययन कैसे शुरू कर सकते हैं।"
        }
      },
      {
        timestamp: "[1:10-4:30]",
        speakerText: {
          [Language.EN]: "Many people make the mistake of just buying a huge translation and reading it without historical context. It is better to use modern authorized courses like NIOS Vedic heritage, or libraries. Think of how we learn traditional agriculture or arts in Harda from an experienced practitioner or certified agriculture center. In the same way, Vedas should be learned slowly with correct contextual commentaries and authentic translations.",
          [Language.HI]: "अधिकांश लोग सीधे किसी अनुवादक की पुस्तक खरीदकर बिना ऐतिहासिक और दार्शनिक संदर्भ के मन्त्र पढ़ने लगते हैं, जिससे भ्रांतियां उत्पन्न होती हैं। बेहतर होगा कि आप भारत सरकार के एनआईओएस (NIOS) वैदिक अध्ययन केंद्र, प्रतिष्ठित गुरुकुलों या प्रामाणिक टीकाओं का सहारा लें। जैसे हमारे हर्दा (Harda) में खेती के उन्नत तरीके सीखने के लिए हम कृषि विज्ञान केन्द्र या अनुभवी प्रगतिशील किसान से सलाह लेते हैं, वैसे ही वेदों का स्वाध्याय भी चरणबद्ध रूप से प्रामाणिक आचार्यों के मार्गदर्शन में किया जाता है।"
        }
      },
      {
        timestamp: "[4:30-8:00]",
        speakerText: {
          [Language.EN]: "Start with the Upanishads first as they describe inner truth directly. In the next lesson, we will tackle and debunk common myths about the Vedas.",
          [Language.HI]: "वेदों के कठिन मंत्रों से पहले हमेशा सरल उपनिषदों से शुरुआत करें जो ब्रह्म और आत्मा की सहज बातें बताते हैं। अगले लेसन में हम वेदों से जुड़े कई बड़े मिथकों का पर्दाफाश करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Solo soft Sitar playing calmly, positive and educational tone.",
      visuals: "A bookshelf holding clean colored volumes of scriptures, showing study charts and visual notes folders.",
      cta: "Explore Authorized Vedic Study Centers & Download Lesson 12 PDF Resource",
      imagePrompt: "A clean modern wooden library room with sunlit windows, a round table displaying several neatly open books of Upanishads, colorful covers, digital art with natural daylight."
    },
    overlayText: ["वेदों का स्वाध्याय कैसे आरंभ करें?", "कदम 1: उपनिषद टीकाओं से शुरुआत", "स्टेप 2: प्रामाणिक संस्थान (NIOS / Gurukuls)", "केवल शाब्दिक अनुवाद से बचें"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which section of Vedic literature is recommended for beginners first?", [Language.HI]: "स्वाध्याय के आरम्भ में पहले किन ग्रंथों का अध्ययन सरल और अनुशंसित माना जाता है?" },
        options: { [Language.EN]: ["Upanishads (Philosophical texts)", "Yajur Ritual manuals", "Tantric books", "Complex Ghana permutation charts"], [Language.HI]: ["सरल उपनिषद टीकाएं", "यज्ञ कर्मकाण्ड विधियां", "तांत्रिक पद्धतियां", "जटिल घन पाठ सारणियां"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "Why is reading Vedas with commentaries important?", [Language.HI]: "वेदों को प्रामाणिक टीकाओं के साथ पढ़ना क्यों महत्वपूर्ण है?" },
        options: { [Language.EN]: ["To avoid local mistranslations and understand context", "It is not important at all", "To read faster", "Only for Sanskrit experts"], [Language.HI]: ["ताकि मन्त्र के पीछे का वास्तविक वैज्ञानिक और दार्शनिक संदर्भ समझ आये", "यह बिल्कुल आवश्यक नहीं है", "ताकि अति तीव्र पढ़ा जा सके", "केवल संस्कृत जानने वालों के हित में"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Commentaries by ancient scholars like Sayana and Adi Shankara provide deep perspective.", "Audio chanting resources help in getting the correct pronounciation accents easily.", "Continuous reflection (Manana) and implementation of values is the true study."],
        [Language.HI]: ["सायण और आदि शंकराचार्य जैसे प्राचीन आचार्यों के भाष्य वेदों का सही गूढ़ रहस्य खोलते हैं।", "ऑडियो रिकॉर्डिंग्स सुनने से स्वर के चढ़ाव-उतार और उच्चारण का अभ्यास आसान हो जाता है।", "केवल पढ़ना नहीं, बल्कि जीवन में उन सात्विक मूल्यों को उतारना (मनन) ही असली अध्ययन है।"]
      },
      keyTerms: [
        { term: "Bhashya (भाष्य)", meaning: { [Language.EN]: "Comprehensive expositional analysis or commentary on a text.", [Language.HI]: "किसी मूल ग्रंथ पर दिया गया विस्तृत, सुस्पष्ट अर्थपूर्ण व्याख्यान या टीका।" } },
        { term: "Swadhyaya (स्वाध्याय)", meaning: { [Language.EN]: "Continuous self-study of spiritual and wisdom texts.", [Language.HI]: "स्वयं बैठकर एकाग्रता से ज्ञानग्रंथों का नियमित मनन व अध्ययन करना।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which ancient sage wrote the most popular Sanskrit commentary on the Rigveda?", [Language.HI]: "किस प्राचीन मनीषी ने ऋग्वेद पर सबसे प्रसिद्ध भाष्य लिखा है?" },
          options: { [Language.EN]: ["Sage Sayana", "Yaska", "Kalidasa", "Valmiki"], [Language.HI]: ["आचार्य सायण", "यास्क", "कालिदास", "वाल्मीकि"] },
          answer: 0
        }
      ]
    }
  },
  {
    id: 13,
    title: { [Language.EN]: "Lesson 13: Common Myths & Misconceptions Debunked", [Language.HI]: "लेसन 13: सामान्य मिथक और भ्रांतियाँ" },
    duration: "9 min",
    objectives: {
      [Language.EN]: ["Debunk major myths regarding caste, gender and access to Vedas", "Prove historical rights of women as Vedic seers (Rishikas)", "Clarify universality instead of religious dogmas"],
      [Language.HI]: ["जाति, लिंग और जन्म आधारित वेदों के अधिकार जैसे मिथकों को तर्कसंगत काटें", "साबित करें कि अनेक महिलाएँ (ऋषिकाएँ) स्वयं मंत्र दृष्टा थीं", "वेदों की सार्वभौमिक मानवीय दृष्टि स्पष्ट करें, न कि कोई संकीर्ण सांप्रदायिकता"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Namaste. In Lesson 13, we tackle and debunk 4 common myths about the Vedas. They are often mistranslated as being closed, casteist, or anti-women. Let's look at the facts.",
          [Language.HI]: "हार्दिक प्रणाम! आज तेरहवें अध्याय में हम वेदों से जुड़े 4 घातक भ्रामक प्रचारों और ऐतिहासिक मिथकों का खंडन करेंगे। अकसर वेदों को संकीर्ण या महिला विरोधी बताया जाता है पर सच बिल्कुल अलग है।"
        }
      },
      {
        timestamp: "[1:10-5:00]",
        speakerText: {
          [Language.EN]: "The biggest myth is that only a small group of males had right to Vedas. In reality, Rigveda contains grand hymns composed by female seers (Rishikas) like Lopamudra and Gargi. In our Madhya Pradesh, women have always stood at the forefront of farming, business and spiritual music in Harda local families. Early Vedas hold that Veda belongs to all humanity, based on character and eligibility (Guna and Karma), not by birth.",
          [Language.HI]: "सबसे बड़ा मिथक यह है कि महिलाओं और समाज के बड़े भाग को वेद पढ़ने का हक नहीं था। सच तो यह है कि ऋग्वेद में लोपामुद्रा, मैत्रेयी और गार्गी जैसी विदुषी महिलाओं (ऋषिकाओं) द्वारा रचे गए मन्त्र हैं। जैसे हमारे मध्य प्रदेश और हर्दा (Harda) के लोकजीवन में माताएं-बहनें कृषि व्यापार, उत्सवों और लोकगीतों में बराबरी से कंधा मिलाकर चलती हैं, वैसे ही वैदिक समाज में भी उनका स्थान सर्वोच्च था। वेद जन्म से नहीं, अपितु व्यक्ति के उत्कृष्ट कर्मों और योग्यता के आधार पर पात्रता तय करते हैं।"
        }
      },
      {
        timestamp: "[5:00-9:00]",
        speakerText: {
          [Language.EN]: "Vedas are for all of humanity. In the next lesson, we will chant and understand three grand Shlokas with translation.",
          [Language.HI]: "वेद सार्वभौमिक हैं और पूरे विश्व को एक परिवार मानते हैं – 'वसुधैव कुटुम्बकम्'। अगले लेसन में हम वेदों के तीन दिव्य श्रेष्ठ श्लोकों को अर्थ सहित सीखेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Bold and resonant veena + drum rhythm, authoritative tone.",
      visuals: "Interactive cards zooming into details showing Gargi debating in assemblies, displaying Sanskrit verses proving equal rights.",
      cta: "Read Scholarly Papers on Rigvedic Rishikas & Download Lesson 13 PDF",
      imagePrompt: "A majestic royal assembly room with stone pillars, a confident female sage Gargi holding a debate with male scholars, open ancient scriptures, digital art detailing classical costumes and warm light."
    },
    overlayText: ["भ्रांतियां vs वैदिक सत्य (Myths Debunked)", "सत्य 1: नारी का सर्वोच्च आदर, अनेक ऋषिकाएँ", "तथ्य 2: पात्रता जन्म से नहीं, ज्ञान-कर्म से", "वसुधैव कुटुम्बकम्: पूरा विश्व एक परिवार"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Were women allowed to compose and study Veda mantras in ancient times?", [Language.HI]: "क्या प्राचीन काल में महिलाओं को वेदों के मन्त्रों की रचना और अध्ययन का अधिकार था?" },
        options: { [Language.EN]: ["Yes, many were seers called Rishikas", "Completely forbidden", "Only for writing music notes", "Only in private records"], [Language.HI]: ["हाँ, उन्हें 'ऋषिका' कहा जाता था और उन्होंने मन्त्रों की रचना की", "पूर्णतः निषेध था", "केवल संगीत नोट्स लिखने के लिए", "केवल निजी रिकॉर्ड में संकलित किया"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "Which Vedic phrase views the entire planet as one singular family?", [Language.HI]: "कौन सा सुप्रसिद्ध वैदिक सूत्र पूरे विश्व को एक परिवार मानता है?" },
        options: { [Language.EN]: ["Vasudhaiva Kutumbakam", "Aham Brahmasmi", "Asato Ma Sadgamaya", "Rudra-Netram"], [Language.HI]: ["वसुधैव कुटुम्बकम्", "अहम् ब्रह्मास्मि", "असतो मा सद्गमय", "रुद्र-नेत्रम"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["More than 30 dynamic female rishikas composed hymns in the Rigveda.", "Varna was originally dynamic based on physical talent, not locked birth lineages.", "Superstitious interpretations were added much later by local modern readers ignoring root grammar."],
        [Language.HI]: ["ऋग्वेद में 30 से अधिक तेजस्वी महिला ऋषिकाओं के रचे गए उत्कृष्ट मन्त्र मिलते हैं।", "वैदिक काल की वर्ण व्यवस्था गुण और कर्म पर आधारित थी, जन्म आधारित जातिवाद तब अस्तित्व में नहीं था।", "अंधविश्वास और रूढ़िवादी धारणाएं सदियों बाद आई हैं, मूल वेदों में शुद्ध वैज्ञानिक विचार हैं।"]
      },
      keyTerms: [
        { term: "Rishika (ऋषिका)", meaning: { [Language.EN]: "A respected female Vedic seer who experienced and composed divine mantras.", [Language.HI]: "मन्त्रों का साक्षात्कार करने वाली तथा रचना करने वाली परम विदुषी महिला।" } },
        { term: "Vasudha (वसुधा)", meaning: { [Language.EN]: "The sacred soil, Mother Earth.", [Language.HI]: "यह प्यारी धरती, सम्पूर्ण धरा भूमि।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which highly intellectual woman debated Sage Yajnavalkya in Janaka's open assembly?", [Language.HI]: "राजा जनक की सभा में किस महान विदुषी ने ऋषि याज्ञवल्क्य के साथ शास्त्रार्थ किया था?" },
          options: { [Language.EN]: ["Lopamudra", "Gargi", "Maitreyi", "Satyavati"], [Language.HI]: ["लोपामुद्रा", "गार्गी", "मैत्रेयी", "सत्यवती"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 14,
    title: { [Language.EN]: "Lesson 14: Key Shlokas and Mantras with Meanings", [Language.HI]: "लेसन 14: वेदों के प्रमुख श्लोक (अर्थ सहित उदाहरण)" },
    duration: "8 min",
    objectives: {
      [Language.EN]: ["Deconstruct and chant three major slokas", "Understand 'Asato Ma', 'Ekam Sat' and 'Aano Bhadra'", "Translate and apply their meanings to daily mental calm"],
      [Language.HI]: ["तीन सुप्रसिद्ध वैदिक सूत्रों का सही सस्वर पाठ सीखें", "गहनता से समझें 'असतो मा सद्गमय', 'एकं सद्' और 'आनो भद्राः'", "दैनिक मानसिक तनावमुक्ति के लिए इनके दिव्य सन्देशों को जीवन में उतारें"]
    },
    script: [
      {
        timestamp: "[0:00-1:00]",
        speakerText: {
          [Language.EN]: "Namaste friends. Today in Lesson 14, we learn the chanting and full meaning of three world-famous Vedic lines.",
          [Language.HI]: "प्रणाम दोस्तों! आज चौदहवें लेसन में हम वेदों के तीन सबसे लोकप्रिय मंत्रों का शुद्ध उच्चारण और उनके जीवनदायिनी अर्थ सीखेंगे।"
        }
      },
      {
        timestamp: "[1:10-5:00]",
        speakerText: {
          [Language.EN]: "First is 'Asato Ma Sadgamaya', which asks to be taken from ignorance to truth. Second is 'Ekam Sat Vipra Bahudha Vadanti' - Truth is One, sages call it by many names. Think of how we in MP refer to water as 'Jal', 'Paani', or 'Neer'. In our district Harda, various villages use local dialects, but when thirsty, everybody drinks the same cool liquid. It is same with ultimate reality - different languages, same one core truth.",
          [Language.HI]: "पहला सूत्र है – 'असतो मा सद्गमय', जिसका अर्थ है हमें असत्य से परम सत्य की और ले चलिए। दूसरा क्रांतिकारी श्लोक है – 'एकं सद् विप्रा बहुधा वदन्ति', जिसका अर्थ है – परम सत्य एक ही है, ज्ञानी जन उसे अलग-अलग नामों से पुकारते हैं। जैसे मध्य प्रदेश और हर्दा (Harda) के विभिन्न गांवों में लोग नदी के पानी को 'जल', 'पानी' या 'नीर' कहते हैं, पर प्यास बुझाने वाला तत्व तो एक ही है। वैसे ही धर्म, पंथ या ईश्वर के नाम अलग हों, सत्य अंततः एक ही है।"
        }
      },
      {
        timestamp: "[5:00-8:00]",
        speakerText: {
          [Language.EN]: "Third is 'Aano Bhadra Kratavo Yantu Vishvatah' - let noble thoughts come to us from every side. In the next lesson, we will conclude this course, recap our learning, and check how to gain certifications.",
          [Language.HI]: "तीसरा दिव्य संकल्प है – 'आनो भद्राः क्रतवो यन्तु विश्वतः', अर्थात् कल्याणकारी विचार हमें चारों दिशाओं से प्राप्त हों। अगले अंतिम लेसन में हम पूरे कोर्स की समीक्षा करेंगे और आगे के प्रमाणपत्रों पर बात करेंगे।"
        }
      }
    ],
    productionNotes: {
      bgMusic: "Lush strings, classical harp chime, temple bells fading elegantly.",
      visuals: "Clean typography of the Sanskrit shlokas fading in on deep saffron layouts, synchronized with pronunciation highlight.",
      cta: "Listen to Correct Sacred Shloka Chanting Audio & Download Lesson 14 PDF",
      imagePrompt: "A serene sunset casting a golden-amber sky, an open stone temple deck on Narmada River bank, three Sanskrit lines drifting softly in the light, Indian oil painting style."
    },
    overlayText: ["असतो मा सद्गमय (Ignorance to Truth)", "एकं सद् विप्रा बहुधा वदन्ति (Truth is One)", "आनो भद्राः क्रतवो यन्तु (Noble thoughts from all sides)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "What does the phrase 'Ekam Sat Vipra Bahudha Vadanti' signify?", [Language.HI]: "'एकं सद् विप्रा बहुधा वदन्ति' वाक्य का मुख्य अर्थ क्या है?" },
        options: { [Language.EN]: ["Truth is one, spoken of in many ways", "Truth does not exist", "There are thousands of gods", "Only Sanskrit is truth"], [Language.HI]: ["सत्य एक ही है, ज्ञानी लोग उसे कई नामों से बताते हैं", "सत्य जैसी कोई चीज़ नहीं है", "यहाँ हजारों अलग-अलग भगवान हैं", "केवल संस्कृत ही एकमात्र सत्य है"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "Complete: 'Aano Bhadra Kratavo Yantu...'", [Language.HI]: "इस वाक्य को पूरा करें: 'आनो भद्राः क्रतवो यन्तु...'" },
        options: { [Language.EN]: ["Vishvatah (From all directions)", "Narmada River", "Swaha", "Brahmanah"], [Language.HI]: ["विश्वतः (सभी दिशाओं से)", "नर्मदा नदी की ओर", "स्वाहा", "ब्राह्मणाः"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: ["Vedas promote dynamic intellectual openness receiving good values from anywhere.", "Sanskrit roots contain deep therapeutic vibrations that calm the nervous system.", "Tolerance and logical unity are defined as core spiritual behaviors."],
        [Language.HI]: ["वेद किसी तानाशाही को नहीं बल्कि स्वतंत्र विचार और चारों तरफ से अच्छे संकल्पों के स्वीकार का समर्थन करते हैं।", "इन श्लोकों के सस्वर पाठ से मस्तिष्क का तनाव दूर होता है और मानसिक प्रसन्नता मिलती है।", "एकता और सहिष्णुता भारतीय अध्यात्म के मूल लक्षण हैं।"]
      },
      keyTerms: [
        { term: "Bhadra (भत्र)", meaning: { [Language.EN]: "Auspicious, good, helpful, or welfare-oriented.", [Language.HI]: "कल्याणकारी, मंगलकारी, शुभ और हितकारी।" } },
        { term: "Sat (सत्)", meaning: { [Language.EN]: "The ultimate eternal reality; direct truth.", [Language.HI]: "जो सदा रहने वाला है, शाश्वत अस्तित्व या अटल सत्य।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Which mantra asks for noble thoughts from all directions?", [Language.HI]: "कौन सा मन्त्र चारों दिशाओं से अच्छे विचारों के आगमन की प्रार्थना करता है?" },
          options: { [Language.EN]: ["Asato Ma", "Aano Bhadra", "Mrityunjaya", "Gayatri"], [Language.HI]: ["असतो मा", "आनो भद्राः", "मृत्युंजय", "गायत्री"] },
          answer: 1
        }
      ]
    }
  },
  {
    id: 15,
    title: { [Language.EN]: "Lesson 15: Course Recap, Certifications & Next Steps", [Language.HI]: "लेसन 15: समापन और आगे की पढ़ाई" },
    duration: "10 min",
    objectives: {
      [Language.EN]: ["Recap the 15-lesson journey of Vedas Introduction", "Understand national certification programs (NIOS, BAPS, Vaidik Gurukuls)", "Identify steps to integrate daily Vedic chanting and values"],
      [Language.HI]: ["इस 15 अध्यायों की गौरवशाली यात्रा का संपूर्ण संक्षेप विश्लेषण करें", "राष्ट्रीय वेद अध्ययन बोर्डों, आचार्यों के प्रमाणपत्रों की जानकारी पाएं", "दैनिक ध्यान, सस्वर पाठ और मानवीय मूल्यों को अपने जीवन का हिस्सा बनाएं"]
    },
    script: [
      {
        timestamp: "[0:00-2:00]",
        speakerText: {
          [Language.EN]: "Congratulations, dear learners! Today in Lesson 15, we successfully complete our Introduction to Vedas course. Let's look back at our transformative journey.",
          [Language.HI]: "बहुत-बहुत शुभकामनाएं और बधाई दोस्तों! आज पन्द्रहवें लेसन में हमने 'वेदों का परिचय' पाठ्यक्रम को सफलतापूर्वक पूरा कर लिया है। आइये इस ज्ञान यात्रा की मुख्य बातों को दोहराएं।"
        }
      },
      {
        timestamp: "[2:00-6:30]",
        speakerText: {
          [Language.EN]: "We went from definitions, four Vedas, historical Saraswati geology, up to high Vedanta of Atman and Brahman. Now, what are the next steps? You can get certifications from Vaidik Gurukuls or certified courses. Think of a farmer in Harda who has learned organic farming, but then connects with state certifications to reach global clean trade. Similarly, getting a certificate in Vedic Studies helps you propagate this wisdom around the world, making lives peaceful.",
          [Language.HI]: "हमने वेदों की बुनियादी परिभाषा, चार वेदों की गहराई, प्राचीन सिंधु-सरस्वती भूगोल से लेकर आत्मा और परमात्मा के अद्वैत दर्शन को विस्तार से समझा। अब आगे का क्या कदम है? आप एनआईओएस (NIOS) के अधिकृत परीक्षा केंद्रों से जुड़कर या राष्ट्रीय वेद पाठशालाओं से 'वैदिक अध्ययन' का प्रमाणपत्र पा सकते हैं। जैसे हमारे हर्दा (Harda) का एक नौजवान आर्गेनिक खेती सीखकर जब सरकारी प्रमाणपत्र पाता है, तो उसकी जैविक उपज पूरी दुनिया में सम्मान पाती है; वैसे ही वेदों का यह प्रामाणिक ज्ञान पाकर जब आप समाज में शांति फैलाते हैं, तो संसार का कल्याण होता है।"
        }
      },
      {
        timestamp: "[6:30-10:00]",
        speakerText: {
          [Language.EN]: "Let noble thoughts guide us. Remember to click Subscribe, download notes, and explore other courses like Upanishadic Wisdom. Stay wise!",
          [Language.HI]: "कल्याण और सद्भाव के विचारों के साथ आज हमारा यह पाठ्यक्रम पूर्ण होता है। कृपया सब्सक्राइब करें, PDF नोट्स डाउनलोड करें, और हमारे अन्य पाठ्यक्रमों जैसे 'उपनिषदीय ज्ञान' की यात्रा पर चलें। जयतु संस्कृतम्, जयतु भारतम्!"
        }
      }
    ],
    productionNotes: {
      bgMusic: "A majestic symphony of flute, sitar, veena, and soft brass, triumphant.",
      visuals: "A certification scroll tied with red thread opening alongside digital course badge sparkles, showing the names of four Vedas blooming into light.",
      cta: "Claim Your Course Completion Certificate & Download Final Comprehensive PDF",
      imagePrompt: "A majestic wooden certificate parchment tied with a golden string rests flat under a shining warm sunray, with green tulsi leaves scattering on the side, classical vector art style."
    },
    overlayText: ["संपूर्ण पाठ्यक्रम समापन (Course Completed)", "प्रमाणपत्र अवसर: NIOS / BAPS / Maharshi Boards", "दैनिक अभ्यास: सत्य, सेवा, ध्यान, योग", "अगले पाठ्यक्रम: उपनिषदीय ज्ञान (Upanishadic Wisdom)"],
    revisionQuiz: [
      {
        question: { [Language.EN]: "Which course did we successfully complete today?", [Language.HI]: "आज हमने सफलतापूर्वक कौन सा पाठ्यक्रम पूरा किया है?" },
        options: { [Language.EN]: ["Introduction to Vedas", "Advanced Astronomy Only", "Modern Law Base", "None"], [Language.HI]: ["वेदों का परिचय (Introduction to Vedas)", "केवल उन्नत खगोल विज्ञान", "आधुनिक कानून आधार", "कोई नहीं"] },
        answerIndex: 0
      },
      {
        question: { [Language.EN]: "What is the recommended next course to study for philosophical depth?", [Language.HI]: "अगले चरण में दार्शनिक गहराई के लिए कौन सा पाठ्यक्रम अनुशंसित है?" },
        options: { [Language.EN]: ["Upanishadic Wisdom", "Basic Math Charts", "No further studies", "Only grammar memorization"], [Language.HI]: ["उपनिषदीय ज्ञान (Upanishadic Wisdom)", "बुनियादी गणित चार्ट", "आगे कोई अध्ययन नहीं", "केवल व्याकरण रटना"] },
        answerIndex: 0
      }
    ],
    pdfNotes: {
      summaryPoints: {
        [Language.EN]: [" Vedas represent absolute universal truth over sectarian dogmas.", "Selfless work (Karma Yoga) and constant meditation lead to peak inner peace.", "Vedic libraries worldwide allow open digital access to ancient texts in 4K."],
        [Language.HI]: ["वेद किसी संकीर्ण संप्रदाय का नहीं अपितु सम्पूर्ण चराचर ब्रह्मांड की भलाई का मार्ग हैं।", "निस्वार्थ सेवा (कर्म योग) और नियमित ध्यान ही जीवन में वास्तविक सुख का साधन हैं।", "विश्वभर के डिजिटल संग्रहालय प्राचीन पांडुलिपियों को पूरी तरह सहेज रहे हैं।"]
      },
      keyTerms: [
        { term: "Yoga (योग)", meaning: { [Language.EN]: "The union of individual self with cosmic universal supreme self.", [Language.HI]: "आत्मा का उस परम परमात्मा से मेल तथा चित्त की शांति।" } },
        { term: "Guru (गुरु)", meaning: { [Language.EN]: "The dispenser of light that completely dispels inner darkness.", [Language.HI]: "वह मार्गदर्शक जो मन के भीतर के गहरे अज्ञान रूपी अंधकार को नष्ट कर देता है।" } }
      ],
      mcqs: [
        {
          question: { [Language.EN]: "Select the ancient phrase summarizing ultimate global peace of all life forms.", [Language.HI]: "सभी प्राणियों के कल्याण और विश्व शांति की कामना करने वाला वैदिक महामन्त्र कौन सा है?" },
          options: { [Language.EN]: ["Sarve Bhavantu Sukhinah", "Asato Ma", "Gayatri Chant", "Ekam Sat"], [Language.HI]: ["सर्वे भवन्तु सुखिनः", "असतो मा", "गायत्री मंत्रोच्चार", "एकं सत्"] },
          answer: 0
        }
      ]
    }
  }
];
