const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const frames = path.join(root, 'marketing', 'minecraft-hanukkah-card-frames');
const output = path.join(root, 'marketing', 'minecraft-hanukkah-gameplay.gif');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3137';

fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: '/snap/bin/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
  await page.goto(`${base}/minecraft-hanukkah-play.html?lesson=1&mission=1`, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: `
    body.play{height:540px!important;min-height:540px!important;overflow:hidden!important;background:#07130a!important}
    .play main{width:960px!important;max-width:none!important;height:540px!important;padding:10px!important;transform:none!important}
    .play header{display:none!important}.game{height:520px!important;grid-template-columns:1.35fr .65fr!important;gap:10px!important}
    .game article,.game aside{padding:10px!important;border-color:#6b8e23!important;box-shadow:5px 5px #020617!important}
    .mission{display:none!important}.funny{margin:0 0 6px!important;padding:5px 9px!important}.funny p{font-size:13px!important}
    .visual-guide{margin:5px 0!important;padding:4px!important;font-size:24px!important}.grid{height:417px!important;width:500px!important;margin:auto!important}
    .controls button,.actions button{min-width:58px!important;min-height:52px!important;font-size:25px!important;margin:3px!important}
    .program{min-height:68px!important;margin:8px 0!important;padding:7px!important}.program span{font-size:21px!important;padding:3px!important}
    .result{min-height:52px!important;margin:8px 0!important;padding:9px!important;font-size:17px!important}nav{display:none!important}
    .platform-home-link{display:none!important}
    .game:before{content:'מיינקראפט חנוכה';position:fixed;z-index:20;top:14px;left:18px;padding:7px 12px;background:#111827dd;color:#fde047;border:3px solid #facc15;font-weight:900;font-size:19px;box-shadow:4px 4px #000}
  ` });
  await page.evaluate(() => document.querySelector('#hint').click());
  let frame = 0;
  const snap = async count => {
    for (let i = 0; i < count; i++) {
      await page.screenshot({ path: path.join(frames, `frame-${String(frame++).padStart(3, '0')}.png`) });
      await page.waitForTimeout(100);
    }
  };
  await snap(18);
  await page.click('#run');
  await snap(42);
  await snap(12);
  await browser.close();

  const palette = path.join(frames, 'palette.png');
  let result = spawnSync(ffmpeg, ['-y', '-framerate', '10', '-i', path.join(frames, 'frame-%03d.png'), '-vf', 'fps=10,scale=720:-1:flags=lanczos,palettegen=max_colors=128:stats_mode=diff', palette], { stdio: 'inherit' });
  if (result.status) process.exit(result.status);
  result = spawnSync(ffmpeg, ['-y', '-framerate', '10', '-i', path.join(frames, 'frame-%03d.png'), '-i', palette, '-lavfi', 'fps=10,scale=720:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', output], { stdio: 'inherit' });
  if (result.status) process.exit(result.status);
  console.log(output);
})().catch(error => { console.error(error); process.exit(1); });
