const fs = require('fs');
const path = require('path');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dest, entry);
    const stat = fs.statSync(s);
    if (stat.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

try {
  const coreDist = path.join(__dirname, '..', 'node_modules', '@ffmpeg', 'core', 'dist');
  const outDir = path.join(__dirname, '..', 'public', 'ffmpeg');
  if (fs.existsSync(coreDist)) {
    copyDir(coreDist, outDir);
    console.log('ffmpeg core copied to public/ffmpeg');
  } else {
    console.warn('ffmpeg core not found; ensure @ffmpeg/core is installed via @ffmpeg/ffmpeg');
  }
} catch (e) {
  console.warn('Failed to copy ffmpeg core', e);
}
