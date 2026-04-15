// ═══════════════════════════════════════════════════════════
// 🔊 MATH QUEST — SOUND ENGINE (Web Audio API)
// ═══════════════════════════════════════════════════════════
// All sounds are synthesized — zero external audio files.

const SoundEngine = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume if suspended (browser autoplay policy)
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  // ── Helper: play a tone ──
  function playTone(freq, type, duration, startTime, volume = 0.15, detune = 0) {
    const c = getCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    if (detune) osc.detune.value = detune;

    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(c.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // ── Helper: noise burst (for percussive sounds) ──
  function playNoise(duration, startTime, volume = 0.08) {
    const c = getCtx();
    const bufferSize = c.sampleRate * duration;
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const gain = c.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    // Bandpass filter for softer noise
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 800;
    filter.Q.value = 1;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);

    noise.start(startTime);
    noise.stop(startTime + duration);
  }

  return {
    get muted() { return muted; },
    set muted(val) { muted = val; },

    // ✅ Correct answer — rising two-tone chime
    playCorrect() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      playTone(523.25, "sine", 0.15, t, 0.18);       // C5
      playTone(659.25, "sine", 0.25, t + 0.08, 0.18); // E5
      playTone(783.99, "sine", 0.2, t + 0.16, 0.12);  // G5 (soft)
    },

    // ❌ Wrong answer — descending buzz
    playWrong() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      playTone(330, "sawtooth", 0.12, t, 0.1);
      playTone(260, "sawtooth", 0.15, t + 0.08, 0.1);
      playTone(200, "sawtooth", 0.2, t + 0.15, 0.08);
      playNoise(0.1, t, 0.06);
    },

    // 🎉 Level up — triumphant arpeggio
    playLevelUp() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
      notes.forEach((freq, i) => {
        playTone(freq, "sine", 0.3, t + i * 0.1, 0.15);
        playTone(freq * 1.005, "sine", 0.3, t + i * 0.1, 0.08); // slight chorus
      });
      // Shimmer
      playTone(1318.5, "sine", 0.5, t + 0.4, 0.06); // E6
    },

    // 💀 Game over — sad descending tones
    playGameOver() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      const notes = [440, 392, 349.23, 293.66]; // A4 G4 F4 D4
      notes.forEach((freq, i) => {
        playTone(freq, "triangle", 0.4, t + i * 0.25, 0.15);
      });
      playTone(261.63, "triangle", 0.8, t + 1.0, 0.12); // C4 final
    },

    // 🖱️ Button click / hover
    playClick() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      playTone(800, "sine", 0.05, t, 0.06);
      playTone(1200, "sine", 0.04, t + 0.02, 0.04);
    },

    // ⏱️ Timer tick warning (last 3 seconds)
    playTimerTick() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      playTone(600, "square", 0.06, t, 0.08);
      playTone(600, "square", 0.06, t + 0.12, 0.06);
    },

    // ▶️ Start game jingle
    playStart() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      const notes = [523.25, 587.33, 659.25, 783.99, 1046.5]; // C5 D5 E5 G5 C6
      notes.forEach((freq, i) => {
        playTone(freq, "sine", 0.18, t + i * 0.08, 0.14);
      });
      playNoise(0.05, t, 0.03); // subtle attack
    },

    // 💓 Health gained
    playHealthGain() {
      if (muted) return;
      const c = getCtx();
      const t = c.currentTime;

      playTone(440, "sine", 0.12, t, 0.1);
      playTone(554.37, "sine", 0.12, t + 0.1, 0.1);  // C#5
      playTone(659.25, "sine", 0.2, t + 0.2, 0.12);   // E5
    }
  };
})();
