import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  Check,
  Instagram,
  Menu,
  Play,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PULZAN — Finanças inteligentes e evolução constante" },
      {
        name: "description",
        content:
          "Aprenda a investir, desenvolva novas habilidades e construa sua evolução com a PULZAN.",
      },
      { property: "og:title", content: "PULZAN — Finanças inteligentes e evolução constante" },
      {
        property: "og:description",
        content: "Cursos premium e soluções digitais para você ir mais longe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Cursos", href: "#cursos" },
  { label: "Sites", href: "#sites" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const pulzanZGlyph = "M2 4H12V6L3 18L12 19V21H1V18L9 6H1V5Z";

function PulzanLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#inicio"
      className={`pulzan-logo${footer ? " pulzan-logo-footer" : ""}`}
      aria-label="PULZAN — início"
    >
      <img src="/pulzan-wordmark.png" alt="" />
    </a>
  );
}

function PulzanSymbol({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 14 24" aria-hidden="true" focusable="false">
      <path d={pulzanZGlyph} fill="currentColor" />
    </svg>
  );
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="pulzan-site" id="inicio">
      <header className="pulzan-header">
        <div className="pulzan-header-inner">
          <PulzanLogo />
          <button
            type="button"
            className="pulzan-menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="pulzan-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav
            id="pulzan-navigation"
            className={`pulzan-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Navegação principal"
          >
            {navigation.map((item, index) => (
              <a
                href={item.href}
                className={index === 0 ? "is-active" : ""}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a className="pulzan-button pulzan-button-small pulzan-nav-cta" href="#contato">
              Comece agora <ArrowRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main className="pulzan-page">
        <section className="pulzan-hero" aria-labelledby="hero-title">
          <div className="pulzan-hero-copy">
            <p className="pulzan-eyebrow">Finanças inteligentes e evolução constante</p>
            <h1 id="hero-title">
              Aprenda.
              <br />
              Construa.
              <br />
              <span>Evolua.</span>
            </h1>
            <p className="pulzan-hero-description">
              Cursos premium e soluções digitais
              <br /> para você ir mais longe.
            </p>
            <div className="pulzan-hero-actions">
              <a className="pulzan-button" href="#cursos">
                Conheça o curso <ArrowRight size={16} />
              </a>
              <a className="pulzan-button pulzan-button-outline" href="#sites">
                Ver serviços
              </a>
            </div>
          </div>
          <div className="pulzan-hero-art" aria-hidden="true">
            <span className="pulzan-hero-orbit" />
            <PulzanSymbol className="pulzan-hero-symbol" />
            <img className="pulzan-hero-mascot" src="/pulzan-mascot.png" alt="" />
          </div>
        </section>

        <section className="pulzan-featured" id="cursos" aria-labelledby="featured-title">
          <div className="pulzan-featured-copy">
            <span className="pulzan-pill">
              <Play size={12} fill="currentColor" /> Curso em destaque
            </span>
            <h2 id="featured-title">
              O Segredo da
              <br />
              <span>Conta Milionária</span>
            </h2>
            <p>
              Descubra as estratégias reais para multiplicar seus ganhos, mesmo começando do zero.
            </p>
            <a className="pulzan-button" href="#contato">
              Quero fazer o curso <ArrowRight size={16} />
            </a>
          </div>
          <div className="pulzan-growth-art" aria-hidden="true">
            <div className="pulzan-coin-stack stack-one">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="pulzan-coin-stack stack-two">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="pulzan-coin-stack stack-three">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <ArrowUpRight className="pulzan-growth-arrow" />
          </div>
          <ul className="pulzan-feature-list">
            <li>
              <BarChart3 />
              <span>Estratégias práticas de crescimento financeiro</span>
            </li>
            <li>
              <Brain />
              <span>Mindset de sucesso e gestão inteligente</span>
            </li>
            <li>
              <Play />
              <span>Aulas 100% online e acesso vitalício</span>
            </li>
          </ul>
        </section>

        <section className="pulzan-services" id="servicos" aria-labelledby="services-title">
          <SectionHeading
            eyebrow="Nossos serviços"
            title="Mais que cursos, soluções digitais"
            description="Além de aprender, você também pode ter um site profissional para o seu negócio, com design moderno, alta performance e suporte especializado."
            id="services-title"
          />
          <div className="pulzan-service-grid">
            <article className="pulzan-service-card">
              <div className="pulzan-service-art pulzan-laptop-art" aria-hidden="true">
                <div className="pulzan-laptop-screen">
                  <svg viewBox="0 0 14 24" className="pulzan-laptop-z">
                    <path d={pulzanZGlyph} fill="currentColor" />
                  </svg>
                </div>
                <div className="pulzan-laptop-base" />
              </div>
              <div className="pulzan-service-copy">
                <h3>Criação de Sites Profissionais</h3>
                <p>Sites modernos, rápidos e personalizados para sua marca ou empresa.</p>
                <a href="#sites">
                  Saiba mais <ArrowRight size={15} />
                </a>
              </div>
            </article>
            <article className="pulzan-service-card">
              <div className="pulzan-service-art pulzan-cap-art" aria-hidden="true">
                <svg viewBox="0 0 220 160" role="presentation">
                  <defs>
                    <linearGradient id="cap-crown" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#2b75ad" />
                      <stop offset=".55" stopColor="#0d4278" />
                      <stop offset="1" stopColor="#07284f" />
                    </linearGradient>
                    <linearGradient id="cap-board" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#579ad0" />
                      <stop offset=".45" stopColor="#1e5e97" />
                      <stop offset="1" stopColor="#0a315e" />
                    </linearGradient>
                    <linearGradient id="cap-edge" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#124b7e" />
                      <stop offset="1" stopColor="#06274d" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="110" cy="138" rx="76" ry="9" fill="#173e67" opacity=".14" />
                  <path
                    d="M70 66 110 82 151 66v35c0 17-17 28-41 28s-40-11-40-28V66Z"
                    fill="url(#cap-crown)"
                  />
                  <path d="m70 91 40 17 41-17v10l-41 19-40-19V91Z" fill="#0a315c" />
                  <path d="m22 53 87-35 89 36-88 39-88-40Z" fill="url(#cap-board)" />
                  <path d="m22 53 88 40v12L22 64V53Z" fill="url(#cap-edge)" />
                  <path d="m110 93 88-39v12l-88 39V93Z" fill="#082d57" />
                  <path
                    d="m22 53 87-35 89 36-88 39-88-40Z"
                    fill="none"
                    stroke="#8ec4ed"
                    strokeOpacity=".65"
                    strokeWidth="2"
                  />
                  <path d="M198 55v50l-10 15" fill="none" stroke="#0a315c" strokeWidth="5" />
                  <path d="m181 121 14-1-5 12-10-2Z" fill="#1670b2" />
                </svg>
              </div>
              <div className="pulzan-service-copy">
                <h3>Cursos Online Premium</h3>
                <p>Aprenda com o método PULZAN e desenvolva novas habilidades para o mercado.</p>
                <a href="#cursos">
                  Ver cursos <ArrowRight size={15} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="pulzan-websites" id="sites" aria-labelledby="websites-title">
          <SectionHeading
            eyebrow="Criação de sites"
            title="Seu próximo site começa aqui"
            description="Escolha o formato ideal para apresentar seu negócio e transformar visitas em clientes."
            id="websites-title"
          />
          <div className="pulzan-website-grid">
            <WebsitePlan
              preview="landing"
              example="Campanha ou serviço"
              name="Site Essencial"
              price="R$ 450"
              description="Uma página objetiva para divulgar sua oferta e receber contatos."
              features={["Landing page de até 5 seções", "Botão de WhatsApp", "Layout responsivo"]}
            />
            <WebsitePlan
              preview="business"
              example="Negócio local"
              name="Site Profissional"
              price="R$ 850"
              description="Uma presença completa para apresentar sua empresa e seus serviços."
              features={["Até 5 páginas", "Formulário de contato", "SEO básico"]}
            />
            <WebsitePlan
              preview="sales"
              example="Página de vendas"
              name="Site para Vendas"
              price="R$ 1.400"
              description="Uma página criada para destacar benefícios e conduzir à compra."
              features={[
                "Seções de oferta e benefícios",
                "Depoimentos e chamadas para ação",
                "Integração com checkout externo",
              ]}
            />
            <WebsitePlan
              preview="store"
              example="Catálogo ou loja"
              name="Site Avançado"
              price="R$ 2.000"
              description="Uma vitrine digital completa para organizar produtos e facilitar pedidos."
              features={[
                "Catálogo de até 20 produtos",
                "Categorias e páginas de produto",
                "Integração com checkout externo",
              ]}
            />
          </div>
          <p className="pulzan-pricing-note">
            Pré-visualizações ilustrativas. Valores iniciais; o escopo final é definido conforme as
            necessidades do projeto.
          </p>
        </section>

        <section className="pulzan-testimonials" id="sobre" aria-labelledby="testimonials-title">
          <SectionHeading
            eyebrow="Depoimentos"
            title="Quem já faz parte da PULZAN"
            id="testimonials-title"
          />
          <div className="pulzan-testimonial-grid">
            <Testimonial
              initials="MS"
              name="Mariana Souza"
              quote="O curso mudou minha forma de pensar sobre dinheiro. Simples e direto!"
              color="lavender"
            />
            <Testimonial
              initials="LF"
              name="Lucas Ferreira"
              quote="Meu site ficou incrível e minha empresa ganhou muito mais visibilidade!"
              color="blue"
            />
            <Testimonial
              initials="AC"
              name="Ana Costa"
              quote="Conteúdo de altíssima qualidade. Recomendo demais!"
              color="rose"
            />
          </div>
        </section>

        <section className="pulzan-cta" id="contato">
          <div>
            <p className="pulzan-cta-eyebrow">Seu próximo passo começa aqui</p>
            <h2>Vamos criar seu próximo site?</h2>
            <p>Escolha seu plano e conte para a PULZAN o que você precisa.</p>
          </div>
          <a
            className="pulzan-button pulzan-button-light"
            href="https://www.instagram.com/pulzan.co/"
            target="_blank"
            rel="noreferrer"
          >
            Fale com a PULZAN <ArrowRight size={17} />
          </a>
          <PulzanSymbol className="pulzan-cta-watermark" />
        </section>
      </main>

      <footer className="pulzan-footer">
        <div className="pulzan-footer-main">
          <PulzanLogo footer />
          <nav aria-label="Navegação do rodapé">
            {navigation.slice(0, 5).map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pulzan-socials">
            <a
              href="https://www.instagram.com/pulzan.co/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da PULZAN"
            >
              <Instagram size={19} />
            </a>
          </div>
        </div>
        <p className="pulzan-copyright">© 2025 PULZAN. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

function WebsitePlan({
  preview,
  example,
  name,
  price,
  description,
  features,
}: {
  preview: "landing" | "business" | "sales" | "store";
  example: string;
  name: string;
  price: string;
  description: string;
  features: string[];
}) {
  return (
    <article className="pulzan-website-card">
      <div className={`pulzan-site-preview preview-${preview}`} aria-hidden="true">
        <div className="pulzan-preview-browser">
          <i />
          <i />
          <i />
          <span>minhamarca.com.br</span>
        </div>
        <div className="pulzan-preview-page">
          <div className="pulzan-preview-copy">
            <span>{example}</span>
            <b />
            <b />
            <i />
            <i />
            <strong>Conheça</strong>
          </div>
          <div className="pulzan-preview-image">
            <span />
          </div>
        </div>
      </div>
      <div className="pulzan-website-title">
        <div>
          <p className="pulzan-website-example">Exemplo: {example}</p>
          <h3>{name}</h3>
        </div>
        <p className="pulzan-website-price">{price}</p>
      </div>
      <p className="pulzan-website-description">{description}</p>
      <ul className="pulzan-website-features">
        {features.map((feature) => (
          <li key={feature}>
            <Check size={15} />
            {feature}
          </li>
        ))}
      </ul>
      <a className="pulzan-website-link" href="#contato">
        Quero este site <ArrowRight size={15} />
      </a>
    </article>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
}) {
  return (
    <div className="pulzan-section-heading">
      <p className="pulzan-section-eyebrow">
        <span />
        {eyebrow}
        <span />
      </p>
      <h2 id={id}>{title}</h2>
      {description && <p className="pulzan-section-description">{description}</p>}
    </div>
  );
}

function Testimonial({
  initials,
  name,
  quote,
  color,
}: {
  initials: string;
  name: string;
  quote: string;
  color: string;
}) {
  return (
    <article className="pulzan-testimonial-card">
      <div className={`pulzan-avatar ${color}`} aria-hidden="true">
        {initials}
      </div>
      <div className="pulzan-testimonial-copy">
        <p>“{quote}”</p>
        <strong>{name}</strong>
        <span className="pulzan-stars" aria-label="5 de 5 estrelas">
          ★★★★★
        </span>
      </div>
    </article>
  );
}
