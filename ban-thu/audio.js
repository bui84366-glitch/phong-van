// Original music and effects. No assets or network requests are needed to play them.
(() => {
  'use strict';

  let enabled = false, battle = false;
  let ctx, master, song, effects, string, reed, noiseBuffer;
  let timer, suspendTimer, step = 0, nextTime = 0;
  const lastPlayed = new Map();

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx = new Audio();
    const gain = (v, target) => {
      const g = ctx.createGain();
      g.gain.value = v;
      g.connect(target);
      return g;
    };
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -10;
    limiter.ratio.value = 6;
    limiter.knee.value = 8;
    limiter.connect(ctx.destination);
    master = gain(0, limiter);
    song = gain(0.68, master);
    effects = gain(0.88, master);

    // Short, dark reflections on the melody leave the action sounds clear.
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.265;
    const low = ctx.createBiquadFilter();
    low.frequency.value = 1800;
    song.connect(delay);
    delay.connect(low);
    const echo = gain(0.2, master);
    low.connect(echo);
    echo.connect(delay);

    const wave = partials => ctx.createPeriodicWave(
      new Float32Array(partials.length), new Float32Array(partials)
    );
    string = wave([0, 1, .48, .18, .13, .07, .02, .01, .025]);
    reed = wave([0, 1, .12, .05, .01, .018]);
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    nextTime = 0;
    lastPlayed.clear();
    ctx.onstatechange = schedule;
  }

  // Every voice owns its envelope and stops at the end of the decay.
  function voice(source, bus, time, duration, volume, attack, sustain = 0, filter) {
    const env = ctx.createGain();
    const end = time + duration;
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume, time + attack);
    if (sustain) env.gain.linearRampToValueAtTime(volume * .75, time + duration * sustain);
    env.gain.exponentialRampToValueAtTime(.0001, end);
    if (filter) {
      source.connect(filter);
      filter.connect(env);
    } else source.connect(env);
    env.connect(bus);
    source.start(time);
    source.stop(end + .003);
  }

  function tone(wave, time, hz, duration, volume, target = hz, bus = effects, attack = .004, sustain = 0) {
    const osc = ctx.createOscillator();
    if (typeof wave === 'string') osc.type = wave;
    else osc.setPeriodicWave(wave);
    osc.frequency.setValueAtTime(hz, time);
    if (target !== hz) osc.frequency.exponentialRampToValueAtTime(target, time + duration * .74);
    voice(osc, bus, time, duration, volume, attack, sustain);
    return osc;
  }

  function rush(time, hz, target, duration, volume, bus = effects, attack = .006) {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = .8;
    band.frequency.setValueAtTime(hz, time);
    band.frequency.exponentialRampToValueAtTime(target, time + duration * .68);
    voice(source, bus, time, duration, volume, attack, 0, band);
  }

  // Each score row gives the bass degree and eight melody subdivisions.
  // Empty subdivisions ring out. The second pass switches lead instruments.
  const village = [
    [ 0, 3, , 4, 5, , 3, 2, ],
    [-3, 1, , 2, , 3, , , ],
    [-1, 4, , 3, 4, , 6, 5, ],
    [-2, 3, , , , , 1, 2, ],
    [-3, 3, , 2, 1, 2, , 4, ],
    [ 0, 3, , , 2, 1, , , ],
    [-4, 0, , 1, , 2, 3, , 2],
    [-2, 1, , , , , , , ],
    [-1, 5, , 6, , , 5, 4, ],
    [-3, 2, , 4, 5, , , , ],
    [ 0, 3, , 2, , 1, , 0, ],
    [-2, 1, , , , 3, , , 4],
    [-3, 5, , , 4, 2, , 4, ],
    [-4, 3, , 2, 1, , 0, , ],
    [-2, 1, , 2, , 3, , 1, ],
    [ 0, 0, , , , , , , ]
  ];
  const fight = [
    [ 0, 0, , 3, , 5, , , 6],
    [ 0, 5, 4, 3, , 1, , 0, ],
    [-3, 2, , 4, , 5, 4, 3, ],
    [-2, 3, , , 1, 3, , , ],
    [ 0, 5, , 6, , 7, , 6, 5],
    [-1, 4, , 5, 4, , 3, 2, ],
    [-3, 2, , 1, , 0, , 1, ],
    [-2, 3, , , 2, 3, , , ]
  ];
  function playStep(time, part, beat) {
    const score = battle ? fight : village;
    const scale = battle ? [0, 2, 3, 7, 8] : [0, 2, 5, 7, 9];
    const hz = degree => 293.665 * 2 ** (Math.floor(degree / 5) + scale[(degree + 20) % 5] / 12);
    const bar = Math.floor(part / 8), i = part % 8;
    const row = score[bar % score.length], root = row[0], note = row[1 + i];
    const alternate = Math.floor(bar / score.length) % 2;

    if (i % 4 === 0 || (battle && (i === 3 || i === 6))) {
      const f = hz(root - 5);
      tone('triangle', time, f, beat * (battle ? 2.4 : 4.5), .095, f, song, .012);
      tone('sine', time, 155, .24, battle ? .135 : .07, 49, song);
    }
    if (i === 2 || i === 6 || (battle && i % 2)) {
      const f = hz(root + (i === 2 ? 3 : 0));
      tone(string, time, f, .51, battle ? .053 : .043, f, song);
    }
    if (i === 4 || (battle && i === 7)) {
      rush(time, 2300, 640, .18, battle ? .12 : .062, song);
      tone('triangle', time, 370, .13, .043, 250, song);
    } else if (i % 2) rush(time, 5100, 3600, .085, battle ? .043 : .022, song);

    if (note == null) return;
    const f = hz(note);
    if (!battle && (Math.floor(bar / 4) + alternate) % 2 && row[2 + i] == null) {
      const duration = beat * (row[3 + i] == null ? 3.1 : 2);
      const flute = tone(reed, time, f * .972, duration, .06, f * .972, song, .045, .64);
      flute.frequency.exponentialRampToValueAtTime(f, time + .076);
      for (let j = .12; j < duration; j += .096) {
        flute.frequency.linearRampToValueAtTime(f * (1 + .005 * Math.sin(32 * j)), time + j);
      }
    } else {
      if (i === 0 && bar % 4 === 2) {
        tone(string, time, hz(note - 1), .085, .05, f, song);
        time += .045;
      }
      tone(string, time, f * 1.012, battle ? .49 : .86, .095, f * 1.012, song)
        .frequency.exponentialRampToValueAtTime(f, time + .025);
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = null;
    if (!enabled || !ctx || ctx.state !== 'running' || document.hidden) return;
    if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + .025;
    const beat = 30 / (battle ? 138 : 88);
    while (nextTime < ctx.currentTime + .18) {
      playStep(nextTime, step++, beat);
      nextTime += beat;
    }
    timer = setTimeout(schedule, 80);
  }
  function sfx(name) {
    if (!enabled || !ctx || document.hidden || ctx.state === 'closed') return;
    const t = ctx.currentTime;
    if (t - (lastPlayed.get(name) ?? -1) < .055) return;
    lastPlayed.set(name, t);
    const chime = (notes, gap, length, gain) => notes.forEach((note, i) => {
      const hz = 293.665 * 2 ** (note / 12);
      tone(string, t + i * gap, hz, length, gain);
    });
    switch (name) {
      case 'open': chime([2, 7], .047, .2, .089); break;
      case 'close': chime([7, 2], .04, .17, .08); break;
      case 'talk': chime([5, 9, 7], .05, .135, .07); break;
      case 'accept': chime([7, 12, 14], .068, .32, .103); break;
      case 'coin': chime([12, 19], .067, .31, .095); break;
      case 'heal': chime([0, 5, 9, 12, 17], .064, .39, .076); break;
      case 'level': chime([2, 7, 9, 14, 12, 19], .083, .54, .12); break;
      case 'win':
        chime([0, 4, 7, 12, 9, 12, 16, 19], .113, .58, .12);
        tone('triangle', t + .79, 293.665, .83, .121);
        break;
      case 'lose': chime([7, 3, 0, -5, -12], .172, .8, .14); break;
      case 'step':
        rush(t, 810, 235, .081, .085);
        tone('sine', t, 122, .067, .045, 76);
        break;
      case 'land':
        rush(t, 1650, 155, .18, .24);
        tone('sine', t, 142, .134, .14, 49);
        break;
      case 'warn':
        tone('triangle', t, 640, .095, .084, 950);
        tone('triangle', t + .09, 920, .125, .07, 1180);
        break;
      case 'fail': tone('triangle', t, 288, .18, .09, 132); break;
      case 'wind': rush(t, 410, 4600, .32, .34, effects, .08); break;
      case 'water':
        rush(t, 190, 1850, .42, .26, effects, .06);
        for (let i=0;i<5;i++) tone('sine', t+i*.052, 340+i*63, .079, .057, 810+i*55);
        break;
      case 'earth':
        for (let i=0;i<3;i++) rush(t+i*.055, 810+i*211, 88, .16, .29);
        tone('triangle', t, 156, .36, .17, 53);
        break;
      case 'guard':
        tone('triangle', t, 840, .108, .123, 460);
        rush(t, 2100, 320, .09, .23);
        break;
      case 'clone':
        rush(t, 260, 1980, .2, .32);
        tone('sine', t, 390, .24, .07, 1150);
        break;
      case 'vanish': rush(t, 2310, 142, .27, .23, effects, .04); break;
      case 'wood':
        tone('triangle', t, 266, .105, .15, 105);
        rush(t+.04, 2850, 340, .21, .27);
        break;
      case 'burst':
        rush(t, 1950, 88, .31, .43);
        tone('sine', t, 161, .32, .19, 38);
        break;
      case 'jump':
        tone('triangle', t, 190, .248, .127, 760);
        rush(t, 500, 2300, .173, .094);
        break;
      case 'slash':
        rush(t, 620, 3850, .17, .37, effects, .044);
        tone('sine', t + .028, 740, .125, .08, 155);
        break;
      case 'hit':
        tone('triangle', t, 184 + Math.random() * 57, .157, .205, 54);
        rush(t, 2550, 170, .166, .42);
        break;
      case 'hurt':
        tone(string, t, 156, .36, .155, 55);
        rush(t, 1300, 145, .27, .34);
        break;
      case 'star':
        for (let i = 0; i < 3; i++) {
          rush(t + i * .066, 2900, 820, .106, .184);
          tone('sine', t + i * .066, 1400 - 110 * i, .092, .045, 650);
        }
        break;
      case 'fire':
        rush(t, 280, 1850, .53, .44, effects, .115);
        rush(t + .12, 740, 110, .58, .47);
        tone('sine', t + .07, 172, .52, .212, 42);
        break;
      case 'dash':
        rush(t, 2800, 160, .305, .38, effects, .028);
        tone('sine', t, 650, .253, .078, 87);
        break;
      case 'bolt':
        for (let i = 0; i < 6; i++) {
          rush(t + i * .041, 3770, 450, .113, .3);
          tone('triangle', t + i * .041, 800 + Math.random() * 290, .077, .075, 80);
        }
        tone('sine', t + .19, 117, .45, .215, 38);
        break;
    }
  }

  function unlock() {
    if (!enabled || document.hidden) return;
    try {
      if (timer && ctx.state === 'running') return;
      clearTimeout(suspendTimer);
      if (!ctx || ctx.state === 'closed') init();
      if (!ctx) return;
      if (ctx.state !== 'running') ctx.resume().then(schedule).catch(() => {});
      master.gain.setTargetAtTime(1, ctx.currentTime, .012);
      schedule();
    } catch {
      // The game remains playable in browsers without Web Audio access.
    }
  }
  function silence() {
    clearTimeout(timer);
    timer = null;
    clearTimeout(suspendTimer);
    if (!ctx || ctx.state === 'closed') return;
    master.gain.setTargetAtTime(0, ctx.currentTime, .009);
    suspendTimer = setTimeout(() => {
      if (!enabled || document.hidden) ctx.suspend().catch(() => {});
    }, 55);
  }
  function setEnabled(on) {
    enabled = !!on;
    if (enabled) unlock();
    else silence();
    return enabled;
  }
  function setBattle(on) {
    if (battle !== !!on) step = 0;
    battle = !!on;
  }
  document.addEventListener('visibilitychange', () => document.hidden ? silence() : unlock());
  window.audioGame = { toggle: () => setEnabled(!enabled), setEnabled, unlock, sfx, setBattle };
})();
