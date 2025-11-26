"use client";

import { useRef } from 'react';
import { useComposerStore } from '@/lib/composer/store';

export function MediaLibrary() {
  const { mediaItems, addMedia } = useComposerStore();
  const inputRef = useRef<HTMLInputElement | null>(null);

  function onFiles(files?: FileList | null) {
    if (!files) return;
    const accepted = Array.from(files).filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'));
    accepted.forEach(addMedia);
  }

  return (
    <div className="rounded-lg border border-white/10 p-3">
      <div className="flex items-center justify-between">
        <div className="text-sm text-neutral-300">Biblioteca de m?dia</div>
        <div>
          <input ref={inputRef} type="file" multiple accept="image/png,image/jpeg,image/webp,video/mp4,video/webm" onChange={e=>onFiles(e.target.files)} />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {mediaItems.map((file, idx) => (
          <button key={idx} onClick={()=>useComposerStore.getState().addToTimeline(file)} className="group relative aspect-video overflow-hidden rounded bg-black/30 border border-white/10">
            {file.type.startsWith('image/') ? (
              <img className="w-full h-full object-cover" src={URL.createObjectURL(file)} alt={file.name} />
            ) : (
              <video className="w-full h-full object-cover" src={URL.createObjectURL(file)} />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs">Adicionar ? timeline</div>
          </button>
        ))}
      </div>
    </div>
  );
}
