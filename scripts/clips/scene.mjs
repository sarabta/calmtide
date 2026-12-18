// Short vertical films (1080x1920) for TikTok, Reels and Shorts: a moonlit sea, with one calming exercise built into it.
// Every frame is drawn for an exact moment and the music is made for the same timeline, so picture and sound stay in step.
//   node scene.mjs <clip> <lang> <out.mp4> [--stills-only]      clip: breath | 478 | moon | hug | ground
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/calmtide/tests/x.mjs')('playwright');
const logo = JSON.parse(readFileSync('/home/user/calmtide/src/lib/logo.json', 'utf8'));

const [clip, lang, outFile] = process.argv.slice(2);
const FPS = 30;
const WORDS = {
  en: {
    dir: 'ltr', foot: 'Free · no sign-up · no ads', tag: 'A calming exercise, not therapy.', type: 'Type it into your browser', more: 'More free calming exercises', closing: 'Notice how you feel.',
    breath: { hook: 'Anxious?\nBreathe with the tide.', sub: 'In for 4 · out for 6', phases: ['Breathe in', 'Breathe out'], end: 'Notice how you feel.' },
    moon: { hook: 'Racing thoughts?\nFollow the moon.', sub: 'Head still. Eyes only.', during: 'Slowly, side to side', note: 'Skip this if moving light bothers you.', end: 'One slow breath out.' },
    hug: { hook: 'The butterfly hug', sub: 'Cross your arms over your chest.', during: 'Tap the side that glows. Slowly.', note: 'Left hand, right hand, like wings.', end: 'Rest your hands.' },
    478: { hook: 'Can\u2019t switch off?\nTry 4-7-8 breathing.', sub: 'In 4 · hold 7 · out 8', phases: ['Breathe in', 'Hold', 'Breathe out'], note: 'If holding feels uncomfortable, skip it.', end: '' },
    ground: { hook: 'Overwhelmed?\nCome back to now.', sub: 'The 5-4-3-2-1 technique', senses: ['things you can see', 'things you can touch', 'things you can hear', 'things you can smell', 'thing you can taste'], note: 'Name them, out loud or in your head.', end: '' },
  },
  ar: {
    dir: 'rtl', foot: 'مجاني · بلا تسجيل · بلا إعلانات', tag: 'تمرين للتهدئة، وليس علاجًا.', type: 'اكتبه في متصفّحك', more: 'تمارين تهدئة مجانية أخرى', closing: 'لاحظ كيف تشعر.',
    breath: { hook: 'قلِق؟\nتنفّس مع المدّ.', sub: 'شهيق 4 · زفير 6', phases: ['شهيق', 'زفير'], end: 'لاحظ كيف تشعر.' },
    moon: { hook: 'أفكار متسارعة؟\nتابع القمر.', sub: 'الرأس ثابت. بالعينين فقط.', during: 'ببطء، من جانب إلى جانب', note: 'تخطَّ هذا إن كان الضوء المتحرك يزعجك.', end: 'زفير واحد بطيء.' },
    hug: { hook: 'عناق الفراشة', sub: 'ضع ذراعيك متقاطعتين على صدرك.', during: 'اربت على الجانب المضيء. ببطء.', note: 'اليد اليسرى ثم اليمنى، كالجناحين.', end: 'أرح يديك.' },
    478: { hook: 'لا تستطيع الاسترخاء؟\nجرّب تنفّس \u20664-7-8\u2069.', sub: 'شهيق 4 · حبس 7 · زفير 8', phases: ['شهيق', 'احبس النفَس', 'زفير'], note: 'إن أزعجك حبس النفَس فتجاوزه.', end: '' },
    ground: { hook: 'تشعر بالضغط؟\nعُد إلى اللحظة.', sub: 'تمرين \u20665-4-3-2-1\u2069', senses: ['أشياء تراها', 'أشياء تلمسها', 'أشياء تسمعها', 'أشياء تشمّها', 'شيء تتذوقه'], note: 'سمِّها، بصوت مسموع أو في سرّك.', end: '' },
  },
}[lang];
const T = { ...WORDS[clip], foot: WORDS.foot, tag: WORDS.tag, type: WORDS.type, more: WORDS.more, closing: WORDS.closing, dir: WORDS.dir };
const PLAN = { 478: { intro: 3.5, active: 38, calm: 0, outro: 6 }, ground: { intro: 3.5, active: 27.5, calm: 0, outro: 6 }, breath: { intro: 3.5, active: 30, calm: 0, outro: 6 }, moon: { intro: 3.5, active: 16, calm: 4, outro: 6 }, hug: { intro: 4, active: 16, calm: 4, outro: 6 } }[clip];
const total = PLAN.intro + PLAN.active + PLAN.calm + PLAN.outro;
const ar = lang === 'ar';

