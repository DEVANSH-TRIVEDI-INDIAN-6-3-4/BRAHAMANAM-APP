import { EVENTS_DATA, EventItem } from "../tabs/Events";

export function parseEventStartDateTime(dateStr: string, timeStrEn: string): Date | null {
  try {
    const match = timeStrEn.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return null;

    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();

    if (ampm === "PM" && hours < 12) {
      hours += 12;
    } else if (ampm === "AM" && hours === 12) {
      hours = 0;
    }

    const [year, month, day] = dateStr.split("-").map(Number);
    // Create local Date object
    return new Date(year, month - 1, day, hours, minutes, 0, 0);
  } catch (e) {
    console.error("Error parsing event datetime:", e);
    return null;
  }
}

let sharedAudioCtx: AudioContext | null = null;

function getSharedAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;
  
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioContextClass();
  }
  
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

// Synthesize a highly realistic, harmonic, rich copper-bronze temple bell sound using Web Audio API physical modeling
export function playSacredBellSound() {
  try {
    if (typeof window !== 'undefined') {
      const soundEnabled = localStorage.getItem('sacred_sounds_enabled') !== 'false';
      if (!soundEnabled) return;
    }
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Fundamental pitch of a large heavy brass temple bell (around B3)
    const f = 240; 

    // Soundboard / Master output volume envelope
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.85, now + 0.006); // Extremely fast mallet strike transient
    masterGain.gain.exponentialRampToValueAtTime(0.55, now + 0.12);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.0); // Majestic slow decay

    // 1. Direct High-Pitch Mallet Strike Click (for realistic clapper impact physics)
    const transientFreqs = [1250, 2180, 3240, 4800];
    transientFreqs.forEach((freq, idx) => {
      const strikeOsc = ctx.createOscillator();
      const strikeGain = ctx.createGain();
      
      strikeOsc.type = "sine";
      strikeOsc.frequency.setValueAtTime(freq, now);
      
      // Extremely quick exponential decay for mallet attack
      strikeGain.gain.setValueAtTime(0.22 / (idx + 1), now);
      strikeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05 + idx * 0.03);
      
      strikeOsc.connect(strikeGain);
      strikeGain.connect(ctx.destination);
      strikeOsc.start(now);
      strikeOsc.stop(now + 0.5);
    });

    // 2. Beautiful Harmonic and Inharmonic Partials representing bronze bell alloy physics
    // Standard bell partial ratios: Hum, Prime, Tierce (Minor 3rd), Quint (Perfect 5th), Nominal (Octave), etc.
    // Plus slightly detuned dual oscillators on fundamental components to trigger actual "beating" wave interference patterns.
    const partials = [
      { ratio: 0.5,  gain: 0.35, decay: 6.0, detune: 1.5 },  // Hum Tone (Sub-octave)
      { ratio: 0.5,  gain: 0.30, decay: 6.0, detune: -1.0 }, // Hum Tone Detuning (Creates majestic beating)
      { ratio: 1.0,  gain: 0.45, decay: 4.8, detune: 0.0 },  // Prime / Fundamental
      { ratio: 1.0,  gain: 0.35, decay: 4.8, detune: 0.9 },  // Prime Detuning
      { ratio: 1.2,  gain: 0.40, decay: 4.0, detune: 0.0 },  // Tierce (Minor 3rd - gives Indian bells their meditative color)
      { ratio: 1.5,  gain: 0.32, decay: 3.2, detune: 0.5 },  // Quint (Perfect 5th)
      { ratio: 2.0,  gain: 0.24, decay: 2.5, detune: -0.5 }, // Nominal (Octave above)
      { ratio: 2.3,  gain: 0.18, decay: 1.8, detune: 0.0 },  // Decime
      { ratio: 2.5,  gain: 0.14, decay: 1.4, detune: 0.0 },  // Supernominal
      { ratio: 3.0,  gain: 0.10, decay: 1.0, detune: 0.0 },  // Double Octave / Quint
      { ratio: 4.2,  gain: 0.06, decay: 0.7, detune: 0.0 }   // High shimmering upper partials
    ];

    partials.forEach((part) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      const exactFreq = f * part.ratio;
      osc.frequency.setValueAtTime(exactFreq, now);
      if (part.detune !== 0) {
        osc.detune.setValueAtTime(part.detune * 12, now); // precise detune cents shift
      }

      // Dynamic envelopes per partial (higher registers dissolve faster)
      gainNode.gain.setValueAtTime(0.001, now);
      gainNode.gain.linearRampToValueAtTime(part.gain, now + 0.012);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + part.decay);

      osc.connect(gainNode);
      gainNode.connect(masterGain);
      
      osc.start(now);
      osc.stop(now + part.decay + 0.2);
    });

    // 3. Sub-bass Ground Resonance (provides deep vibrational bass floor)
    const groundOsc = ctx.createOscillator();
    const groundGain = ctx.createGain();
    groundOsc.type = "sine";
    groundOsc.frequency.setValueAtTime(80, now); // Warm 80Hz humming floor
    groundGain.gain.setValueAtTime(0.001, now);
    groundGain.gain.linearRampToValueAtTime(0.28, now + 0.08);
    groundGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);
    groundOsc.connect(groundGain);
    groundGain.connect(masterGain);
    groundOsc.start(now);
    groundOsc.stop(now + 5.5);

    masterGain.connect(ctx.destination);
  } catch (err) {
    console.warn("Real Temple Bell synthesis failed:", err);
  }
}

