import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, Landmark, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialIcon, type SocialName } from "@/components/social-icons";
import { comparison, comparisonDisclaimer, protectedFactoring } from "@/lib/protected-factoring";
import stepOne from "@/assets/step-one.png.asset.json";
import stepThree from "@/assets/step-three.png.asset.json";
import clientOne from "@/assets/client-one.png.asset.json";
import clientTwo from "@/assets/client-two.png.asset.json";
import clientThree from "@/assets/client-three.png.asset.json";
import iconShield from "@/assets/benefit-shield-check.png.asset.json";
import iconBagStats from "@/assets/benefit-bag-stats.png.asset.json";
import iconHandCoin from "@/assets/benefit-hand-coin.png.asset.json";
import iconBagTime from "@/assets/benefit-bag-time.png.asset.json";
import iconChat from "@/assets/action-message-chat.png.asset.json";
import iconInvoice from "@/assets/action-invoice.png.asset.json";

const site = "https://www.prestamype.com";
const register = `${site}/registro?ref=cotizador_invertir&type_investment=factoring`;
const whatsapp = "https://walink.co/e23bf1";
const termsUrl = "https://drive.google.com/file/d/1MeFpEHR9wTxgfsr20qVKUihrdIK_1XBy/view";

const menu = [
  { title: "Financiamiento", links: [["Préstamos", "/prestamos"], ["Factoring", "/factoring"], ["Confirming", "/confirming"], ["Crédito hipotecario", "/creditos-hipotecarios"]] },
  { title: "Inversiones", links: [["Invertir en préstamos", "/invertir-prestamos"], ["Invertir en factoring", "/invertir-factoring"], ["Gestora de Fondos Privados", "/gestora-de-fondos"]] },
  { title: "Ver más", links: [["Nosotros", "/nosotros"], ["Artículos", "/articulos"], ["Campañas vigentes", "/campanas"]] },
];

const benefits = [
  { title: "Rentabilidad", text: `Podrás ganar con retornos anuales estimados hasta ${protectedFactoring.annualReturnPercent}%.`, icon: iconShield.url },
  { title: "Diversificación", text: "Rentabiliza tu dinero en empresas de distintas industrias, así podrás reducir el riesgo de tu portafolio.", icon: iconBagStats.url },
  { title: "Seguridad", text: "Prestamype es una Fintech con más de 10 años de experiencia y que trabaja de la mano con CAVALI.", icon: iconHandCoin.url },
  { title: "Experiencia", text: "Prestamype se posiciona como fintech líder en Perú desde 2017, con 1600 millones de soles invertidos.", icon: iconBagTime.url },
  { title: "Respaldo", text: `Prestamype garantiza el pago del ${protectedFactoring.guaranteedCapitalPercent}% de tu capital más ganancia. Además, Esta inversión cuenta con el respaldo de un título valor registrado en CAVALI.`, icon: iconBagTime.url },
  { title: "Asesoría personalizada", text: "Si tienes dudas, un ejecutivo podrá ayudarte en el proceso de registro e inversión. Escríbenos al whatsapp,", icon: iconBagTime.url },
];

const steps = [
  { image: stepOne.url, title: "1. Registro", text: "Regístrate y sube los documentos requeridos para la activación de tu perfil.", strong: "¡Es 100% online!" },
  { image: null, title: "2. Identifica las oportunidades", text: "Revisa en línea las facturas con escudo verde e invierte en las de tu preferencia.", strong: `El monto mínimo es de S/${protectedFactoring.minimumPen} o $${protectedFactoring.minimumUsd}.` },
  { image: stepThree.url, title: "3. Retorno", text: "Recibe el capital más la ganancia de tu inversión ¡Retira tu dinero o vuelve a invertir!", strong: "" },
];

const considerations = [
  "Las empresas deudoras y proveedoras pasan por un proceso de evaluación previo a la carga de sus operaciones en la plataforma.",
  "El inversionista puede invertir de forma parcial o el total en las oportunidades de inversión.",
  "Prestamype gestiona la anotación en cuenta de la factura a través de Cavali para registrar una obligación de pago y realizar la cobranza posteriormente.",
];

