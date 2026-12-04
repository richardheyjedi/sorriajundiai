'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { clinic, phoneUrl } from '@/lib/config';

const links = [
  ['Início', '#inicio'],
  ['A clínica', '#clinica'],
  ['Tratamentos', '#tratamentos'],
  ['Avaliações', '#avaliacoes'],
  ['Localização', '#localizacao'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateHeader = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setScrolled(window.scrollY > 32);
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="container header-inner">
        <a href="#inicio" className="logo" aria-label={`${clinic.name}, início`} onClick={(event) => goToSection(event, '#inicio')}>
          <strong>CROCO<span>.</span></strong>
          <small>O D O N T O L O G I A</small>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={(event) => goToSection(event, href)}>{label}</a>
          ))}
        </nav>
        <a className="button button-dark header-cta" href={phoneUrl()}>
          Ligar agora <ArrowUpRight size={17} />
        </a>
        <button className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Navegação mobile">
          {links.map(([label, href]) => (
            <a onClick={(event) => goToSection(event, href)} href={href} key={href}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
