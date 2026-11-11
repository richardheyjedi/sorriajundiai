import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=88';

export default function Page() {
  return (
    <main className="coming-soon-page">
      <div className="page-glow page-glow-one" aria-hidden="true" />
      <div className="page-glow page-glow-two" aria-hidden="true" />

      <header className="coming-header container">
        <a className="brand" href="/" aria-label="Sorria Jundiaí, início">
          <span className="brand-symbol">s</span>
          <span className="brand-copy">
            <strong>sorria<span>.</span></strong>
            <small>J U N D I A Í</small>
          </span>
        </a>

        <div className="header-status">
          <span className="status-dot" />
          <span>Em breve</span>
        </div>

        <a className="map-quicklink" href="/mapa">
          Mapa da clínica
          <ArrowUpRight size={17} strokeWidth={1.8} />
        </a>
      </header>

      <section className="coming-hero container">
        <div className="coming-copy">
          <div className="eyebrow-pill">
            <Sparkles size={14} strokeWidth={1.7} />
            <span>A nova experiência está chegando</span>
          </div>

          <h1>
            Um novo jeito de <em>cuidar</em> do seu sorriso<span className="title-dot">.</span>
          </h1>

          <p className="coming-lead">
            Estamos preparando um espaço para você se sentir bem, confiar no processo e
            sorrir com tranquilidade. Em breve, a Sorria Jundiaí estará no ar.
          </p>

          <div className="coming-actions">
            <a className="button button-dark" href="/mapa">
              <MapPin size={18} strokeWidth={1.8} />
              Ver localização
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>
            <span className="coming-note">Jundiaí · São Paulo</span>
          </div>

          <div className="coming-footer-note">
            <span className="footer-rule" />
            <span>Um sorriso de cada vez.</span>
          </div>
        </div>

        <div className="coming-art" aria-label="Imagem ilustrativa de um consultório odontológico">
          <div className="art-ring art-ring-one" aria-hidden="true" />
          <div className="art-ring art-ring-two" aria-hidden="true" />

          <div className="visual-card">
            <div
              className="visual-image"
              style={{ backgroundImage: `url('${heroImage}')` }}
              role="img"
              aria-label="Imagem ilustrativa de atendimento odontológico"
            />
            <div className="visual-shade" aria-hidden="true" />
            <div className="visual-topline">
              <span>01</span>
              <span>cuidado que acolhe</span>
            </div>
            <div className="visual-caption">
              <span>Um espaço feito para</span>
              <strong>você sorrir.</strong>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-card-icon"><Sparkles size={16} /></span>
            <span>
              <small>em preparação</small>
              <strong>Sorria Jundiaí</strong>
            </span>
          </div>

          <div className="round-stamp" aria-hidden="true">
            <span>SEU</span>
            <strong>SORRISO</strong>
            <span>COMEÇA AQUI</span>
          </div>
        </div>
      </section>
    </main>
  );
}
