import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Star,
} from 'lucide-react';
import Header from '@/components/Header';
import Experience from '@/components/Experience';
import { clinic, mapsUrl, phoneUrl } from '@/lib/config';

const images = {
  hero:
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1500&q=88',
  clinic:
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=88',
  detail:
    'https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=900&q=88',
};

const treatments = [
  {
    icon: SmilePlus,
    title: 'Prevenção',
    text: 'Rotinas de cuidado para manter sua saúde bucal em dia e evitar surpresas.',
  },
  {
    icon: Sparkles,
    title: 'Estética',
    text: 'Opções para valorizar o seu sorriso com naturalidade e um plano feito para você.',
  },
  {
    icon: ShieldCheck,
    title: 'Restauração',
    text: 'Tratamentos que devolvem conforto, função e segurança para sorrir novamente.',
  },
  {
    icon: HeartHandshake,
    title: 'Acompanhamento',
    text: 'Cuidado próximo em cada etapa, da primeira conversa ao resultado que você busca.',
  },
];

const careSteps = [
  ['01', 'Escuta sem pressa', 'A consulta começa entendendo o que você sente, espera e precisa.'],
  ['02', 'Plano claro', 'Você recebe orientações simples para decidir com tranquilidade.'],
  ['03', 'Cuidado contínuo', 'Seguimos juntos para que o resultado faça parte da sua rotina.'],
];

