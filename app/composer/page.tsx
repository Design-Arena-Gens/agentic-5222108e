"use client";

import { useEffect, useRef, useState } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { ProgressBar } from '@/components/ProgressBar';
import { MediaLibrary } from '@/components/composer/MediaLibrary';
import { Timeline } from '@/components/composer/Timeline';
import { useComposerStore } from '@/lib/composer/store';

export default function ComposerPage() {
  const { mediaItems, timelineItems, mode, setMode, setAudioTrack, audioTrack } = useComposerStore();
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exportUrl, setExportUrl] = useState<string | null>(null);
  const ffmpegRef = useRef<FFmpeg | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (typeof window === 'undefined') return;
      if (!ffmpegRef.current) ffmpegRef.current = new FFmpeg();
      const ffmpeg = ffmpegRef.current;
      if (!ffmpeg!.loaded) {
        ffmpeg!.on('progress', ({ progress }: any) => {
          if (!mounted) return;
          setProgress(Math.floor((progress ?? 0) * 100));
        });
        await ffmpeg!.load({ coreURL: '/ffmpeg/ffmpeg-core.js' });
      }
      if (mounted) setIsReady(true);
    })();
    return () => { mounted = false; };
  }, []);

  async function handleExport() {
    setExportUrl(null);
    if (!audioTrack) {
      alert('Adicione ou gere um ?udio para exportar o v?deo.');
      return;
    }
    const ffmpeg = ffmpegRef.current!;

    const inputs: { name: string; file: File }[] = [];
    let idx = 0;

    for (const item of timelineItems) {
      const file = item.file;
      const name = `in${idx++}.${file.type.startsWith('image/') ? 'png' : 'mp4'}`;
      await ffmpeg.writeFile(name, await fetchFile(file));
      inputs.push({ name, file });
    }

    await ffmpeg.writeFile('audio.mp3', await fetchFile(audioTrack));

    const hasTimeline = timelineItems.length > 0;

    if (!hasTimeline && mode === 'simple' && mediaItems.length === 1) {
      const img = mediaItems[0];
      const imgName = `cover.${img.type.includes('png') ? 'png' : 'jpg'}`;
      await ffmpeg.writeFile(imgName, await fetchFile(img));

      await ffmpeg.exec([
        '-loop','1','-framerate','30','-t','9999','-i', imgName,
        '-i','audio.mp3',
        '-c:v','libx264','-tune','stillimage','-c:a','aac','-b:a','192k',
        '-shortest','out.mp4'
      ]);
    } else if (hasTimeline) {
      if (timelineItems.length === 1) {
        const only = inputs[0];
        await ffmpeg.exec([
          '-i', only.name,
          '-i','audio.mp3',
          '-c:v','libx264','-c:a','aac','-b:a','192k',
          '-shortest','out.mp4'
        ]);
      } else {
        const fadeMs = 500;
        for (let i = 0; i < inputs.length; i++) {
          const input = inputs[i];
          const out = `norm${i}.mp4`;
          if (input.file.type.startsWith('image/')) {
            await ffmpeg.exec([
              '-loop','1','-t','5','-i', input.name,
              '-vf','fps=30,format=yuv420p,scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2',
              '-c:v','libx264', out
            ]);
          } else {
            await ffmpeg.exec([
              '-i', input.name,
              '-vf','fps=30,format=yuv420p,scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2',
              '-c:v','libx264', out
            ]);
          }
          inputs[i].name = out;
        }

        let filter = '';
        for (let i = 1; i < inputs.length; i++) {
          const a = i === 1 ? '[0:v]' : `[v${i-1}]`;
          const b = `[${i}:v]`;
          const out = i === inputs.length - 1 ? '[vout]' : `[v${i}]`;
          filter += `${a}${b}xfade=transition=fade:duration=${(fadeMs/1000).toFixed(2)}:offset=4.5${out};`;
        }
        if (!filter) filter = '[0:v]format=yuv420p[vout]';

        const inputArgs: string[] = [];
        for (let i = 0; i < inputs.length; i++) inputArgs.push('-i', inputs[i].name);

        await ffmpeg.exec([
          ...inputArgs,
          '-i','audio.mp3',
          '-filter_complex', filter,
          '-map','[vout]','-map',`${inputs.length}:a`,
          '-c:v','libx264','-c:a','aac','-b:a','192k',
          '-shortest','out.mp4'
        ]);
      }
    } else {
      alert('Adicione m?dia ? timeline ou use o modo simples com uma imagem.');
      return;
    }

    const data = await ffmpeg.readFile('out.mp4');
    const ab = new ArrayBuffer((data as Uint8Array).length);
    new Uint8Array(ab).set(data as Uint8Array);
    const url = URL.createObjectURL(new Blob([ab], { type: 'video/mp4' }));
    setExportUrl(url);
  }

  function handleAudioUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) setAudioTrack(f);
  }

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Video Composer</h1>

      {!isReady && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="mb-2 text-sm">Carregando engine de v?deo...</div>
          <ProgressBar value={progress} />
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <span className="text-neutral-300">Modo:</span>
          <button onClick={()=>setMode('simple')} className={`px-3 py-1 rounded ${mode==='simple'?'bg-brand-500':'bg-white/10'}`}>Simples</button>
          <button onClick={()=>setMode('advanced')} className={`px-3 py-1 rounded ${mode==='advanced'?'bg-brand-500':'bg-white/10'}`}>Avan?ado</button>
          <div className="ml-auto">
            <input type="file" accept="audio/*" onChange={handleAudioUpload} />
          </div>
        </div>

        <MediaLibrary />
        <Timeline />

        <button onClick={handleExport} disabled={!isReady} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium hover:bg-brand-600 disabled:opacity-50">Exportar MP4</button>
        {exportUrl && (
          <div className="space-y-2">
            <video className="w-full rounded-lg" controls src={exportUrl} />
            <a download="video.mp4" href={exportUrl} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/10">Baixar V?deo</a>
          </div>
        )}
      </div>
    </main>
  );
}
