import { Link } from 'react-router-dom';
import { useFadeUp } from '../hooks/useFadeUp';
import { courses } from '../data/courses';

export default function Courses() {
  const containerRef = useFadeUp();

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="pt-[140px] pb-16 bg-primary text-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="fade-up inline-flex items-center gap-2 bg-white/10 text-accent px-4 py-2 rounded-full text-xs font-semibold mb-6">🌿 Catalogo Corsi</div>
          <h1 className="fade-up text-[clamp(2rem,4vw,3rem)] font-extrabold text-white leading-tight mb-4 tracking-tight">Tutti i Corsi</h1>
          <p className="fade-up text-lg text-white/75 max-w-[600px] leading-relaxed">Scegli il tuo percorso e inizia a trasformare la conoscenza in risparmio. Ogni corso completato genera un impatto reale.</p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((c) => {
              const totalEpisodes = c.chapters.reduce((acc, ch) => acc + ch.episodes.length, 0);
              return (
                <Link to={`/corsi/${c.slug}`} key={c.slug}
                  className="fade-up bg-card rounded-2xl overflow-hidden border border-border hover:-translate-y-1.5 hover:shadow-lg hover:border-transparent transition-all duration-300 group">
                  <div className="h-[200px] overflow-hidden">
                    <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block bg-green-light text-primary text-[0.7rem] font-bold uppercase tracking-wide px-3 py-1 rounded-full">{c.category}</span>
                      <span className="text-xs text-text-muted font-semibold">{c.level}</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">{c.title}</h3>
                    <p className="text-sm text-text mb-4 line-clamp-2">{c.description}</p>
                    <div className="flex justify-between items-center pt-4 border-t border-border">
                      <div className="flex gap-4">
                        <span className="text-xs text-text-muted font-semibold">📺 {totalEpisodes} lezioni</span>
                        <span className="text-xs text-text-muted font-semibold">⏱ {c.totalDuration}</span>
                      </div>
                      <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">Inizia →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
