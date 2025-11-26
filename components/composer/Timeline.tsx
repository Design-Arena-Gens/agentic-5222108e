"use client";

import { useComposerStore } from '@/lib/composer/store';

export function Timeline() {
  const { timelineItems, removeFromTimeline, mode } = useComposerStore();

  return (
    <div>
      <div className="text-sm text-neutral-300 mb-2">Timeline ({mode === 'simple' ? 'Simples' : 'Avan?ado'})</div>
      <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/20 p-3">
        <div className="flex items-center gap-3 min-w-[600px]">
          {timelineItems.length === 0 && (
            <div className="text-neutral-400 text-sm">Arraste da biblioteca para c? ou clique nos itens para adicionar.</div>
          )}
          {timelineItems.map((item, i) => (
            <div key={i} className="relative w-48 shrink-0">
              <div className="aspect-video overflow-hidden rounded border border-white/10">
                {item.file.type.startsWith('image/') ? (
                  <img className="w-full h-full object-cover" src={URL.createObjectURL(item.file)} alt={item.file.name} />
                ) : (
                  <video className="w-full h-full object-cover" src={URL.createObjectURL(item.file)} />
                )}
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-neutral-300">
                <span className="truncate" title={item.file.name}>{item.file.name}</span>
                <button onClick={()=>removeFromTimeline(i)} className="text-red-400 hover:underline">Remover</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