const testimonials = [
  { image: clientOne.url, name: "Marcos D.", quote: "Al probar factoring en Prestamype la rentabilidad que obtuve de mi dinero me animó a seguir. Además, me ayudó a ampliar mi portafolio y a sobrellevar el riesgo de la coyuntura nacional." },
  { image: clientTwo.url, name: "Ximena R.", quote: "Encontré facturas de distintos rubros, además vi en distintos foros que Prestamype era una de las plataformas que mejor se había manejado en pandemia. Hasta ahora me va bien." },
  { image: clientThree.url, name: "Luis W.", quote: "La comunicación con los ejecutivos fue bastante fluida y me animó a probar la plataforma. Ya hay más facturas en la plataforma y eso me da seguridad para seguir invirtiendo." },
];

const socials: { name: SocialName; label: string; href: string }[] = [
  { name: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@prestamype" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/prestamype_peru/" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCu8qREw2GzjqizFESlIMZog" },
  { name: "facebook", label: "Facebook", href: "https://www.facebook.com/Prestamype/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/prestamype/" },
];

function BlueCta({ icon = true }: { icon?: boolean }) {
  return (
    <Button variant="brandBlue" size="cta" asChild>
      <a href={register}>
        Crea tu cuenta aquí
        {icon && <ChevronRight aria-hidden="true" />}
      </a>
    </Button>
  );
}

function GreenCta({ children, size }: { children: ReactNode; size: "hero" | "md" }) {
  return (
    <Button variant="brand" size={size} asChild>
      <a href={register}>{children}</a>
    </Button>
  );
}

function GreenShield() {
  return (
    <svg className="green-shield" viewBox="0 0 24 24" role="img" aria-label="Escudo verde de oportunidad protegida">
      <path className="green-shield-body" d="M12 1.5 3 5v6c0 5.2 3.6 9.5 9 11.5 5.4-2 9-6.3 9-11.5V5z" />
      <path className="green-shield-check" d="m7.5 11.5 3 3 6-6" />
    </svg>
  );
}

function BankIcon() {
  return <Landmark size={22} strokeWidth={2} aria-hidden="true" className="bank-icon" />;
}

function QuoteMark() {
  return (
    <svg className="quote-mark" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
      <path d="M6.5 6h7L9.5 22h-7z" />
      <path d="M18.5 6h7l-4 16h-7z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href={site} aria-label="Prestamype, inicio">
          <img src="/images/prestamype-logo.svg" alt="Prestamype" className="brand-logo" />
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {menu.map((group) => (
            <div key={group.title} className="nav-group">
              <a href={`${site}${group.links[0]?.[1] ?? "/"}`}>{group.title}</a>
              <div className="nav-dropdown">
                {group.links.map(([label, path]) => (
                  <a href={`${site}${path}`} key={label}>{label}</a>
                ))}
              </div>
            </div>
          ))}
          <a href={`${site}/centro-de-asistencia`}>Centro de ayuda</a>
        </nav>
        <div className="header-actions">
          <Button variant="brandOutline" size="header" asChild><a href={`${site}/registro`}>Regístrate</a></Button>
          <Button variant="brand" size="header" asChild><a href={`${site}/login`}>Iniciar sesión</a></Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav">
      <Button variant="brand" size="header" asChild><a href={`${site}/login`}>Iniciar sesión</a></Button>
      <Button variant="iconNav" size="icon" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </Button>
      {open && (
        <div className="mobile-nav-panel">
          {menu.map((group) => (
            <details key={group.title}>
              <summary>{group.title}<ChevronDown size={16} /></summary>
              {group.links.map(([label, path]) => (
                <a href={`${site}${path}`} key={label}>{label}</a>
              ))}
            </details>
          ))}
          <a href={`${site}/centro-de-asistencia`}>Centro de ayuda</a>
          <div className="mobile-nav-actions">
            <Button variant="brandOutline" size="header" asChild><a href={`${site}/registro`}>Regístrate</a></Button>
          </div>
        </div>
      )}
    </div>
  );
}

function TestimonialSection() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  return (
    <section className="testimonials-section">
      <div className="testimonials-layout">
        <div className="testimonial-heading">
          <h2>Conoce lo que dicen nuestros clientes</h2>
          <div className="carousel-arrows">
            <Button variant={active === 0 ? "arrowPrev" : "arrowNext"} size="arrow" aria-label="Testimonio anterior" disabled={active === 0} onClick={() => setActive(active - 1)}><ArrowLeft /></Button>
            <Button variant={active === count - 1 ? "arrowPrev" : "arrowNext"} size="arrow" aria-label="Siguiente testimonio" disabled={active === count - 1} onClick={() => setActive(active + 1)}><ArrowRight /></Button>
          </div>
        </div>
        <div className="testimonial-viewport">
          <div className="testimonial-list" style={{ "--i": active } as CSSProperties}>
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <QuoteMark />
                <p>{item.quote}</p>
                <div className="testimonial-person">
                  <img src={item.image} alt="" loading="lazy" width="46" height="46" />
                  <div><strong>{item.name}</strong><span>Inversionista frecuente</span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="carousel-dots">
            {testimonials.map((item, index) => (
              <Button variant="dot" size="dot" key={item.name} aria-label={`Ver testimonio ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oportunidades protegidas factoring | Prestamype" },
      { name: "description", content: "Invierte en oportunidades protegidas de factoring con capital e intereses garantizados al 100% por Factoring Prestamype." },
      { property: "og:title", content: "Oportunidades protegidas factoring | Prestamype" },
      { property: "og:description", content: "Invierte en facturas con el pago de capital e intereses garantizados al 100%." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-section">
          <div className="container-wide hero-inner">
            <div className="hero-copy">
              <h1><span>Oportunidades protegidas</span> factoring</h1>
              <p>Invierte en facturas con el pago de capital e intereses garantizados al 100%.*</p>
              <GreenCta size="hero">Empieza a invertir</GreenCta>
            </div>
            {/* Reserved for the hero image, which will be supplied separately. */}
            <div className="hero-image-space" aria-hidden="true" />
            <p className="hero-disclaimer">
              * Las oportunidades protegidas son exclusivas de Factoring Prestamype y se pueden identificar en nuestra plataforma mediante el escudo verde.{" "}
              <a href={termsUrl} target="_blank" rel="noopener noreferrer">Aplican T&C</a>.
            </p>
          </div>
        </section>

        <section className="comparison-section">
          <div className="container-wide comparison-layout">
            <div className="comparison-copy">
              <h2>¿Qué son las oportunidades protegidas?</h2>
              <p>Son un tipo de oportunidad dentro del producto de inversión en factoring, en la que el capital invertido y los intereses generados quedan garantizados al 100% por Factoring Prestamype, sin importar si la empresa deudora termina pagando o no la factura que respalda la operación.</p>
              <GreenCta size="md">Invierte en factoring</GreenCta>
            </div>
            <div className="comparison-table-wrap">
              <div className="comparison-scroller">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Características</th>
                      <th><span className="savings-heading"><BankIcon />Cuentas de ahorro</span></th>
                      <th><span className="savings-heading"><BankIcon />Depósitos a plazo fijo</span></th>
                      <th><span className="protected-heading"><GreenShield />Oportunidad protegida</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map(([feature, savings, deposit, protectedValue]) => (
                      <tr key={feature}>
                        <th scope="row">{feature}</th>
                        <td data-label="Cuentas de ahorro">{savings}</td>
                        <td data-label="Depósitos a plazo fijo">{deposit}</td>
                        <td className="is-protected" data-label="Oportunidad protegida">{protectedValue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-disclaimer">{comparisonDisclaimer}</p>
            </div>
          </div>
        </section>

        <section className="benefits-section">
          <div className="container-wide benefits-layout">
            <div className="benefits-intro">
              <h2>Beneficios de invertir en oportunidades protegidas factoring con Prestamype</h2>
              <BlueCta />
            </div>
            <div className="benefits-grid">
              {benefits.map(({ title, text, icon }) => (
                <article className="benefit" key={title}>
                  <img src={icon} alt="" width="48" height="48" loading="lazy" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text} {title === "Asesoría personalizada" && <a href={whatsapp} target="_blank" rel="noopener noreferrer">aquí.</a>}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section">
          <div className="container-wide">
            <h2>Pasos para comenzar a invertir en oportunidades protegidas factoring</h2>
            <div className="steps-grid">
              <svg className="steps-curve" viewBox="0 0 674 84" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M1 60.499C1 60.499 129.5 -60.001 339.5 42.499C549.5 144.999 673 15.999 673 15.999" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
              </svg>
              {steps.map((item) => (
                <article className="step" key={item.title}>
                  <div className="step-visual">
                    {item.image ? <img src={item.image} alt="" loading="lazy" width="122" height="122" /> : <div className="step-diamond"><GreenShield /></div>}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text} {item.strong && <strong>{item.strong}</strong>}</p>
                </article>
              ))}
            </div>
            <div className="center-cta"><BlueCta icon={false} /></div>
          </div>
        </section>

        <section className="requirements-section">
          <div className="requirements-panel">
            <h2>Consideraciones a tener en cuenta</h2>
            <div className="requirements-list">
              {considerations.map((text) => (
                <div className="requirement" key={text}>
                  <Check size={24} strokeWidth={1.75} aria-hidden="true" />
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="requirements-bottom">
              <div>
                <h4>¡No esperes más!</h4>
                <p>Regístrate y comienza a invertir</p>
              </div>
              <BlueCta />
            </div>
          </div>
        </section>

        <TestimonialSection />

        <section className="contact-section">
          <div className="contact-item">
            <img src={iconChat.url} alt="" width="74" height="74" loading="lazy" />
            <div>
              <h3>¿Necesitas comunicarte con un ejecutivo?</h3>
              <p>Conversa con un ejecutivo <a href="https://api.whatsapp.com/send?phone=51924605244&text=Hola%2C%20deseo%20mas%20informaci%C3%B3n%20sobre%20Inversiones%20Factoring" target="_blank" rel="noopener noreferrer">aquí</a></p>
            </div>
          </div>
          <div className="contact-item">
            <img src={iconInvoice.url} alt="" width="74" height="74" loading="lazy" />
            <div>
              <h3>También te puede interesar</h3>
              <p>Invierte en préstamos con garantía hipotecaria <a href={`${site}/invertir-prestamos`}>aquí</a></p>
            </div>
          </div>
        </section>

        <section className="faq-section container-wide">
          <h2>Preguntas frecuentes</h2>
          <a href={`${site}/centro-de-asistencia`}>Ver más consultas</a>
        </section>

        <section className="press-section">
          <div className="container-wide"><h2>¿Quiénes hablan de Prestamype?</h2></div>
        </section>

        <section className="allies-section">
          <div className="container-wide">
            <h2>Nuestros aliados</h2>
            <p className="allies-row">Registrados en CAVALI</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-divider" />
      <div className="footer-inner">
        <div className="footer-links">
          <a href={`${site}/terminos-y-condiciones`} target="_blank" rel="noopener noreferrer">Términos y condiciones</a>
          <a href={`${site}/politicas-de-privacidad`} target="_blank" rel="noopener noreferrer">Políticas de privacidad</a>
        </div>
        <div className="footer-social">
          {socials.map(({ name, label, href }) => (
            <a href={href} key={name} aria-label={label} target="_blank" rel="noopener noreferrer"><SocialIcon name={name} /></a>
          ))}
        </div>
      </div>
    </footer>
  );
}
