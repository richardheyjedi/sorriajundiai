import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react';
import { clinic, mapsUrl, phoneUrl } from '@/lib/config';

export const metadata = {
  title: `Localização | ${clinic.name}`,
  description: `Encontre a ${clinic.name} no Centro de Sorocaba, São Paulo.`,
};

export default function MapPage() {
  return (
    <main className="map-page">
      <header className="map-header container">
        <a className="brand" href="/" aria-label="Voltar para a página inicial">
          <span className="brand-symbol">c</span>
          <span className="brand-copy">
            <strong>CROCO<span>.</span></strong>
            <small>O D O N T O L O G I A</small>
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
            No coração de <em>Sorocaba.</em>
          </h1>
          <p className="map-lead">
            Estamos no Centro de Sorocaba para receber você com cuidado e tranquilidade.
            Salve nossa localização e venha nos conhecer.
          </p>

          <div className="address-card">
            <div className="address-icon"><MapPin size={22} strokeWidth={1.7} /></div>
            <div>
              <strong>{clinic.shortName}</strong>
              <p>{clinic.streetAddress}<br />{clinic.neighborhood} · {clinic.city}, {clinic.state}<br />{clinic.postalCode}</p>
            </div>
          </div>

          <div className="map-contact">
            <a href={phoneUrl()}>{clinic.phoneDisplay}</a>
            <span>{clinic.hours}</span>
            <span>{clinic.plusCode}</span>
          </div>

          <a className="button button-dark map-button" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Abrir no Google Maps
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </a>
        </div>

        <div className="map-shell">
          <iframe
            title={`Mapa da localização da ${clinic.name}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`${clinic.streetAddress}, ${clinic.city}, ${clinic.state}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-label">
            <span className="map-live-dot" />
            <span>Centro de Sorocaba</span>
          </div>
        </div>
      </section>

      <footer className="map-footer container">
        <span>© {new Date().getFullYear()} {clinic.name}</span>
        <span>Um sorriso de cada vez.</span>
      </footer>
    </main>
  );
}
