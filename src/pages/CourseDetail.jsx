import { useParams, Link, Navigate } from 'react-router-dom';
import { useFadeUp } from '../hooks/useFadeUp';
import { courses } from '../data/courses';

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find(c => c.slug === slug);
  const containerRef = useFadeUp();

  if (!course) return <Navigate to="/corsi" replace />;

  const related = courses.filter(c => c.slug !== slug && c.category === course.category).slice(0, 2);
  if (related.length < 2) {
    const extra = courses.filter(c => c.slug !== slug && c.category !== course.category).slice(0, 2 - related.length);
    related.push(...extra);
  }

  const totalEpisodes = course.chapters.reduce((acc, ch) => acc + ch.episodes.length, 0);
  let episodeCounter = 0;

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section className="pt-[140px] pb-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={course.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <Link to="/corsi" className="fade-up inline-flex items-center gap-2 text-accent text-sm font-semibold mb-6 hover:text-white transition-colors">← Torna ai Corsi</Link>
          <div className="fade-up inline-flex items-center gap-2 bg-white/10 text-accent px-4 py-2 rounded-full text-xs font-semibold mb-4 ml-4">{course.category}</div>
          <h1 className="fade-up text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-white leading-tight mb-4 tracking-tight">{course.title}</h1>
          <p className="fade-up text-lg text-white/75 max-w-[700px] leading-relaxed mb-8">{course.longDescription}</p>
          <div className="fade-up flex gap-6 flex-wrap">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <div className="text-xl font-extrabold text-white">{totalEpisodes}</div>
              <div className="text-xs text-white/60 font-semibold uppercase">Episodi</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <div className="text-xl font-extrabold text-white">{course.totalDuration}</div>
              <div className="text-xs text-white/60 font-semibold uppercase">Durata</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <div className="text-xl font-extrabold text-white">{course.level}</div>
              <div className="text-xs text-white/60 font-semibold uppercase">Livello</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <div className="text-xl font-extrabold text-accent">{course.couponValue}</div>
              <div className="text-xs text-white/60 font-semibold uppercase">Premio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          {/* Chapters & Episodes */}
          <div>
            <h2 className="fade-up text-2xl font-extrabold text-primary mb-8">Programma del Corso</h2>
            <div className="space-y-10">
              {course.chapters.map((chapter, idx) => (
                <div key={idx} className="fade-up">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light px-3 py-1 rounded">Capitolo {idx + 1}</span>
                    <h3 className="text-xl font-extrabold text-primary">{chapter.title}</h3>
                  </div>
                  <div className="space-y-4 ml-4 border-l-2 border-border pl-6">
                    {chapter.episodes.map((ep, i) => {
                      episodeCounter++;
                      return (
                        <div key={i} className="bg-card rounded-xl p-5 border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-300 flex items-center gap-5 group cursor-pointer">
                          <div className="w-10 h-10 rounded-lg bg-green-light text-primary flex items-center justify-center font-bold text-sm shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">{episodeCounter}</div>
                          <div className="flex-1">
                            <h4 className="font-bold text-primary text-sm leading-tight">{ep.title}</h4>
                            <span className="text-[10px] text-text-muted font-bold uppercase">⏱ {ep.duration}</span>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-green-light text-primary flex items-center justify-center text-xs group-hover:bg-primary group-hover:text-white transition-colors duration-300">▶</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="fade-up">
            <div className="bg-card rounded-2xl p-8 border border-border sticky top-24">
              <img src={course.image} alt={course.title} className="w-full h-40 object-cover rounded-xl mb-6 shadow-sm" />
              <button className="w-full py-4 rounded-lg bg-primary text-white! font-bold text-sm uppercase tracking-wide hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 cursor-pointer border-none mb-4">Inizia il Corso Gratuito</button>
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex justify-between text-sm"><span className="text-text-muted">Categoria</span><span className="font-semibold text-primary">{course.category}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Capitoli</span><span className="font-semibold text-primary">{course.chapters.length}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Lezioni totali</span><span className="font-semibold text-primary">{totalEpisodes}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Durata totale</span><span className="font-semibold text-primary">{course.totalDuration}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Livello</span><span className="font-semibold text-primary">{course.level}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-muted">Premio</span><span className="font-semibold text-accent">{course.couponValue}</span></div>
              </div>
              <div className="mt-6 p-4 bg-accent-light rounded-xl text-center">
                <p className="text-[11px] font-semibold text-primary leading-tight">🌱 Completando questo corso, i nostri partner donano <strong>1€</strong> al Fondo Welfare Energetico</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      {related.length > 0 && (
        <section className="py-16 bg-green-light">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="fade-up text-2xl font-extrabold text-primary mb-8">Corsi Correlati</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {related.map((c) => {
                const cEpisodes = c.chapters.reduce((acc, ch) => acc + ch.episodes.length, 0);
                return (
                  <Link to={`/corsi/${c.slug}`} key={c.slug} className="fade-up bg-card rounded-2xl overflow-hidden border border-border hover:-translate-y-1.5 hover:shadow-lg hover:border-transparent transition-all duration-300 group flex flex-col sm:flex-row">
                    <div className="sm:w-48 h-48 sm:h-auto overflow-hidden shrink-0">
                      <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <span className="inline-block bg-green-light text-primary text-[0.7rem] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3 self-start">{c.category}</span>
                      <h3 className="text-base font-bold text-primary mb-2 line-clamp-1">{c.title}</h3>
                      <p className="text-sm text-text mb-3 line-clamp-2">{c.description}</p>
                      <div className="flex justify-between items-center mt-auto pt-3 border-t border-border/50">
                        <span className="text-[10px] text-text-muted font-bold uppercase">{cEpisodes} lezioni</span>
                        <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">Scopri →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
