import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music, 
  Sliders, 
  Info, 
  Flame, 
  Bell, 
  Sparkles, 
  HelpCircle,
  Volume1
} from 'lucide-react';
import { Language } from '../types';

interface VedicResonancePlayerProps {
  language: 'EN' | 'HI';
}

interface ChantTrack {
  id: string;
  nameEN: string;
  nameHI: string;
  sourceEN: string;
  sourceHI: string;
  textEN: string;
  textHI: string;
  significanceEN: string;
  significanceHI: string;
  audioUrl: string; // real audio URL (e.g., Wikimedia Commons or stable hosted archive)
  accentColor: string;
}

const TRACKS: ChantTrack[] = [
  {
    id: 'gayatri',
    nameEN: 'Gayatri Mahamantra',
    nameHI: 'गायत्री महामंत्र',
    sourceEN: 'Rigveda (10.62.10)',
    sourceHI: 'ऋग्वेद (मण्डल १०, सूक्त ६२, मन्त्र १०)',
    textEN: 'oṃ bhūr bhuvaḥ svaḥ | tat savitur vareṇyaṃ | bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt ||',
    textHI: 'ॐ भूर्भवः स्वः । तत्सवितुर्वरेण्यं । भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
    significanceEN: 'We meditate on the primordial, self-luminous divine source that sustains all cosmic spheres. May it illuminate our consciousness & intellect.',
    significanceHI: 'हम उस दिव्य, स्वयंप्रकाशित सविता (सूर्य) देव के वरेण्य तेज का ध्यान करते हैं जो संपूर्ण ब्रह्मांड का पोषण करता है। वह हमारी बुद्धि को सत्कर्मों की ओर प्रेरित करे।',
    audioUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Gayatri_Mantra_chatted_by_Damodar.ogg',
    accentColor: 'from-amber-500 to-saffron'
  },
  {
    id: 'mrityunjaya',
    nameEN: 'Maha Mrityunjaya Mantra',
    nameHI: 'महामृत्युंजय मंत्र',
    sourceEN: 'Rigveda (7.59.12)',
    sourceHI: 'ऋग्वेद (मण्डल ७, सूक्त ५९, मन्त्र १२)',
    textEN: 'oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam | urvārukam iva bandhanān mṛtyor mukṣīya māmṛtāt ||',
    textHI: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥',
    significanceEN: 'We worship the three-eyed Lord Shiva, who is fragrant and nourishes all beings. Like a ripe cucumber liberated from its vine, may we be freed from death to immortality.',
    significanceHI: 'हम सुगंधित और समस्त जीवों का पोषण करने वाले त्रिनेत्रधारी शिव की आराधना करते हैं। जैसे खरबूजा पकने के बाद स्वतः बेल के बंधन से मुक्त हो जाता है, वैसे ही हम मृत्यु और संसार के बंधनों से मुक्त होकर अमरता को प्राप्त हों।',
    audioUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Maha_Mrityunjaya_Mantra_Recitation.ogg',
    accentColor: 'from-teal-500 to-emerald-600'
  },
  {
    id: 'rudram',
    nameEN: 'Sri Rudram Laghunyasa',
    nameHI: 'श्री रुद्रम् लघुन्यास',
    sourceEN: 'Yajurveda (Taittiriya Samhita)',
    sourceHI: 'यजुर्वेद (तैत्तिरीय संहिता)',
    textEN: 'oṃ namo bhagavate rudrāya | namaste astu dhanvane bāhubhyāmuta te namaḥ |',
    textHI: 'ॐ नमो भगवते रुद्राय । नमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥',
    significanceEN: 'Salutations to the Supreme Lord Rudra. We bow to Your cosmic bow and to Your powerful arms that dissolve ignorance & restore cosmic order.',
    significanceHI: 'परमेश्वर रुद्र को नमस्कार। हम आपके दिव्य धनुष और आपकी कल्याणकारी भुजाओं को प्रणाम करते हैं जो अज्ञान को विलीन कर ब्रह्मांडीय नियम की रक्षा करती हैं।',
    audioUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Shri_Rudram_audio.ogg',
    accentColor: 'from-red-500 to-orange-600'
  },
  {
    id: 'purusha',
    nameEN: 'Purusha Suktam opening',
    nameHI: 'पुरुष सूक्तम् आदि',
    sourceEN: 'Rigveda (10.90)',
    sourceHI: 'ऋग्वेद (मण्डल १०, सूक्त ९०)',
    textEN: 'oṃ sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt | sa bhūmiṃ viśvato vṛtvātyatiṣṭhad daśāṅgulam ||',
    textHI: 'ॐ सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् । स भूमिं विश्वतो वृत्वात्यतिष्ठद्दशाङ्गुलम् ॥',
    significanceEN: 'The cosmic Lord has a thousand heads, a thousand eyes, and a thousand feet. Pervading the entire cosmos on all sides, He yet transcends it.',
    significanceHI: 'उस विराट परमपुरुष के अनंत सिर, अनंत आँखें और अनंत पैर हैं। वह संपूर्ण ब्रह्मांड को सब ओर से व्याप्त करके भी दस अंगुल ऊपर अर्थात सृष्टि से भी परे स्थित है।',
    audioUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Sanskrit_chanting_by_a_priest.ogg',
    accentColor: 'from-indigo-505 to-purple-600'
  },
  {
    id: 'shanti',
    nameEN: 'Shanti Path (Peace Chant)',
    nameHI: 'शान्ति पाठ (शांति मंत्र)',
    sourceEN: 'Yajurveda (36.17)',
    sourceHI: 'यजुर्वेद (अध्याय ३६, मन्त्र १७)',
    textEN: 'oṃ dyauḥ śāntir-antarikṣaṃ śāntiḥ pṛthivī śāntir-āpaḥ śāntir-oṣadhayaḥ śāntiḥ | vana-spatayaḥ śāntir-viśvedevāḥ śāntiḥ brahma śāntiḥ sarvaṃ śāntiḥ ||',
    textHI: 'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः । वनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः ॥',
    significanceEN: 'May peace pervade the celestial skies, the atmosphere, and the earth. May the waters, herbs, forests, cosmic deities, and all creation rest in absolute harmony.',
    significanceHI: 'द्युलोक (आकाश) शांत हो, अंतरिक्ष शांत हो, पृथ्वी शांत हो, जल शांत हो, औषधियां शांत हों, वनस्पतियां शांत हों, सभी देव शांत हों, परब्रह्म शांत हो और संपूर्ण सृष्टि में परम शांति व्याप्त हो।',
    audioUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Shantimantra.ogg',
    accentColor: 'from-sky-500 to-blue-600'
  }
];