const html = `<!doctype html><html lang="${lang}" dir="${T.dir}"><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
html,body{width:540px;height:960px;overflow:hidden;background:#05080f}
body{color:#f1f6fa;font-family:Inter,'Noto Sans Arabic','DejaVu Sans',sans-serif;position:relative;text-shadow:0 2px 18px rgba(3,8,16,.85)}
canvas{position:absolute;inset:0;width:540px;height:960px}
.brand{position:absolute;top:108px;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:9px;font-weight:700;font-size:22px;direction:ltr}
.brand svg{width:32px;height:32px;filter:drop-shadow(0 2px 10px rgba(3,8,16,.7))}
.addr{position:absolute;top:152px;left:0;right:0;text-align:center;direction:ltr}
.addr span{display:inline-block;padding:8px 22px;border-radius:999px;border:1.5px solid rgba(160,235,222,.8);color:#aef0e4;font-weight:800;font-size:25px;background:rgba(8,20,30,.45);text-shadow:none}
.open{position:absolute;top:598px;left:30px;right:30px;text-align:center}
.hook{font-weight:800;font-size:${ar ? 35 : 37}px;line-height:${ar ? 1.42 : 1.15};letter-spacing:${ar ? 0 : '-0.02em'};white-space:pre-line}
.sub{margin-top:${ar ? 6 : 12}px;font-size:19px;color:#c4d2dd;font-weight:600}
.phase{position:absolute;top:420px;left:0;right:0;text-align:center}
.phase b{display:block;font-size:${ar ? 34 : 33}px;font-weight:700}
.phase.big{top:404px;display:flex;flex-direction:column-reverse}
.phase.big i{font-size:96px;font-weight:200;line-height:1.05}
.phase.big b{font-size:${ar ? 31 : 29}px}
.phase i{display:block;font-style:normal;font-size:46px;font-weight:300;line-height:1.15;font-variant-numeric:tabular-nums;direction:ltr}
.line{position:absolute;top:606px;left:40px;right:40px;text-align:center;font-size:27px;font-weight:700;line-height:1.4;white-space:pre-line}
.note{position:absolute;top:${ar ? 660 : 652}px;left:44px;right:44px;text-align:center;font-size:16px;color:#b3c2ce;font-weight:500}
.end{position:absolute;top:452px;left:30px;right:30px;text-align:center}
.end .big{font-size:${ar ? 31 : 32}px;font-weight:800;line-height:${ar ? 1.5 : 1.22};white-space:pre-line}
.end .more{margin-top:26px;font-size:19px;color:#c4d2dd;font-weight:600}
.end .url{margin-top:12px;display:inline-block;padding:15px 32px;border-radius:18px;background:#8fe0d4;color:#06201c;font-weight:800;font-size:43px;letter-spacing:-.01em;direction:ltr;text-shadow:none;box-shadow:0 12px 44px rgba(4,12,20,.55)}
.end .type{margin-top:16px;font-size:22px;font-weight:700}
.end .foot{margin-top:8px;font-size:17px;color:#c4d2dd;font-weight:600}
.tag{position:absolute;top:734px;left:44px;right:44px;text-align:center;font-size:13.5px;color:#93a3b1;font-weight:500}
</style>
<canvas id="c" width="1080" height="1920"></canvas>
<div class="brand"><svg viewBox="0 0 100 100"><path d="${logo.moon}" fill="#8fe0d4"/><g fill="none" stroke="#f1f6fa" stroke-width="8.5" stroke-linecap="round"><path d="${logo.wave}"/><path d="${logo.wave2}" opacity=".45"/></g></svg>Calmtide</div>
<div class="addr" id="addr"><span>calmtide.org</span></div>
<div class="phase${clip === 'ground' ? ' big' : ''}" id="phase"><b id="pl"></b><i id="pc"></i></div>
<div class="open" id="open"><div class="hook" id="hook"></div><div class="sub" id="sub"></div></div>
<div class="line" id="line"></div><div class="note" id="note"></div>
<div class="end" id="end"><div class="big" id="endbig"></div><div class="more" id="more"></div><div class="url">calmtide.org</div><div class="type" id="type"></div><div class="foot" id="foot"></div></div>
<div class="tag" id="tag"></div>
<script>
const T = ${JSON.stringify(T)}, P = ${JSON.stringify(PLAN)}, CLIP = ${JSON.stringify(clip)};
const W = 540, H = 960, ctx = document.getElementById('c').getContext('2d');
ctx.scale(2, 2);
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const fade = (el, a) => { el.style.opacity = String(clamp(a)); };
let seed = 20261218; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const stars = Array.from({ length: 150 }, () => ({ x: rnd() * W, y: Math.pow(rnd(), 1.3) * 540, s: 0.35 + rnd() * 1.25, p: rnd() * 6.283, f: 0.12 + rnd() * 0.35 }));
const TAU = Math.PI * 2;
$('hook').textContent = T.hook; $('sub').textContent = T.sub; $('foot').textContent = T.foot; $('tag').textContent = T.tag;
$('endbig').textContent = T.closing; $('type').textContent = T.type; $('more').textContent = T.more;

function wing(side, glow, flap) {
  // One side of the butterfly: an upper and a lower wing, mirrored for the left.
  ctx.save();
  ctx.translate(270, 372); ctx.scale(side * (1 - 0.16 * flap), 1);
  const g = ctx.createRadialGradient(40, -20, 4, 60, -10, 150);
  g.addColorStop(0, 'rgba(214,250,243,' + (0.22 + 0.78 * glow) + ')'); g.addColorStop(0.55, 'rgba(127,209,199,' + (0.14 + 0.78 * glow) + ')'); g.addColorStop(1, 'rgba(47,127,119,' + (0.12 + 0.4 * glow) + ')');
  ctx.shadowColor = 'rgba(150,235,220,' + 0.85 * glow + ')'; ctx.shadowBlur = 46 * glow;
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(190,240,232,' + (0.4 + 0.5 * glow) + ')'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(6, -6); ctx.bezierCurveTo(30, -110, 150, -130, 150, -52); ctx.bezierCurveTo(150, -6, 70, 14, 6, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, 12); ctx.bezierCurveTo(70, 18, 122, 40, 104, 92); ctx.bezierCurveTo(88, 132, 26, 110, 6, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function scene(t, s) {
  const horizon = 596 - 50 * s.level;
  // sky
  let g = ctx.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, '#060a17'); g.addColorStop(0.5, '#0d1c33'); g.addColorStop(0.86, '#173a4c'); g.addColorStop(1, '#245662');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, horizon + 2);
  // a faint band of light low in the sky
  g = ctx.createRadialGradient(W / 2, horizon, 10, W / 2, horizon, 420);
  g.addColorStop(0, 'rgba(110,205,195,0.26)'); g.addColorStop(1, 'rgba(110,205,195,0)');
  ctx.fillStyle = g; ctx.fillRect(0, horizon - 420, W, 420);
  // stars
  for (const st of stars) {
    if (st.y > horizon - 8) continue;
    const a = (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * st.f * TAU + st.p))) * (1 - Math.pow(st.y / horizon, 3));
    ctx.fillStyle = 'rgba(226,240,250,' + a.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, TAU); ctx.fill();
  }
  // moon, or the butterfly in its place
  const tidal = CLIP === 'breath' || CLIP === '478';
  const mx = W / 2 + s.moonX * 178, my = tidal ? 300 : CLIP === 'ground' ? 286 : 330, R = (tidal ? 50 : 44) * (1 + 0.07 * s.glow);
  if (CLIP === 'hug') {
    ctx.save(); ctx.globalAlpha = s.figure;
    wing(-1, s.left, s.left); wing(1, s.right, s.right);
    ctx.strokeStyle = 'rgba(226,246,242,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(270, 332); ctx.lineTo(270, 432); ctx.stroke();
    ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(270, 334); ctx.quadraticCurveTo(258, 306, 246, 300); ctx.moveTo(270, 334); ctx.quadraticCurveTo(282, 306, 294, 300); ctx.stroke();
    ctx.restore();
  } else {
    g = ctx.createRadialGradient(mx, my, R * 0.9, mx, my, R * 5.2);
    g.addColorStop(0, 'rgba(170,238,226,' + (0.26 + 0.16 * s.glow) + ')'); g.addColorStop(1, 'rgba(170,238,226,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, R * 5.2, 0, TAU); ctx.fill();
    ctx.save(); ctx.shadowColor = 'rgba(170,240,228,0.9)'; ctx.shadowBlur = 44;
    g = ctx.createRadialGradient(mx - R * 0.3, my - R * 0.3, R * 0.1, mx, my, R);
    g.addColorStop(0, '#fbfffd'); g.addColorStop(0.7, '#d5f6ef'); g.addColorStop(1, '#a9e6db');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.fill(); ctx.restore();
  }
  // sea
  g = ctx.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, '#1b4654'); g.addColorStop(0.25, '#10283a'); g.addColorStop(0.7, '#081320'); g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, horizon, W, H - horizon);
  // the light on the water: a broken column under the moon (or under the butterfly)
  const lx = CLIP === 'hug' ? W / 2 : mx, bright = CLIP === 'hug' ? 0.45 + 0.4 * Math.max(s.left, s.right) : 0.85 + 0.15 * s.glow;
  for (let i = 0; i < 44; i++) {
    const y = horizon + 5 + i * 7.6 * (1 + i * 0.022);
    const w = (9 + i * 4.6) * (0.62 + 0.38 * Math.sin(t * 1.25 + i * 0.83));
    const x = lx + Math.sin(t * 0.75 + i * 0.57) * (2 + i * 0.85);
    ctx.fillStyle = 'rgba(196,244,234,' + (0.6 * bright * Math.exp(-i / 15)).toFixed(3) + ')';
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, w), 1.3 + i * 0.045, 0, 0, TAU); ctx.fill();
  }
  // slow swells, nearer ones larger and darker
  for (let L = 0; L < 6; L++) {
    const base = horizon + 26 + L * 60 + 9 * Math.sin(t * 0.33 + L * 1.3), amp = 4.5 + L * 3.1, wl = 230 + L * 64, sp = (0.045 + L * 0.016) * (L % 2 ? 1 : -1);
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 6) ctx.lineTo(x, base + amp * Math.sin((x / wl + t * sp) * TAU + L) + amp * 0.42 * Math.sin((x / (wl * 0.47) - t * sp * 1.35) * TAU + L * 2.1));
    ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = 'rgba(6,14,24,' + (0.2 + L * 0.055) + ')'; ctx.fill();
    ctx.strokeStyle = 'rgba(150,225,214,' + (0.11 + L * 0.012) + ')'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // mist on the horizon and darker corners
  g = ctx.createLinearGradient(0, horizon - 36, 0, horizon + 40);
  g.addColorStop(0, 'rgba(160,225,215,0)'); g.addColorStop(0.5, 'rgba(160,225,215,0.13)'); g.addColorStop(1, 'rgba(160,225,215,0)');
  ctx.fillStyle = g; ctx.fillRect(0, horizon - 36, W, 76);
  g = ctx.createRadialGradient(W / 2, 440, 240, W / 2, 480, 700);
  g.addColorStop(0, 'rgba(3,6,12,0)'); g.addColorStop(1, 'rgba(3,6,12,0.62)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // darker water behind the lower words, so they always read
  g = ctx.createLinearGradient(0, 560, 0, 800);
  g.addColorStop(0, 'rgba(4,9,16,0)'); g.addColorStop(0.5, 'rgba(4,9,16,' + 0.42 * s.shade + ')'); g.addColorStop(1, 'rgba(4,9,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 560, W, 240);
}

window.render = (t) => {
  const a0 = P.intro, a1 = a0 + P.active, c1 = a1 + P.calm;
  const endIn = ease((t - c1) / 1.4), live = 1 - endIn, u = t - a0, active = u >= 0 && t < a1;
  const s = { level: 0, moonX: 0, glow: 0, left: 0, right: 0, shade: 1, figure: 1 - 0.88 * endIn };
  let line = '', note = '', label = '', count = '';
  // The opening words give way to the exercise's own line once it begins.
  const opening = 1 - ease((t - (a0 - 0.6)) / 1.0);
  if (CLIP === 'breath') {
    if (active) {
      const into = u % 10, inhale = into < 4;
      const fill = inhale ? ease(into / 4) : 1 - ease((into - 4) / 6);
      s.level = fill; s.glow = fill; label = T.phases[inhale ? 0 : 1]; count = String(inhale ? 4 - Math.floor(into) : 6 - Math.floor(into - 4));
    }
  } else if (CLIP === '478') {
    if (active) {
      const into = u % 19;                      // in for four, hold for seven, out for eight
      const phase = into < 4 ? 0 : into < 11 ? 1 : 2;
      const fill = phase === 0 ? ease(into / 4) : phase === 1 ? 1 : 1 - ease((into - 11) / 8);
      s.level = fill; s.glow = fill; label = T.phases[phase];
      count = String(phase === 0 ? 4 - Math.floor(into) : phase === 1 ? 7 - Math.floor(into - 4) : 8 - Math.floor(into - 11));
      note = T.note;
    }
  } else if (CLIP === 'ground') {
    s.glow = 0.45 + 0.25 * Math.sin(t * 0.5);
    if (active) {
      const k = Math.min(4, Math.floor(u / 5.5)), within = u - k * 5.5;
      label = T.senses[k]; count = String(5 - k); note = T.note;
      $('phase').style.transform = 'translateY(' + (10 * (1 - ease(within / 0.7))).toFixed(2) + 'px)';
      s.step = ease(within / 0.7) * (1 - ease((within - 4.9) / 0.6));
    }
  } else if (CLIP === 'moon') {
    s.moonX = active ? Math.sin(TAU * 0.5 * u) : 0; s.glow = 0.4 + 0.3 * Math.sin(t * 0.5);
    line = active ? T.during : t >= a1 ? T.end : ''; note = active ? T.note : '';
  } else {
    if (active) {
      const k = Math.floor(u + 0.5), since = (u + 0.5) % 1;   // a tap every second, right first
      const pulse = k >= 1 ? clamp(since / 0.08) * (since < 0.5 ? 1 : Math.exp(-(since - 0.5) / 0.22)) : 0;
      if (k % 2 === 1) s.right = pulse; else s.left = pulse;
    }
    line = active ? T.during : t >= a1 ? T.end : ''; note = active ? T.note : '';
  }
  scene(t, s);
  fade($('open'), opening * live); fade($('hook'), ease(t / 1.0)); fade($('sub'), ease((t - 0.6) / 1.0));
  fade($('addr'), ease(t / 1.0) * live); fade($('tag'), ease(t / 1.2));
  $('pl').textContent = label; $('pc').textContent = count; fade($('phase'), (1 - opening) * live * (s.step === undefined ? 1 : s.step));
  $('line').textContent = line; fade($('line'), (1 - opening) * live); $('note').textContent = note; fade($('note'), (1 - opening) * live);
  fade($('end'), endIn);
};
</script></html>`;
writeFileSync(`film-${clip}-${lang}.html`, html);
execFileSync('python3', ['music.py', clip, String(PLAN.intro), String(PLAN.active), String(total), `music-${clip}.wav`], { stdio: 'inherit' });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
await page.goto(`file://${process.cwd()}/film-${clip}-${lang}.html`);
await page.evaluate(() => document.fonts.ready);
const stillsOnly = process.argv.includes('--stills-only');
const marks = [1.6, PLAN.intro + 2.2, PLAN.intro + 6.5, total - 2];
if (stillsOnly) {
  for (const m of marks) { await page.evaluate((t) => window.render(t), m); writeFileSync(`still-${clip}-${lang}-${m.toFixed(1)}.jpg`, await page.screenshot({ type: 'jpeg', quality: 90 })); }
} else {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', `music-${clip}.wav`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const frames = Math.round(total * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate((t) => window.render(t), f / FPS);
    const shot = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(shot)) await new Promise((ok) => ff.stdin.once('drain', ok));
  }
  ff.stdin.end();
  await new Promise((ok) => ff.on('close', ok));
  console.log('made', outFile, `${total}s`);
}
await browser.close();
