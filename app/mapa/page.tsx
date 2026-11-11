import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react';

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Rua%20Bar%C3%A3o%20de%20Jundia%C3%AD%20486%2C%20Centro%2C%20Jundia%C3%AD%2C%20SP';

export const metadata = {
  title: 'Mapa | Sorria Jundiaí',
  description: 'Encontre a Sorria Jundiaí no Centro de Jundiaí, São Paulo.',
};

export default function MapPage() {
  return (
    <main className="map-page">
      <header className="map-header container">
        <a className="brand" href="/" aria-label="Voltar para a página inicial">
          <span className="brand-symbol">s</span>
          <span className="brand-copy">
            <strong>sorria<span>.</span></strong>
            <small>J U N D I A Í</small>
          </span>
        </a>
        <a className="back-link" href="/">
          <ArrowLeft size={17} strokeWidth={1.8} />
          Voltar para o início
        </a>
      </header>

      <section className="map-hero container">
        <div className="map-intro">
          <p className="map-eyebrow"><span /> Onde estamos</p>
          <h1>
            No coração de <em>Jundiaí.</em>
          </h1>
          <p className="map-lead">
            Quando chegar a hora, estaremos prontos para receber você. Enquanto isso,
            salve nossa localização e venha nos conhecer.
          </p>

          <div className="address-card">
            <div className="address-icon"><MapPin size={22} strokeWidth={1.7} /></div>
            <div>
              <strong>Sorria Jundiaí</strong>
              <p>Rua Barão de Jundiaí, 486<br />Centro · Jundiaí, SP</p>
            </div>
          </div>

          <a className="button button-dark map-button" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Abrir no Google Maps
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </a>
        </div>

        <div className="map-shell">
          <iframe
            title="Mapa da localização da Sorria Jundiaí"
            src="https://maps.google.com/maps?q=Rua%20Bar%C3%A3o%20de%20Jundia%C3%AD%20486%2C%20Jundia%C3%AD&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-label">
            <span className="map-live-dot" />
            <span>Centro de Jundiaí</span>
          </div>
        </div>
      </section>

      <footer className="map-footer container">
        <span>© {new Date().getFullYear()} Sorria Jundiaí</span>
        <span>Um sorriso de cada vez.</span>
      </footer>
    </main>
  );
}
