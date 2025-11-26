export default function HomePage() {
  return (
    <main className="space-y-8">
      <section className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-semibold">Produ??o Audiovisual de Alto N?vel</h1>
        <p className="mt-2 text-neutral-300 max-w-3xl">
          Converta textos extensos em ?udios premium e componha v?deos com uma interface visual poderosa.
          Ideal para narrativas, comerciais, trailers e conte?dos para redes sociais.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/tts" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium hover:bg-brand-600">Come?ar: Texto ? ?udio</a>
          <a href="/composer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/10">Abrir Video Composer</a>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-medium">M?dulo 1 ? Convers?o Texto-para-?udio</h2>
          <ul className="mt-3 list-disc pl-5 text-neutral-300 space-y-1 text-sm">
            <li>Suporte a at? 100.000 caracteres</li>
            <li>Biblioteca de vozes premium: masculinas e femininas</li>
            <li>Controles de velocidade, tom e emo??o</li>
            <li>Exporta??o MP3 320kbps e processamento ass?ncrono</li>
          </ul>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-medium">M?dulo 2 ? Video Composer (Editor Visual)</h2>
          <ul className="mt-3 list-disc pl-5 text-neutral-300 space-y-1 text-sm">
            <li>Timeline drag-and-drop intuitiva</li>
            <li>Modo simples e avan?ado para m?dia</li>
            <li>Transi??es entre clipes e biblioteca de m?dia</li>
            <li>Exporta??o em MP4 no navegador</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
