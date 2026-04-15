import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFadeUp } from '../hooks/useFadeUp';
import { courses, professionals, partners } from '../data/courses';

/* ===== HERO ===== */
function Hero() {
  return (
    <section className="pt-[140px] pb-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-15 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 bg-green-light text-primary px-4 py-2 rounded-full text-xs font-semibold mb-6">🌿 Eco-Hackathon Legambiente 2026</div>
          <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold text-primary leading-[1.15] mb-5 tracking-tight">
            EcoLogica: <em className="not-italic text-accent">Più sai, più risparmi.</em>
          </h1>
          <p className="text-lg text-text leading-relaxed mb-9 max-w-[520px]">
            Invece che pagare per imparare, impara per risparmiare. Corsi brevi, gratuiti e certificati da esperti per abbattere le bollette e aiutare l'ambiente.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/corsi" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-white! font-bold text-sm uppercase tracking-wide hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">Scopri i Corsi</Link>
            <a href="#come-funziona" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-transparent text-primary font-bold text-sm uppercase tracking-wide border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300">Come Funziona</a>
          </div>
          <div className="flex gap-10 mt-12 pt-8 border-t border-border flex-wrap">
            <div><strong className="block text-2xl text-primary font-extrabold">100%</strong><span className="text-xs text-text-muted uppercase tracking-widest font-semibold">Gratuito</span></div>
            <div><strong className="block text-2xl text-primary font-extrabold">2 min</strong><span className="text-xs text-text-muted uppercase tracking-widest font-semibold">Per lezione</span></div>
            <div><strong className="block text-2xl text-primary font-extrabold">1€</strong><span className="text-xs text-text-muted uppercase tracking-widest font-semibold">Donato per corso</span></div>
          </div>
        </div>
        <div className="fade-up relative lg:order-none order-first max-w-[500px] mx-auto lg:max-w-none">
          <img src="/hero.png" alt="Persona sorridente davanti a un tablet in un ambiente green" className="rounded-3xl shadow-lg aspect-[4/3] object-cover w-full" />
          <div className="absolute -top-5 -right-5 w-30 h-30 rounded-full bg-accent-light -z-1" />
          <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-xl bg-green-light -z-1" />
        </div>
      </div>
    </section>
  );
}

