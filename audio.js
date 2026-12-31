// Tactile Web Audio Synthesizer: Felt-Tip Red Marker Scratch, Rubber Stamp THUNK, Paper Flip
(function () {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Dry chisel-tip Sharpie/felt marker swipe across cotton bond paper
  function playMarkerSwipe(durationSec = 0.24, pitchShift = 1.0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.max(1, Math.floor(c.sampleRate * durationSec));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    // Textured fibrous paper grain noise
    let last = 0;
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      const white = Math.random() * 2 - 1;
      last = last * 0.42 + white * 0.58;
      // Subtle paper fiber flutter
      const flutter = 0.72 + 0.28 * Math.sin(i * 0.045 * pitchShift);
      data[i] = last * env * flutter * 0.65;
    }

    const src = c.createBufferSource();
    src.buffer = buf;

    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1650 * pitchShift, now);
    bp.frequency.exponentialRampToValueAtTime(2400 * pitchShift, now + durationSec * 0.75);
    bp.Q.value = 1.85;

    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 620;

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    src.connect(bp);
    bp.connect(hp);
    hp.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + durationSec + 0.02);
  }

  // Soft green highlighter tick for survived human-moat lines
  function playSurviveTick() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(740, now + 0.065);
    const g = c.createGain();
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  // Heavy wooden rubber stamp THUNK on cotton desk
  function playStampThunk() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;

    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(148, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

    const g1 = c.createGain();
    g1.gain.setValueAtTime(0.45, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(g1);
    g1.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.18);

    // Crisp mechanical contact snap
    const snapLen = Math.floor(c.sampleRate * 0.05);
    const buf = c.createBuffer(1, snapLen, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < snapLen; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.2));
    }
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const filt = c.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.value = 980;
    filt.Q.value = 1.2;
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.32, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    noise.connect(filt);
    filt.connect(g2);
    g2.connect(c.destination);
    noise.start(now);
    noise.stop(now + 0.055);
  }

  // Crisp paper flip / rewrite switch
  function playPaperFlip() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.floor(c.sampleRate * 0.11);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.35;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1400;
    const g = c.createGain();
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    src.connect(hp);
    hp.connect(g);
    g.connect(c.destination);
    src.start(now);
    src.stop(now + 0.12);
  }

  window.RedactorAudio = {
    playMarkerSwipe,
    playSurviveTick,
    playStampThunk,
    playPaperFlip,
    setEnabled(val) { enabled = !!val; },
    isEnabled() { return enabled; }
  };
})();
