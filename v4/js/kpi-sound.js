/* Sound effects for the Power Core loading screen (kpi-overview.html).
   Everything is synthesised with Web Audio, so there are no sound files to load.
   Times match the animation delays in css/kpi-overview.css and reactorHtml(). */

const INTRO_SPEED = 1.6;   // how much faster than the timings below the loading screen plays

const CoreSound = (() => {
    let ctx, out, noise, hum;

    function setup(context) {
        ctx = context || new (window.AudioContext || window.webkitAudioContext)();
        out = ctx.createDynamicsCompressor();
        const master = ctx.createGain();
        master.gain.value = 0.6;
        out.connect(master).connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        noise.getChannelData(0).forEach((_, i, data) => { data[i] = Math.random() * 2 - 1; });
    }

    // gain that rises quickly and dies away
    function envelope(at, peak, length, attack = 0.005) {
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(peak, at + attack);
        g.gain.exponentialRampToValueAtTime(0.0001, at + length);
        g.connect(out);
        return g;
    }

    function tone(at, type, from, to, peak, length, attack) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.setValueAtTime(from, at);
        o.frequency.exponentialRampToValueAtTime(to, at + length);
        o.connect(envelope(at, peak, length, attack));
        o.start(at);
        o.stop(at + length + 0.05);
    }

    function hiss(at, from, to, peak, length, attack, q = 1) {
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
        s.buffer = noise;
        s.loop = true;
        f.type = "bandpass";
        f.Q.value = q;
        f.frequency.setValueAtTime(from, at);
        f.frequency.exponentialRampToValueAtTime(to, at + length);
        s.connect(f).connect(envelope(at, peak, length, attack));
        s.start(at);
        s.stop(at + length + 0.05);
    }

    // metal hitting metal: low thud, a short crack and a ringing edge
    function clank(at, size) {
        tone(at, "sine", 150, 45, 0.5 * size, 0.18);
        hiss(at, 2600, 1800, 0.35 * size, 0.06, 0.002, 2);
        [523, 1187, 1970].forEach(f => tone(at, "triangle", f, f * 0.98, 0.07 * size, 0.22));
    }

    // schedules the whole build; "elapsed" skips what has already been seen
    function build(elapsed = 0) {
        const start = ctx.currentTime - elapsed;
        const at = (time, play) => { const t = time / INTRO_SPEED; if (t >= elapsed - 0.05) play(Math.max(ctx.currentTime, start + t)); };

        // 1. assemble: casing, coils, hub and core lock in
        at(0.02, t => hiss(t, 300, 2200, 0.2, 0.4, 0.3));
        at(0.41, t => clank(t, 1.2));
        for (let i = 0; i < 10; i++) at(1.21 + i * 0.12, t => clank(t, 0.55));
        at(2.46, t => clank(t, 1));
        at(2.81, t => clank(t, 1.3));
        // 2. gear ratchets round, pistons push in
        for (let i = 0; i < 9; i++) at(2.47 + i * 0.075, t => hiss(t, 3500, 3000, 0.22, 0.03, 0.002, 6));
        at(3.15, t => { clank(t, 0.9); hiss(t, 5000, 800, 0.18, 0.3); });
        // 3. charge: rising whine with a blip for every light
        at(3.0, t => {
            tone(t, "sawtooth", 80, 640, 0.09, 1.4 / INTRO_SPEED, 1.2 / INTRO_SPEED);
            tone(t, "sine", 240, 1920, 0.12, 1.4 / INTRO_SPEED, 1.2 / INTRO_SPEED);
        });
        for (let i = 0; i < 30; i++) at(3 + i * 1.3 / 30, t => tone(t, "square", 900 + i * 45, 900 + i * 45, 0.035, 0.035));
        // 4. ignite: deep boom, electric burst and a bright chord
        at(4.35, t => {
            tone(t, "sine", 120, 32, 0.9, 1.1);
            hiss(t, 6000, 300, 0.4, 0.7, 0.005);
            [392, 587, 784, 1175].forEach(f => tone(t, "triangle", f, f, 0.1, 1.2, 0.06));
        });
        // the core keeps humming until it opens (also while the sheet is still loading)
        const g = ctx.createGain();
        const from = Math.max(ctx.currentTime, start + 4.4 / INTRO_SPEED);
        g.gain.setValueAtTime(0.0001, from);
        g.gain.exponentialRampToValueAtTime(0.12, from + 0.3);
        g.connect(out);
        const voices = [55, 110.5, 166].map(f => {
            const o = ctx.createOscillator();
            o.type = "triangle";
            o.frequency.value = f;
            o.connect(g);
            o.start(from);
            return o;
        });
        hum = { g, voices };
    }

    // 5. the shutter opens
    function open() {
        if (!ctx || ctx.state !== "running") return;
        const t = ctx.currentTime;
        if (hum) {
            hum.g.gain.cancelScheduledValues(t);
            hum.g.gain.setTargetAtTime(0.0001, t, 0.15);
            hum.voices.forEach(o => o.stop(t + 1));
            hum = null;
        }
        clank(t, 1);
        hiss(t + 0.05, 250, 5000, 0.45, 0.8, 0.35);
        [1568, 2093, 2637].forEach((f, i) => tone(t + 0.35 + i * 0.09, "sine", f, f, 0.09, 0.7));
    }

    // plays with the animation; if the browser blocks sound, a button turns it on
    function start(holder) {
        const began = performance.now();
        setup();
        const go = () => build((performance.now() - began) / 1000);
        if (ctx.state === "running") return go();
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sound-on";
        button.textContent = "🔊 Sound on";
        button.onclick = () => ctx.resume().then(() => { button.remove(); go(); });
        holder.appendChild(button);
    }

    // animation skipped: silence everything that is scheduled
    function stop() {
        if (ctx && ctx.state !== "closed") ctx.close();
        hum = null;
    }

    return { start, open, stop };
})();