// Request permissions for push system notifications
export async function requestNotificationPermission() {
  if (!("Notification" in window)) return false;
  
  if (Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return Notification.permission === "granted";
}

// Native system desktop pop-up
export function triggerSystemNotification(title: string, body: string) {
  if (!("Notification" in window)) return;

  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: "/favicon.ico",
      tag: "brahmanam-gathering",
      requireInteraction: true
    });
  }
}

// Synthesize an incredibly realistic and powerful Sacred Conch Shell (Shankhnaad) blower
// Features: Initial breath wind turbulence, lip-buzz pressure sliding launch, realistic 5.6Hz tremor/vibrato, formant filtering, and smooth wind-out tail decay
export function playShankhnaadSound() {
  try {
    if (typeof window !== 'undefined') {
      const soundEnabled = localStorage.getItem('sacred_sounds_enabled') !== 'false';
      if (!soundEnabled) return;
    }
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const baseNote = 135; // Majestic C#3 deep base pitch
    const duration = 5.2; // A beautiful long devtional blow session

    // 1. Initial Breath Puff & Air Turbulence (White noise passing through custom bandpass filter)
    try {
      const bSize = ctx.sampleRate * 2.2; // 2.2 seconds of rushing wind blend
      const bBuffer = ctx.createBuffer(1, bSize, ctx.sampleRate);
      const bData = bBuffer.getChannelData(0);
      for (let i = 0; i < bSize; i++) {
        bData[i] = Math.random() * 2 - 1;
      }
      const windSource = ctx.createBufferSource();
      windSource.buffer = bBuffer;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.setValueAtTime(500, now);
      windFilter.frequency.exponentialRampToValueAtTime(320, now + 1.2);
      windFilter.Q.setValueAtTime(1.8, now);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.001, now);
      windGain.gain.linearRampToValueAtTime(0.24, now + 0.15); // quick puff onset
      windGain.gain.exponentialRampToValueAtTime(0.04, now + 1.0); // settles into steady breath background
      windGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(ctx.destination);
      windSource.start(now);
      windSource.stop(now + 2.3);
    } catch (e) {
      console.warn("Noise buffer breath synthesis bypassed:", e);
    }

    // 2. The Core Lip-Buzzing Horn Engine
    // We combine sawtooth (brass/lip bite) with triangle (deep hollow shell volume) and classic envelope control
    const oscBody = ctx.createOscillator();   // Low resonant shell pipe
    const oscBrim = ctx.createOscillator();   // Harmonic lip buzz
    const oscAir = ctx.createOscillator();    // Secondary wind buzz

    oscBody.type = "triangle";
    oscBrim.type = "sawtooth";
    oscAir.type = "sawtooth";

    // Pitch envelope modeling natural physical breath pressure (starts flat, sweeps up, vibrates organically, drops down in fatigue)
    oscBody.frequency.setValueAtTime(110, now); // starts deep and loaded
    oscBody.frequency.exponentialRampToValueAtTime(baseNote, now + 0.75); // slides up as pressure builds
    oscBody.frequency.setValueAtTime(baseNote, now + 3.8);
    oscBody.frequency.exponentialRampToValueAtTime(105, now + duration); // pitch drop on wind exhaustion

    oscBrim.frequency.setValueAtTime(220, now);
    oscBrim.frequency.exponentialRampToValueAtTime(baseNote * 2, now + 0.82); // Octave overtone
    oscBrim.frequency.setValueAtTime(baseNote * 2, now + 3.8);
    oscBrim.frequency.exponentialRampToValueAtTime(210, now + duration);

    oscAir.frequency.setValueAtTime(330, now);
    oscAir.frequency.exponentialRampToValueAtTime(baseNote * 3, now + 0.90); // Powerful third harmonic
    oscAir.frequency.setValueAtTime(baseNote * 3, now + 3.8);
    oscAir.frequency.exponentialRampToValueAtTime(315, now + duration);

    // Warm, slightly non-perfect human lip waver and vibrato (LFO)
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.setValueAtTime(5.8, now); // Natural 5.8Hz devotional lip quiver
    vibratoGain.gain.setValueAtTime(3.8, now); // +/- 3.8 Hz pitch drift
    // Softly fade-in vibrato as lips fatigue
    vibratoGain.gain.linearRampToValueAtTime(5.2, now + 3.5);
    
    vibrato.connect(vibratoGain);
    vibratoGain.connect(oscBody.frequency);
    vibratoGain.connect(oscBrim.frequency);
    vibratoGain.connect(oscAir.frequency);

    // Human breath pressure modulation (causes small organic volume swell & shakiness)
    const tremolo = ctx.createOscillator();
    const tremoloGain = ctx.createGain();
    tremolo.type = "sine";
    tremolo.frequency.setValueAtTime(6.2, now);
    tremoloGain.gain.setValueAtTime(0.12, now);
    tremolo.connect(tremoloGain);

    // 3. Acoustic Formant Structure of physical shell windings (Lowpass filter + Peaking filter)
    const resonantShell = ctx.createBiquadFilter();
    resonantShell.type = "lowpass";
    resonantShell.Q.setValueAtTime(5.0, now);
    resonantShell.frequency.setValueAtTime(280, now);
    // Open up filter as intensity hits peak
    resonantShell.frequency.exponentialRampToValueAtTime(1250, now + 0.9);
    resonantShell.frequency.setValueAtTime(1250, now + 3.8);
    resonantShell.frequency.exponentialRampToValueAtTime(160, now + duration);

    const peakingBody = ctx.createBiquadFilter();
    peakingBody.type = "peaking";
    peakingBody.Q.setValueAtTime(3.5, now);
    peakingBody.frequency.setValueAtTime(410, now); // Shell chest format resonance
    peakingBody.gain.setValueAtTime(10.0, now);

    // 4. Wave Shaper (Adds warm analog saturation to smooth high frequencies and glue brassy waves)
    const saturationNode = ctx.createWaveShaper();
    // Simple warm-clipping curve
    const nSamples = 44100;
    const curve = new Float32Array(nSamples);
    for (let i = 0; i < nSamples; i++) {
      const x = (i * 2) / nSamples - 1;
      // Soft saturation symmetric mapping
      curve[i] = Math.tanh(x * 1.5) / Math.tanh(1.5);
    }
    saturationNode.curve = curve;

    // Master Volume Swell Envelope
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.25, now + 0.2); // initial blowing expansion
    masterGain.gain.linearRampToValueAtTime(0.85, now + 0.95);  // hits triumphant fortissimo
    masterGain.gain.setValueAtTime(0.85, now + 3.8);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration); // fades as lung capacity completes

    // Connect node chain
    oscBody.connect(resonantShell);
    oscBrim.connect(resonantShell);
    oscAir.connect(resonantShell);

    resonantShell.connect(peakingBody);
    peakingBody.connect(saturationNode);
    saturationNode.connect(masterGain);
    tremoloGain.connect(masterGain.gain); // apply tremolo shake

    masterGain.connect(ctx.destination);

    // Ignition of divine vibration
    vibrato.start(now);
    tremolo.start(now);
    oscBody.start(now);
    oscBrim.start(now);
    oscAir.start(now);

    vibrato.stop(now + duration);
    tremolo.stop(now + duration);
    oscBody.stop(now + duration);
    oscBrim.stop(now + duration);
    oscAir.stop(now + duration);
  } catch (err) {
    console.warn("Devotional Shankhnaad synthesis failed:", err);
  }
}