/* ===== COME FUNZIONA ===== */
function HowItWorks() {
  const cards = [
    { step: '01', icon: '📚', title: 'IMPARA', desc: 'Segui mini-video corsi da 2 minuti su bollette, bonus statali, orti urbani e mobilità sostenibile. Contenuti validati da esperti.', bg: 'bg-green-light' },
    { step: '02', icon: '💰', title: 'RISPARMIA', desc: 'Supera i quiz e ottieni subito "Eco-Coupon": sconti su prodotti green, servizi di sharing e utenze domestiche.', bg: 'bg-accent-light' },
    { step: '03', icon: '❤️', title: 'DONA', desc: 'Per ogni corso completato, i nostri partner donano 1€ al Fondo Welfare Energetico per le famiglie in difficoltà.', bg: 'bg-red-50' },
  ];
  return (
    <section className="py-24" id="come-funziona">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="section-label fade-up text-xs font-bold uppercase tracking-widest text-accent mb-3">● Learn-to-Earn</div>
        <h2 className="fade-up text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-primary mb-4 tracking-tight">COME FUNZIONA</h2>
        <p className="fade-up text-base text-text max-w-[600px] mb-14">Tre passi per trasformare la tua conoscenza in risparmio reale e in impatto sociale.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cards.map((c) => (
            <div key={c.step} className="fade-up bg-card rounded-2xl p-10 border border-border hover:-translate-y-1.5 hover:shadow-lg hover:border-transparent transition-all duration-300 relative overflow-hidden">
              <span className="absolute top-4 right-5 text-6xl font-extrabold text-green-light leading-none">{c.step}</span>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 ${c.bg}`}>{c.icon}</div>
              <h3 className="text-lg font-bold text-primary mb-3">{c.title}</h3>
              <p className="text-sm text-text leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== PROFESSIONALS CAROUSEL ===== */
function Professionals() {
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);
  const intervalRef = useRef(null);
  const cardW = 304;

  const getMax = () => {
    if (!trackRef.current) return 0;
    const vis = trackRef.current.parentElement.offsetWidth;
    const total = professionals.length * cardW;
    return Math.max(0, Math.ceil((total - vis) / cardW));
  };

  const slideTo = (i) => {
    const max = getMax();
    setIdx(i < 0 ? max : i > max ? 0 : i);
  };

  const startAuto = () => { intervalRef.current = setInterval(() => slideTo(idx + 1), 3500); };
  const stopAuto = () => clearInterval(intervalRef.current);

  useEffect(() => {
    stopAuto();
    intervalRef.current = setInterval(() => {
      setIdx(prev => {
        if (!trackRef.current) return prev;
        const vis = trackRef.current.parentElement.offsetWidth;
        const total = professionals.length * cardW;
        const max = Math.max(0, Math.ceil((total - vis) / cardW));
        return prev >= max ? 0 : prev + 1;
      });
    }, 3500);
    return stopAuto;
  }, []);

  return (
    <section className="py-24 bg-primary text-white" id="professionisti">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="fade-up text-xs font-bold uppercase tracking-widest text-accent mb-3">● I Nostri Esperti</div>
        <h2 className="fade-up text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-white mb-4 tracking-tight">IMPARA DIRETTAMENTE DAI LEADER DELLA TRANSIZIONE</h2>
        <p className="fade-up text-base text-white/75 max-w-[600px] mb-14">Contenuti creati e validati scientificamente da esperti e tecnici delle migliori aziende del settore.</p>
        <div className="fade-up overflow-hidden mx-[-24px] px-6">
          <div ref={trackRef} className="carousel-track flex gap-6" style={{ transform: `translateX(-${idx * cardW}px)` }}
            onMouseEnter={stopAuto} onMouseLeave={() => { stopAuto(); startAuto(); }}>
            {professionals.map((p) => (
              <div key={p.initials} className="shrink-0 w-[280px] bg-white/8 border border-white/12 rounded-2xl p-8 text-center backdrop-blur-lg hover:bg-white/14 hover:scale-[1.03] transition-all duration-300">
                <div className="w-22 h-22 rounded-full mx-auto mb-5 bg-gradient-to-br from-accent to-primary-light flex items-center justify-center text-3xl font-bold text-white border-3 border-white/20">{p.initials}</div>
                <div className="text-base font-bold text-white mb-1">{p.name}</div>
                <div className="text-xs text-accent font-semibold uppercase tracking-wide mb-2">{p.role}</div>
                <div className="text-sm text-white/60">{p.company}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="fade-up flex gap-3 mt-8">
          <button onClick={() => { stopAuto(); slideTo(idx - 1); startAuto(); }} className="w-12 h-12 rounded-full border-2 border-white/25 bg-transparent text-white text-lg cursor-pointer hover:bg-white/15 hover:border-white/50 transition-all flex items-center justify-center" aria-label="Precedente">←</button>
          <button onClick={() => { stopAuto(); slideTo(idx + 1); startAuto(); }} className="w-12 h-12 rounded-full border-2 border-white/25 bg-transparent text-white text-lg cursor-pointer hover:bg-white/15 hover:border-white/50 transition-all flex items-center justify-center" aria-label="Successivo">→</button>
        </div>
      </div>
    </section>
  );
}

/* ===== COURSES PREVIEW ===== */
function CoursesPreview() {
  const preview = courses.slice(0, 3);
  return (
    <section className="py-24" id="corsi">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="fade-up text-xs font-bold uppercase tracking-widest text-accent mb-3">● Inizia Subito</div>
        <h2 className="fade-up text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-primary mb-4 tracking-tight">MINI-CORSI</h2>
        <p className="fade-up text-base text-text max-w-[600px] mb-14">Lezioni brevi, pratiche e certificate. Inizia a risparmiare oggi.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {preview.map((c) => {
            const totalEpisodes = c.chapters.reduce((acc, ch) => acc + ch.episodes.length, 0);
            return (
              <Link to={`/corsi/${c.slug}`} key={c.slug} className="fade-up bg-card rounded-2xl overflow-hidden border border-border hover:-translate-y-1.5 hover:shadow-lg hover:border-transparent transition-all duration-300 group">
                <div className="h-[200px] overflow-hidden">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <div className="p-7">
                  <span className="inline-block bg-green-light text-primary text-[0.7rem] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-3">{c.category}</span>
                  <h3 className="text-lg font-bold text-primary mb-2 line-clamp-1">{c.title}</h3>
                  <p className="text-sm text-text mb-4 line-clamp-2">{c.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-text-muted font-semibold">{totalEpisodes} lezioni totali</span>
                    <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors">Inizia →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="fade-up text-center mt-14">
          <Link to="/corsi" className="inline-flex items-center gap-2 px-10 py-4 rounded-lg bg-primary text-white! font-bold text-sm uppercase tracking-wide hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">Vedi Tutti i Corsi →</Link>
        </div>
      </div>
    </section>
  );
}

/* ===== PARTNERS ===== */
function Partners() {
  const logos = ['Legambiente Lombardia', 'Acinque', 'Aquaponic Design', 'CAP Evolution', 'Regione Lombardia'];
  return (
    <section className="py-24 bg-green-light" id="partner">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <div className="fade-up text-xs font-bold uppercase tracking-widest text-accent mb-3">● Ecosistema</div>
        <h2 className="fade-up text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold text-primary mb-4 tracking-tight">I NOSTRI PARTNER SCIENTIFICI E SOSTENITORI</h2>
        <p className="fade-up text-base text-text max-w-[600px] mx-auto mb-14">La qualità dei contenuti è garantita da un network di eccellenza.</p>
        <div className="fade-up flex justify-center items-center gap-12 flex-wrap">
          {partners.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-text-muted grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:text-primary transition-all duration-300 px-6 py-4 cursor-pointer uppercase tracking-wide decoration-none">{p.name}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== HOME PAGE ===== */
export default function Home() {
  const containerRef = useFadeUp();

  return (
    <div ref={containerRef}>
      <Hero />
      <HowItWorks />
      <Professionals />
      <CoursesPreview />
      <Partners />
    </div>
  );
}
