"use client";

import { useMemo, useRef, useState } from 'react';
import { useTts } from '@/lib/tts/useTts';
import { ProgressBar } from '@/components/ProgressBar';

const MAX_CHARS = 100_000;

export default function TtsPage() {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [text, setText] = useState("");
  const [voiceId, setVoiceId] = useState("feminina-suave");
  const [speed, setSpeed] = useState(1);
  const [pitch, setPitch] = useState(0);
  const [emotion, setEmotion] = useState<'neutro'|'feliz'|'triste'|'intenso'|'misterioso'|'?pico'>("neutro");
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const charsLeft = useMemo(() => MAX_CHARS - text.length, [text]);

  const { generate, progress, isGenerating, error } = useTts();

  async function handleGenerate() {
    setFileUrl(null);
    const result = await generate({ text, voiceId, speed, pitch, emotion });
    if (result?.blobUrl) {
      setFileUrl(result.blobUrl);
    }
  }

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Texto ? ?udio (MP3 320kbps)</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <label className="text-sm text-neutral-300">Texto (at? 100.000 caracteres)</label>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
            className="mt-2 h-72 w-full resize-none rounded-lg bg-black/30 p-3 outline-none focus:ring-2 ring-brand-500"
            placeholder="Cole seu roteiro aqui..."
          />
          <div className="mt-2 text-xs text-neutral-400">Restantes: {charsLeft.toLocaleString()}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-neutral-300">Voz</label>
              <select value={voiceId} onChange={(e)=>setVoiceId(e.target.value)} className="mt-2 w-full rounded-lg bg-black/30 p-2">
                <optgroup label="Masculinas">
                  <option value="masc-deep">Deep / Grave</option>
                  <option value="masc-neutral">Neutro</option>
                  <option value="masc-energetica">Energ?tica</option>
                  <option value="masc-narrativa">Narrativa</option>
                </optgroup>
                <optgroup label="Femininas">
                  <option value="feminina-suave">Suave</option>
                  <option value="feminina-potente">Potente</option>
                  <option value="feminina-dramatica">Dram?tica</option>
                  <option value="feminina-narrativa">Narrativa</option>
                </optgroup>
              </select>
            </div>
            <div>
              <label className="text-sm text-neutral-300">Emo??o</label>
              <select value={emotion} onChange={(e)=>setEmotion(e.target.value as any)} className="mt-2 w-full rounded-lg bg-black/30 p-2">
                <option value="neutro">Neutro</option>
                <option value="feliz">Feliz</option>
                <option value="triste">Triste</option>
                <option value="intenso">Intenso</option>
                <option value="misterioso">Misterioso</option>
                <option value="?pico">?pico</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-neutral-300">Velocidade: {speed.toFixed(2)}x</label>
              <input type="range" min={0.5} max={2} step={0.01} value={speed} onChange={(e)=>setSpeed(parseFloat(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-sm text-neutral-300">Pitch/Tom: {pitch > 0 ? "+" : ""}{pitch}</label>
              <input type="range" min={-10} max={10} step={1} value={pitch} onChange={(e)=>setPitch(parseInt(e.target.value))} className="w-full" />
            </div>
          </div>

          <button onClick={handleGenerate} disabled={isGenerating || text.trim().length === 0} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium hover:bg-brand-600 disabled:opacity-50">
            {isGenerating ? 'Gerando...' : 'Gerar ?udio'}
          </button>

          {isGenerating && (
            <div className="mt-4">
              <ProgressBar value={progress} />
              <div className="mt-2 text-xs text-neutral-400">Processando... {progress}%</div>
            </div>
          )}

          {error && <div className="text-sm text-red-400">{error}</div>}

          {fileUrl && (
            <div className="mt-6 space-y-3">
              <audio controls className="w-full" src={fileUrl} />
              <a download="narra??o-320kbps.mp3" href={fileUrl} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/10">Baixar MP3</a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
