import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white/70 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 mb-10">
          <div>
            <Link to="/" className="text-2xl font-extrabold text-white tracking-tight inline-block mb-3">
              Eco<span className="text-accent">Logica</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">La piattaforma di micro-learning gratuita che trasforma la conoscenza sulla transizione ecologica in risparmio reale per i cittadini.</p>
          </div>
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Navigazione</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-sm hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/#come-funziona" className="text-sm hover:text-accent transition-colors">Come Funziona</Link></li>
              <li><Link to="/corsi" className="text-sm hover:text-accent transition-colors">Corsi</Link></li>
              <li><Link to="/#partner" className="text-sm hover:text-accent transition-colors">Partner</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">Legale</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm hover:text-accent transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-sm hover:text-accent transition-colors">Termini di Servizio</a></li>
              <li><a href="#" className="text-sm hover:text-accent transition-colors">Contatti</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs">
          <span>© 2026 EcoLogica. Tutti i diritti riservati.</span>
          <span className="bg-white/8 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent">🌱 Un progetto per l'Eco-Hackathon Legambiente</span>
        </div>
      </div>
    </footer>
  );
}