type BackgroundMusicType = 'none' | 'tanpura' | 'temple' | 'havan' | 'stream' | 'binaural';

const VedicResonancePlayer: React.FC<VedicResonancePlayerProps> = ({ language }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [chantVolume, setChantVolume] = useState(0.85);
  const [bgVolume, setBgVolume] = useState(0.40);
  const [bgMusic, setBgMusic] = useState<BackgroundMusicType>('tanpura');
  const [pitchControl, setPitchControl] = useState(432); // Solfeggio / Vedic standard base
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ambientInfoOpen, setAmbientInfoOpen] = useState(false);

  // Audio References
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioHtmlRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  
  // Real-time Synth Web Audio nodes
  const sourceGainNodeRef = useRef<GainNode | null>(null);
  const bgGainNodeRef = useRef<GainNode | null>(null);
  const tanpuraNodeRef = useRef<{ os1: OscillatorNode; os2: OscillatorNode; gain: GainNode } | null>(null);
  const fireCracklerRef = useRef<{ scriptNode: ScriptProcessorNode; gain: GainNode } | null>(null);
  const streamNodeRef = useRef<{ scriptNode: ScriptProcessorNode; gain: GainNode } | null>(null);
  const bellTimerRef = useRef<any>(null);
  const binauralNodeRef = useRef<{ osL: OscillatorNode; osR: OscillatorNode; splitter: ChannelSplitterNode; merger: ChannelMergerNode; gain: GainNode } | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];
  const currentFont = language === 'HI' ? 'font-hindi' : 'font-sans';

  // Initialize Audio Context on Interaction
  const initAudio = () => {
    if (audioContextRef.current) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      // Create Analyser for circular waveform
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;

      // Master Gain for Chanting Vocals
      const sourceGain = ctx.createGain();
      sourceGain.gain.value = chantVolume;
      sourceGainNodeRef.current = sourceGain;

      // Master Gain for Synthesized Background Music
      const bgGain = ctx.createGain();
      bgGain.gain.value = bgVolume;
      bgGainNodeRef.current = bgGain;

      // Connect HTMl Audio Element via source node if not done yet
      if (audioHtmlRef.current) {
        // Fix CORS if needed
        audioHtmlRef.current.crossOrigin = "anonymous";
        const sourceNode = ctx.createMediaElementSource(audioHtmlRef.current);
        audioNodeRef.current = sourceNode;
        sourceNode.connect(sourceGain);
      }

      // Connect standard sound paths to destination
      sourceGain.connect(analyser);
      bgGain.connect(analyser);
      analyser.connect(ctx.destination);

      // Start live animation visualizer loop
      startWaveAnimator();
      
      // Seed initial background ambient synthesizer state
      updateBackgroundSynthNodes();

    } catch (e) {
      console.error("Web Audio Context creation failed:", e);
    }
  };

  // Synchronize interactive Vol Sliders to Web Audio context nodes
  useEffect(() => {
    if (sourceGainNodeRef.current) {
      sourceGainNodeRef.current.gain.setValueAtTime(chantVolume, audioContextRef.current?.currentTime || 0);
    }
  }, [chantVolume]);

  useEffect(() => {
    if (bgGainNodeRef.current) {
      bgGainNodeRef.current.gain.setValueAtTime(bgVolume, audioContextRef.current?.currentTime || 0);
    }
  }, [bgVolume]);

  useEffect(() => {
    // Re-adjust background music structure if playing or ambient settings change
    if (isPlaying && audioContextRef.current) {
      updateBackgroundSynthNodes();
    }
  }, [bgMusic, isPlaying, pitchControl]);

  // Track loader hook
  useEffect(() => {
    if (audioHtmlRef.current) {
      audioHtmlRef.current.src = currentTrack.audioUrl;
      audioHtmlRef.current.load();
      setCurrentTime(0);
      if (isPlaying) {
        audioHtmlRef.current.play().catch(e => {
          console.warn("Autoplay blocked/failed, pausing track state", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  // Clean ambient generators
  const stopAllBackgroundSynths = () => {
    // 1. Tanpura
    if (tanpuraNodeRef.current) {
      try {
        tanpuraNodeRef.current.os1.stop();
        tanpuraNodeRef.current.os2.stop();
      } catch (e) {}
      tanpuraNodeRef.current = null;
    }
    // 2. Bell Timer
    if (bellTimerRef.current) {
      clearInterval(bellTimerRef.current);
      bellTimerRef.current = null;
    }
    // 3. Binaural Schumann Beats
    if (binauralNodeRef.current) {
      try {
        binauralNodeRef.current.osL.stop();
        binauralNodeRef.current.osR.stop();
      } catch (e) {}
      binauralNodeRef.current = null;
    }
    // 4. Havan fire
    if (fireCracklerRef.current) {
      try {
        fireCracklerRef.current.scriptNode.disconnect();
      } catch (e) {}
      fireCracklerRef.current = null;
    }
    // 5. Himalayan Stream
    if (streamNodeRef.current) {
      try {
        streamNodeRef.current.scriptNode.disconnect();
      } catch (e) {}
      streamNodeRef.current = null;
    }
  };

  // Update dynamic synthesizer nodes in real time based on active selection
  const updateBackgroundSynthNodes = () => {
    const ctx = audioContextRef.current;
    const bgGainNode = bgGainNodeRef.current;
    if (!ctx || !bgGainNode) return;

    // First clear active ones
    stopAllBackgroundSynths();

    if (!isPlaying) return;

    switch (bgMusic) {
      case 'tanpura': {
        // Vedic Deep String Hum using FM / Rich Additive oscillators
        const fundamental = pitchControl / 4; // C2 range, i.e. ~108Hz
        
        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(fundamental, ctx.currentTime);
        
        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(fundamental * 1.5, ctx.currentTime); // Perfect fifth drone

        // Beautiful filter to give warm wooden resonant string quality
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(fundamental * 2.8, ctx.currentTime);
        filter.Q.setValueAtTime(2.0, ctx.currentTime);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.7, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(subGain);
        subGain.connect(bgGainNode);

        osc1.start();
        osc2.start();

        tanpuraNodeRef.current = { os1: osc1, os2: osc2, gain: subGain };
        break;
      }
      case 'binaural': {
        // Theta Astral Meditation Beats (base solfeggio pitch in left ear, slightly elevated in right)
        const hzL = pitchControl / 2; // e.g., 216Hz grounding
        const hzR = hzL + 7.83;  // Cosmic Schumann Resonance Frequency offset

        const oscL = ctx.createOscillator();
        oscL.type = 'sine';
        oscL.frequency.setValueAtTime(hzL, ctx.currentTime);

        const oscR = ctx.createOscillator();
        oscR.type = 'sine';
        oscR.frequency.setValueAtTime(hzR, ctx.currentTime);

        const splitter = ctx.createChannelSplitter(2);
        const merger = ctx.createChannelMerger(2);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.5, ctx.currentTime);

        // Split frequency routes to left/right for binaural effect
        oscL.connect(merger, 0, 0);
        oscR.connect(merger, 0, 1);
        merger.connect(subGain);
        subGain.connect(bgGainNode);

        oscL.start();
        oscR.start();

        binauralNodeRef.current = { osL: oscL, osR: oscR, splitter, merger, gain: subGain };
        break;
      }
      case 'temple': {
        // High frequency decayed bell chime triggered every 8 seconds
        const triggerBellStrike = () => {
          if (!ctx) return;
          const oscBell = ctx.createOscillator();
          const oscHarmonic1 = ctx.createOscillator();
          const bellGain = ctx.createGain();

          oscBell.type = 'sine';
          // Harmonics tuned to beautiful frequency multiples
          oscBell.frequency.setValueAtTime(pitchControl * 2, ctx.currentTime); 
          oscHarmonic1.type = 'triangle';
          oscHarmonic1.frequency.setValueAtTime(pitchControl * 3.51, ctx.currentTime);

          bellGain.gain.setValueAtTime(0.35, ctx.currentTime);
          // Rich cathedral glass exponential decay
          bellGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 5.5);

          const delay = ctx.createDelay();
          delay.delayTime.setValueAtTime(0.28, ctx.currentTime);
          const feedback = ctx.createGain();
          feedback.gain.setValueAtTime(0.3, ctx.currentTime);

          // Delay loop feedback to mimic mountain valleys
          oscBell.connect(bellGain);
          oscHarmonic1.connect(bellGain);
          
          bellGain.connect(bgGainNode);
          bellGain.connect(delay);
          delay.connect(feedback);
          feedback.connect(delay);
          delay.connect(bgGainNode);

          oscBell.start();
          oscHarmonic1.start();

          // Stop oscillator nodes upon complete decay
          setTimeout(() => {
            try {
              oscBell.stop();
              oscHarmonic1.stop();
            } catch(e) {}
          }, 6000);
        };

        // Immediately strike once, then set cron
        triggerBellStrike();
        bellTimerRef.current = setInterval(triggerBellStrike, 8000);
        break;
      }
      case 'havan': {
        // Beautiful Vedic Havan Fire Crackles using white/pink noise pulses
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(1000, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(0.3, ctx.currentTime);

        // ScriptProcessorNode to randomly inject popping transients representing cedar fire wood snap
        const scriptNode = ctx.createScriptProcessor(4096, 1, 1);
        scriptNode.onaudioprocess = (audioProcessingEvent) => {
          const inputBuffer = audioProcessingEvent.inputBuffer;
          const outputBuffer = audioProcessingEvent.outputBuffer;
          
          const inData = inputBuffer.getChannelData(0);
          const outData = outputBuffer.getChannelData(0);

          for (let sample = 0; sample < inputBuffer.length; sample++) {
            outData[sample] = inData[sample] * 0.12; // Base wind soft hiss
            
            // Random pop spikes representing crackling embers
            if (Math.random() > 0.9995) {
              const spikeFactor = Math.random() * 0.8;
              for (let k = 0; k < 15; k++) {
                if (sample + k < inputBuffer.length) {
                  outData[sample + k] += Math.sin(k * 0.52) * spikeFactor;
                }
              }
            }
          }
        };

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.6, ctx.currentTime);

        whiteNoise.connect(noiseFilter);
        noiseFilter.connect(scriptNode);
        scriptNode.connect(subGain);
        subGain.connect(bgGainNode);

        whiteNoise.start();
        fireCracklerRef.current = { scriptNode, gain: subGain };
        break;
      }
      case 'stream': {
        // Himalayan river stream using slow sweeps of filtered noise
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.Q.setValueAtTime(0.4, ctx.currentTime);

        // LFO sweeps the filter to recreate fluid wave swells
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // Slow 12 seconds cycle
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(250, ctx.currentTime); // Sweep breadth (250Hz variance)

        noiseFilter.frequency.setValueAtTime(450, ctx.currentTime); // Central stream tone

        const scriptNode = ctx.createScriptProcessor(4096, 1, 1);
        scriptNode.onaudioprocess = (event) => {
          const inp = event.inputBuffer.getChannelData(0);
          const outp = event.outputBuffer.getChannelData(0);
          for (let i = 0; i < inp.length; i++) {
            outp[i] = inp[i] * 0.45; // Volume damping
          }
        };

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.9, ctx.currentTime);

        whiteNoise.connect(noiseFilter);
        
        // Connect LFO sweep to filter frequency parameter
        lfo.connect(lfoGain);
        lfoGain.connect(noiseFilter.frequency);
        
        noiseFilter.connect(scriptNode);
        scriptNode.connect(subGain);
        subGain.connect(bgGainNode);

        lfo.start();
        whiteNoise.start();

        streamNodeRef.current = { scriptNode, gain: subGain };
        break;
      }
      default:
        break;
    }
  };

  // Real-Time Canvas Animator for Golden Circular Mandala Resonance Aura
  const startWaveAnimator = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationFrameRef.current = requestAnimationFrame(draw);

      const width = canvas.width;
      const height = canvas.height;

      // Deep dark rich background clear
      ctx.fillStyle = 'rgba(11, 15, 27, 0.45)'; // Sleek semi-transparent overlay
      ctx.fillRect(0, 0, width, height);

      // Get real time frequency data
      analyser.getByteFrequencyData(dataArray);

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) * 0.22;

      // Draw celestial radiating auric rings
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        ctx.strokeStyle = ring === 0 
          ? 'rgba(242, 121, 53, 0.15)'   // Saffron core
          : ring === 1 
            ? 'rgba(212, 163, 89, 0.08)' // Amber middle ring
            : 'rgba(20, 184, 166, 0.04)'; // Soft Teal peripheral aura
        
        ctx.lineWidth = 1.5;
        const scaleVal = 1 + ring * 0.35;
        ctx.arc(centerX, centerY, baseRadius * scaleVal, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw primary active frequency wave (Mandala Nodes representation)
      ctx.beginPath();
      ctx.lineWidth = 2.5;

      // Dynamic golden linear gradient for the ring
      const grad = ctx.createRadialGradient(centerX, centerY, baseRadius * 0.5, centerX, centerY, baseRadius * 1.8);
      grad.addColorStop(0, '#f27935'); // Saffron
      grad.addColorStop(0.5, '#d4a359'); // Gold
      grad.addColorStop(1, '#14b8a6'); // Teal

      ctx.strokeStyle = grad;

      const pointsCount = 64;
      for (let i = 0; i < pointsCount; i++) {
        const angle = (i / pointsCount) * Math.PI * 2;
        
        // Map frequency data points symmetrically
        const dataIndex = Math.floor((i / pointsCount) * bufferLength * 0.6);
        const dynamicAmplitude = dataArray[dataIndex] || 0;
        
        // Circular offset calculation
        const offsetRadius = baseRadius + (dynamicAmplitude * 0.18);
        const x = centerX + Math.cos(angle) * offsetRadius;
        const y = centerY + Math.sin(angle) * offsetRadius;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();

      // Add central holy glowing cosmic dot matching general amplitude
      let totalAmp = 0;
      for (let i = 0; i < bufferLength; i++) {
        totalAmp += dataArray[i];
      }
      const avgAmp = totalAmp / bufferLength;
      
      ctx.beginPath();
      ctx.fillStyle = 'rgba(242, 121, 53, 0.15)';
      ctx.arc(centerX, centerY, baseRadius * 0.35 + (avgAmp * 0.15), 0, Math.PI * 2);
      ctx.fill();

      // Devanagari Pranav/Auspicious glyph "🕉️" floating in absolute dead-center
      ctx.font = '24px Georgia, Devanagari';
      ctx.fillStyle = '#f27935';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🕉️', centerX, centerY);
    };

    draw();
  };

  // Soundscape Play/Pause Controller triggers everything appropriately
  const handlePlayToggle = () => {
    initAudio(); // Assures audio is fully loaded upon physical clicks

    // Resume suspended state in browsers if blocked
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    if (!audioHtmlRef.current) return;

    if (isPlaying) {
      audioHtmlRef.current.pause();
      setIsPlaying(false);
      // Stops active synths instantly
      stopAllBackgroundSynths();
    } else {
      audioHtmlRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Chant audio play failed, but playing live synthesizer", err);
        // Fallback: still enable background synths so they work instantly
        setIsPlaying(true);
      });
    }
  };

  const handleNextTrack = () => {
    initAudio();
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrevTrack = () => {
    initAudio();
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  // Audio metadata loaded triggers
  const onAudioDataLoaded = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    setDuration(e.currentTarget.duration);
  };

  const onAudioTimeUpdated = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    setCurrentTime(e.currentTarget.currentTime);
  };

  const onAudioTrackEnded = () => {
    // Loop around or step forward
    handleNextTrack();
  };

  const handleProgressBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetVal = parseFloat(e.target.value);
    setCurrentTime(targetVal);
    if (audioHtmlRef.current) {
      audioHtmlRef.current.currentTime = targetVal;
    }
  };

  // Clears nodes upon unmounting
  useEffect(() => {
    return () => {
      stopAllBackgroundSynths();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const formatSec = (seconds: number) => {
    if (isNaN(seconds)) return "00:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const LOCAL_VALS = {
    secTitle: { EN: "Vedic Resonance Chamber", HI: "वैदिक स्वर-साधना कक्ष" },
    secDesc: { EN: "Listen to professionally recorded Rigveda & Yajurveda chants overlaid with immersive real-time Web Audio Synthesizers.", HI: "ऋग्वेद और यजुर्वेद के सजीव प्रामाणिक मंत्र सुनें। सजीव वेब ऑडियो सिंथेसाइज़र बैकग्राउंड संगीत के साथ तीव्रता नियंत्रित करें।" },
    playingVocal: { EN: "Sacred Chant Vocal", HI: "पवित्र वैदिक मूल स्वर" },
    bgSynth: { EN: "Interactive Ambient Soundscape", HI: "ब्रह्मांडीय पृष्ठभूमि संगीत" },
    pitchHz: { EN: "Aura Grounding Focus Pitch (Solfeggio Hz)", HI: "आभा मंडल ध्यान तरंग दैर्घ्य (हर्ट्ज)" },
    bgNone: { EN: "None (Pure Silence)", HI: "मौन अभ्यास" },
    bgTanpura: { EN: "🕉️ Mystic 432Hz Tanpura Drone", HI: "🕉️ 432Hz रहस्यमयी तानपुरा नाद" },
    bgBinaural: { EN: "💫 Schumann Astral Beats (7.83Hz)", HI: "💫 शूमैन चक्र ध्यान तरंग (7.83Hz)" },
    bgBell: { EN: "🔔 Decaying Himalayan Gongs", HI: "🔔 दिव्य हिमालयन मंदिर घंटे" },
    bgHavan: { EN: "🔥 Sacred Sandalwood Havan Fire", HI: "🔥 पवित्र यज्ञ कुण्ड सन्निधि" },
    bgStream: { EN: "🌊 Ganga Gangotri High Waters", HI: "🌊 गंगोत्री पतित पावनी धारा" },
    sourceBadge: { EN: "Source Code", HI: "वैदिक स्रोत ग्रंथ" },
    signTitle: { EN: "Cosmic Essence", HI: "आध्यात्मिक तत्व तत्वार्थ" },
    lyricsTitle: { EN: "Sacred Sanskrit Vibration", HI: "सस्वर सजीव संस्कृत मूल" },
    ambientDescTitle: { EN: "Background Audio Synthesis Engine", HI: "पृष्ठभूमि ध्वनि संश्लेषण प्रणाली विवरण" },
    ambientDescTxt: {
      EN: "Our real-time engine synthesizes rich, mathematically pure acoustic soundscapes directly inside your browser container using standard pure Web Audio APIs, bypassing external network delays and providing absolute interference-free feedback.",
      HI: "यह प्रणाली सीधे ब्राउज़र की वेब ऑडियो कम्प्यूटेशन क्षमताओं का उपयोग कर सजीव, शुद्ध गणितीय आवृत्तियों पर केंद्रित पृष्ठभूमि संगीत उत्पन्न करती है। नेटवर्क से पूर्णतः अप्रभावित और सुरक्षित।"
    }
  };

  return (
    <div className="p-4 sm:p-5.5 rounded-3xl bg-gradient-to-br from-navy-light/50 via-navy-light/80 to-navy-dark/95 border border-saffron/25 dark:border-gold-DEFAULT/15 shadow-xl relative overflow-hidden transition-all duration-300">
      
      {/* Visual background mandala glow */}
      <div className="absolute top-[-50px] right-[-30px] w-48 h-48 rounded-full bg-saffron/10 blur-3xl pointer-events-none select-none" />
      <div className="absolute bottom-[-50px] left-[-30px] w-48 h-48 rounded-full bg-teal-500/10 blur-3xl pointer-events-none select-none" />

      {/* HTML5 Audio element - isolated hidden backend trigger */}
      <audio 
        ref={audioHtmlRef}
        onLoadedMetadata={onAudioDataLoaded}
        onTimeUpdate={onAudioTimeUpdated}
        onEnded={onAudioTrackEnded}
        preload="auto"
      />

      {/* Header Info Banner */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left border-b border-gray-150/10 dark:border-white/5 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-black bg-saffron/10 text-saffron dark:text-gold-light border border-saffron/20 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-ping" />
            <span>{language === 'HI' ? "सस्वर स्वर विन्यास कक्ष" : "SACRED VEDIC HARMONICS"}</span>
          </span>
          <h2 className={`text-md sm:text-lg font-extrabold text-white leading-none ${currentFont}`}>
            {LOCAL_VALS.secTitle[language]}
          </h2>
          <p className="text-[11px] text-gray-400 dark:text-gray-350 mt-1.5 leading-relaxed font-sans">
            {LOCAL_VALS.secDesc[language]}
          </p>
        </div>

        {/* Dynamic visual information modal toggle */}
        <button
          type="button"
          onClick={() => setAmbientInfoOpen(!ambientInfoOpen)}
          className="p-1.5 rounded-xl border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white transition-all cursor-pointer self-start sm:self-center"
          title="Synthesizer Engine Information"
        >
          <Info className="w-4 h-4" />
        </button>
      </header>

      {/* Real-time Synth information overlay banner */}
      {ambientInfoOpen && (
        <div className="mt-3 p-3.5 rounded-2xl bg-saffron/5 border border-saffron/25 text-left text-[11px] text-gray-300 animate-slide-down space-y-1">
          <h4 className="font-extrabold text-saffron flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{LOCAL_VALS.ambientDescTitle[language]}</span>
          </h4>
          <p className="leading-relaxed leading-normal">{LOCAL_VALS.ambientDescTxt[language]}</p>
        </div>
      )}

      {/* Central Visualizer and Playlist Controller Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5.5 mt-5">
        
        {/* Left Side: Glowing Golden circular Visualizer deck */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 bg-[#0b0f1b] rounded-2xl border border-white/5 relative overflow-hidden group">
          
          <div className="relative w-full aspect-square max-w-[200px] flex items-center justify-center">
            {/* Standard Canvas for high performance frame drawing */}
            <canvas 
              ref={canvasRef} 
              width={260} 
              height={260} 
              className="absolute inset-0 w-full h-full rounded-full"
            />
          </div>

          {/* Current track metadata name plate overlay */}
          <div className="mt-4 text-center z-10 w-full select-none">
            <h3 className={`text-sm font-extrabold text-saffron block tracking-tight ${currentFont}`}>
              {language === 'HI' ? currentTrack.nameHI : currentTrack.nameEN}
            </h3>
            <span className="text-[9.5px] uppercase tracking-wider font-mono text-gray-500 block mt-0.5">
              {language === 'HI' ? currentTrack.sourceHI : currentTrack.sourceEN}
            </span>
          </div>

          {/* Progress Seek Bar */}
          <div className="w-full mt-4 space-y-1 z-10">
            <input 
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleProgressBarChange}
              className="w-full accent-saffron bg-gray-800 rounded-lg cursor-pointer h-1"
            />
            <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
              <span>{formatSec(currentTime)}</span>
              <span>{formatSec(duration)}</span>
            </div>
          </div>

          {/* Deck Play / Skip Controls */}
          <div className="flex items-center gap-4 mt-3 z-10">
            <button
              type="button"
              onClick={handlePrevTrack}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all scale-100 hover:scale-105 active:scale-95 cursor-pointer"
              title="Previous Chant Track"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handlePlayToggle}
              className="p-4 rounded-full bg-gradient-to-r from-saffron to-amber-500 text-white shadow-lg transition-all transform scale-100 hover:scale-108 active:scale-95 flex items-center justify-center cursor-pointer"
              title={isPlaying ? "Pause Soundscape" : "Start Soundscape"}
            >
              {isPlaying ? <Pause className="w-5.5 h-5.5 fill-current" /> : <Play className="w-5.5 h-5.5 fill-current ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleNextTrack}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all scale-100 hover:scale-105 active:scale-95 cursor-pointer"
              title="Next Chant Track"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Mixing Control desk and detailed translation summary */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          
          {/* Dual Channel Vol Slider Mixing Board */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3.5">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-gray-400">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-saffron" />
                <span>Vedic Audio-Channel Mixer</span>
              </span>
              <span className="text-[10px] text-emerald-500 font-bold">● Live Synthesis Channel</span>
            </div>

            {/* Vocal Channel Vol Slider */}
            <div className="space-y-1 text-left">
              <div className="flex justify-between items-center text-xs text-gray-300">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="text-saffron-dark text-xs">🗣️</span>
                  <span>{LOCAL_VALS.playingVocal[language]}</span>
                </span>
                <span className="font-mono text-[11px] font-bold">{Math.round(chantVolume * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Volume1 className="w-3.5 h-3.5 text-gray-400" />
                <input 
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={chantVolume}
                  onChange={(e) => setChantVolume(parseFloat(e.target.value))}
                  className="flex-1 accent-saffron bg-gray-800 rounded-lg cursor-pointer h-1.5"
                />
                <Volume2 className="w-3.5 h-3.5 text-saffron" />
              </div>
            </div>

            {/* Synthesized BG Music channel slider */}
            <div className="space-y-1 text-left">
              <div className="flex justify-between items-center text-xs text-gray-300">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="text-teal-500 text-xs">🌌</span>
                  <span>{LOCAL_VALS.bgSynth[language]}</span>
                </span>
                <span className="font-mono text-[11px] font-bold">{Math.round(bgVolume * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                {bgVolume === 0 ? <VolumeX className="w-3.5 h-3.5 text-gray-400" /> : <Volume1 className="w-3.5 h-3.5 text-gray-400" />}
                <input 
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={bgVolume}
                  onChange={(e) => setBgVolume(parseFloat(e.target.value))}
                  className="flex-1 accent-teal-500 bg-gray-800  rounded-lg cursor-pointer h-1.5"
                />
                <Volume2 className="w-3.5 h-3.5 text-teal-400" />
              </div>
            </div>

            {/* Ambient Multi Selector Cards */}
            <div className="space-y-1 text-left pt-1">
              <label className="text-[10px] tracking-wider uppercase font-bold text-gray-400">
                Select Active Ambient Energy
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {([
                  { id: 'none', label: LOCAL_VALS.bgNone[language], icon: '🔇' },
                  { id: 'tanpura', label: LOCAL_VALS.bgTanpura[language], icon: '🕉️' },
                  { id: 'binaural', label: LOCAL_VALS.bgBinaural[language], icon: '💫' },
                  { id: 'temple', label: LOCAL_VALS.bgBell[language], icon: '🔔' },
                  { id: 'havan', label: LOCAL_VALS.bgHavan[language], icon: '🔥' },
                  { id: 'stream', label: LOCAL_VALS.bgStream[language], icon: '🌊' }
                ] as const).map((sound) => {
                  const isActive = bgMusic === sound.id;
                  return (
                    <button
                      key={sound.id}
                      type="button"
                      onClick={() => setBgMusic(sound.id)}
                      className={`p-2 rounded-xl text-left text-[10.5px] font-bold border flex flex-col justify-between transition-all select-none cursor-pointer h-14 ${
                        isActive
                          ? 'bg-teal-500/10 border-teal-500 text-teal-400 scale-102 shadow-2xs'
                          : 'bg-white/[0.01] hover:bg-white/[0.03] border-white/5 text-gray-400'
                      }`}
                    >
                      <span className="text-md leading-none">{sound.icon}</span>
                      <span className="truncate w-full block mt-1 leading-tight">{sound.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 432Hz / 528Hz Micro Tuning Pitch Controller slider */}
            <div className="space-y-1.5 text-left pt-1">
              <div className="flex justify-between items-center text-[10px] text-gray-400 leading-none">
                <span className="uppercase font-bold">{LOCAL_VALS.pitchHz[language]}</span>
                <span className="font-mono text-saffron-dark dark:text-gold-light font-extrabold text-[11px]">{pitchControl} Hz</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <span className="text-[10px] font-mono opacity-50">396Hz</span>
                <input 
                  type="range"
                  min={396}
                  max={528}
                  step={1}
                  value={pitchControl}
                  onChange={(e) => setPitchControl(parseInt(e.target.value))}
                  className="flex-1 accent-saffron bg-gray-800 rounded-lg cursor-pointer h-1"
                />
                <span className="text-[10px] font-mono opacity-50 font-bold text-saffron">528Hz</span>
              </div>
            </div>

          </div>

          {/* Core Sanskrit Lyrics Display */}
          <div className="p-4 rounded-2xl bg-[#0b0f1b]/60 border border-white/5 space-y-3.5 text-left">
            <div>
              <span className="text-[8px] font-black tracking-widest bg-saffron/10 text-saffron px-2.5 py-0.5 rounded-full select-none">
                {LOCAL_VALS.lyricsTitle[language].toUpperCase()}
              </span>
              <p className="font-serif italic text-sm text-yellow-100 leading-relaxed mt-2.5 text-center px-4 font-black">
                {language === 'HI' ? currentTrack.textHI : currentTrack.textEN}
              </p>
            </div>

            <div className="border-t border-white/5 pt-3">
              <span className="text-[8px] font-black tracking-widest bg-teal-500/10 text-teal-400 px-2.5 py-0.5 rounded-full select-none">
                {LOCAL_VALS.signTitle[language].toUpperCase()}
              </span>
              <p className="text-[11.5px] text-gray-300 leading-relaxed mt-2.5">
                {language === 'HI' ? currentTrack.significanceHI : currentTrack.significanceEN}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default VedicResonancePlayer;