export default function Page() {
  return (
    <>
      <Experience />
      <main className="home-page">
        <Header />

        <section id="inicio" className="hero-section">
          <div className="hero-orbit hero-orbit-left" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-right" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-reveal">
                <span className="eyebrow-line" /> Odontologia no Centro de Sorocaba
              </p>
              <h1 className="hero-reveal">
                Cuidar do seu sorriso pode ser <em>leve.</em>
              </h1>
              <p className="hero-lead hero-reveal">
                Na CROCO, você encontra escuta, clareza e cuidado próximo para viver cada fase do
                seu sorriso com mais confiança.
              </p>
              <div className="hero-actions hero-reveal">
                <a className="button button-dark" href={phoneUrl()}>
                  Agendar uma conversa
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </a>
                <a className="text-link" href="#clinica">
                  Conheça a clínica <span>↓</span>
                </a>
              </div>
              <div className="hero-proof hero-reveal">
                <div className="rating-mark" aria-hidden="true">
                  <Star size={15} fill="currentColor" />
                </div>
                <div>
                  <strong>{clinic.rating}</strong>
                  <span>na avaliação de quem já passou por aqui</span>
                </div>
              </div>
            </div>

            <div className="hero-visual image-reveal">
              <div
                className="hero-photo"
                style={{ backgroundImage: `url('${images.hero}')` }}
                role="img"
                aria-label="Paciente sorrindo durante um atendimento odontológico"
              />
              <div className="hero-photo-wash" aria-hidden="true" />
              <div className="hero-photo-label">
                <span className="live-dot" />
                <span>Atendimento no Centro</span>
              </div>
              <div className="hero-rating-card">
                <span className="rating-stars" aria-label={`${clinic.rating} estrelas`}>★★★★★</span>
                <strong>{clinic.rating}</strong>
                <small>{clinic.reviewCount} avaliações</small>
              </div>
              <div className="hero-note">
                <span className="hero-note-icon"><HeartHandshake size={16} /></span>
                <span>
                  <small>Seu cuidado começa aqui</small>
                  <strong>Um espaço para você.</strong>
                </span>
              </div>
            </div>
          </div>
          <div className="hero-bottom-line container">
            <span>Saúde bucal com presença</span>
            <span className="hero-bottom-rule" />
            <span>Rua Antônio Marquês Flôres, 299 · Centro</span>
          </div>
        </section>

        <section className="trust-strip" aria-label="Destaques da clínica">
          <div className="container trust-grid">
            <div className="trust-item">
              <span className="trust-icon"><Star size={17} fill="currentColor" /></span>
              <span><strong>{clinic.rating}</strong><small>avaliação média</small></span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><HeartHandshake size={17} /></span>
              <span><strong>{clinic.reviewCount}+</strong><small>pessoas avaliaram</small></span>
            </div>
            <div className="trust-item">
              <span className="trust-icon"><MapPin size={17} /></span>
              <span><strong>Centro</strong><small>fácil de encontrar</small></span>
            </div>
            <div className="trust-item trust-action">
              <span>Precisa conversar?</span>
              <a href={phoneUrl()}>Ligue para nós <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="clinica" className="clinic-section section-pad">
          <div className="container clinic-grid">
            <div className="clinic-media image-reveal">
              <div
                className="clinic-photo"
                style={{ backgroundImage: `url('${images.clinic}')` }}
                role="img"
                aria-label="Interior acolhedor de uma clínica odontológica"
              />
              <div className="clinic-caption"><span>01</span><span>cuidado que se sente</span></div>
              <div className="clinic-seal" aria-hidden="true"><span>feito</span><strong>para<br />você</strong></div>
            </div>
            <div className="clinic-copy reveal">
              <p className="section-kicker">A clínica</p>
              <h2>Um lugar onde você pode <em>respirar tranquilo.</em></h2>
              <p>
                A CROCO nasceu para tornar o cuidado odontológico mais humano, próximo e fácil de
                entender. Aqui, cada consulta começa com uma conversa de verdade.
              </p>
              <p>
                Estamos no Centro de Sorocaba, em um espaço pensado para você se sentir à vontade
                desde a chegada.
              </p>
              <div className="clinic-points">
                <span><Check size={15} /> Atendimento acolhedor</span>
                <span><Check size={15} /> Explicações sem complicação</span>
                <span><Check size={15} /> Plano de cuidado individual</span>
              </div>
              <a className="text-link text-link-dark" href={phoneUrl()}>Fale com a CROCO <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="tratamentos" className="treatments-section section-pad">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <p className="section-kicker">Cuidado completo</p>
                <h2>Seu sorriso tem muitas histórias. <em>A gente cuida de todas.</em></h2>
              </div>
              <p>
                Da prevenção aos tratamentos estéticos, construímos cada caminho com você — com
                informação, calma e atenção aos detalhes.
              </p>
            </div>
            <div className="treatment-grid">
              {treatments.map(({ icon: Icon, title, text }) => (
                <article className="treatment-card reveal" key={title}>
                  <span className="treatment-icon"><Icon size={22} strokeWidth={1.6} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="care-section section-pad">
          <div className="container care-grid">
            <div className="care-copy">
              <p className="section-kicker reveal">O jeito CROCO de cuidar</p>
              <h2 className="reveal">Mais do que tratar. <em>Estar junto.</em></h2>
              <p className="care-intro reveal">
                Você não precisa chegar sabendo o nome do tratamento. Basta contar o que está
                sentindo — o resto a gente explica com clareza.
              </p>
              <div className="care-steps">
                {careSteps.map(([number, title, text]) => (
                  <div className="care-step reveal" key={number}>
                    <span className="step-number">{number}</span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="care-media image-reveal">
              <div
                className="care-photo"
                style={{ backgroundImage: `url('${images.detail}')` }}
                role="img"
                aria-label="Profissional preparando um cuidado odontológico"
              />
              <div className="care-media-note">
                <CalendarDays size={18} />
                <span><small>Quando você estiver pronto</small><strong>A gente está aqui.</strong></span>
              </div>
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="reviews-section section-pad">
          <div className="container reviews-grid">
            <div className="reviews-card reveal">
              <p className="section-kicker">A confiança aparece nos detalhes</p>
              <div className="reviews-score"><strong>{clinic.rating}</strong><span>/ 5</span></div>
              <div className="large-stars" aria-label={`${clinic.rating} de 5 estrelas`}>★★★★★</div>
              <p>Uma nota construída por pessoas que escolheram cuidar do sorriso com a CROCO.</p>
              <a className="review-link" href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer">Ler avaliações no Google <ArrowUpRight size={16} /></a>
            </div>
            <div className="reviews-copy reveal">
              <p className="section-kicker">Avaliações</p>
              <h2>Quando o cuidado é verdadeiro, <em>as pessoas percebem.</em></h2>
              <p>
                A sua experiência importa para nós. Por isso, ouvimos, explicamos e acompanhamos
                cada pessoa com o mesmo cuidado que gostaríamos de receber.
              </p>
              <div className="review-facts"><div><strong>{clinic.reviewCount}</strong><span>avaliações públicas</span></div><div><strong>4,9</strong><span>nota média da clínica</span></div></div>
            </div>
          </div>
        </section>

        <section id="localizacao" className="location-section section-pad">
          <div className="container location-grid">
            <div className="location-copy reveal">
              <p className="section-kicker">Onde estamos</p>
              <h2>Seu próximo sorriso fica <em>no Centro.</em></h2>
              <p>Venha nos conhecer com calma. Estamos em uma região central de Sorocaba, pronta para receber você.</p>
              <div className="address-line"><MapPin size={19} /><span>{clinic.streetAddress}<br />{clinic.neighborhood} · {clinic.city}, {clinic.state}</span></div>
              <div className="hours-line"><Clock3 size={19} /><span>{clinic.hours}</span></div>
              <div className="location-actions">
                <a className="button button-dark" href="/mapa">Ver localização <ArrowUpRight size={17} /></a>
                <a className="phone-inline" href={phoneUrl()}><Phone size={16} /> {clinic.phoneDisplay}</a>
              </div>
            </div>
            <div className="location-map reveal" aria-label="Mapa detalhado da localização da clínica">
              <iframe
                title={`Mapa da localização da ${clinic.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(`${clinic.streetAddress}, ${clinic.city}, ${clinic.state}`)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-shade" aria-hidden="true" />
              <div className="map-ui-top"><span><span className="map-live-dot" /> Mapa da localização</span><strong>Centro de Sorocaba</strong></div>
              <div className="map-pin"><MapPin size={22} fill="currentColor" /><span>CROCO</span></div>
              <div className="map-place map-place-one">Centro</div>
              <div className="map-place map-place-two">Sorocaba</div>
              <a className="map-open" href="/mapa">Abrir mapa completo <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta-inner reveal">
            <div><p className="section-kicker">Vamos conversar?</p><h2>O cuidado que seu sorriso merece começa com uma mensagem.</h2></div>
            <a className="button button-lime" href={phoneUrl()}>Agendar agora <ArrowUpRight size={18} /></a>
          </div>
        </section>

        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <a href="#inicio" className="logo footer-logo" aria-label={`${clinic.name}, início`}><strong>CROCO<span>.</span></strong><small>O D O N T O L O G I A</small></a>
              <p>Cuidado odontológico com presença, clareza e acolhimento.</p>
            </div>
            <div className="footer-column"><strong>Explore</strong><a href="#clinica">A clínica</a><a href="#tratamentos">Tratamentos</a><a href="#avaliacoes">Avaliações</a></div>
            <div className="footer-column"><strong>Fale com a gente</strong><a href={phoneUrl()}>{clinic.phoneDisplay}</a><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Como chegar</a><span>{clinic.hours}</span></div>
          </div>
          <div className="container footer-bottom"><span>© {new Date().getFullYear()} {clinic.name}</span><span>Um sorriso de cada vez.</span></div>
        </footer>
      </main>
    </>
  );
}
