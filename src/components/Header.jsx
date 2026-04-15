import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-bg/92 backdrop-blur-xl border-b border-border transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        <Link to="/" className="text-2xl font-extrabold text-primary tracking-tight">
          Eco<span className="text-accent">Logica</span>
        </Link>

        <nav className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-[72px] left-0 right-0 bg-bg md:bg-transparent p-6 md:p-0 gap-4 md:gap-8 items-start md:items-center border-b md:border-0 border-border shadow-md md:shadow-none z-50`}>
          <Link to="/#come-funziona" className="text-sm font-semibold text-text hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full">Come Funziona</Link>
          <Link to="/#professionisti" className="text-sm font-semibold text-text hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full">Chi Siamo</Link>
          <Link to="/corsi" className="text-sm font-semibold text-text hover:text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full">Corsi</Link>
          <Link to="/corsi" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-bold text-xs uppercase tracking-wide hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">Inizia a Risparmiare</Link>
        </nav>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer" aria-label="Menu" aria-expanded={menuOpen}>
          <span className={`block w-6 h-0.5 bg-primary transition-all ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-primary transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-primary transition-all ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>
    </header>
  );
}
