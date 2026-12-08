import Image from "next/image";
import { content, mailLink, site, whatsappLink, type Labeled, type Locale } from "../data";
import { ArrowUpRight } from "./icons";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = content[locale];
  const resume = site.resume[locale];
  const feature = t.work.feature;
  const [emailLocal, emailDomain] = site.email.split("@");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t.meta.jobTitle,
    worksFor: { "@type": "Organization", name: site.employer },
    url: `${site.url}${t.path === "/" ? "" : t.path}`,
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin, site.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.school },
    knowsAbout: site.knowsAbout,
  };

  return (
    <div lang={t.htmlLang} className="page">
      <script
        type="application/ld+json"
        // Escapa "<" para que nenhum texto em data.ts consiga fechar a tag </script>.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              {site.initials}
            </span>
            <span className="brand-name">{site.name}</span>
          </a>
          <nav className="site-nav" aria-label={t.navLabel}>
            {t.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="lang-switch"
            href={t.langSwitch.href}
            hrefLang={t.langSwitch.hrefLang}
            lang={t.langSwitch.hrefLang}
            aria-label={t.langSwitch.label}
          >
            {t.langSwitch.short}
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container">
            <h1 id="hero-title">{t.hero.title}</h1>
            <p className="hero-lead">{t.hero.lead}</p>
            <div className="hero-actions">
              <a className="button" href="#work">
                {t.hero.primary}
              </a>
              <a className="quiet-link" href="#contact">
                {t.hero.secondary}
              </a>
            </div>
            <LabeledList className="facts" items={t.hero.facts} />
          </div>
        </section>

        {/* Work */}
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container section-grid">
            <header className="section-side">
              <h2 id="work-title">{t.work.title}</h2>
            </header>
            <div className="section-main">
              <p className="section-lead">{t.work.lead}</p>

              <ol className="work-list">
                {t.work.items.map((item) => (
                  <li className="work-item" key={item.title}>
                    <div className="work-head">
                      <h3>
                        {item.url ? (
                          <ExternalLink href={item.url}>{item.title}</ExternalLink>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p className="work-meta">
                        {item.context}
                        {item.period && (
                          <>
                            <br />
                            <span className="nums">{item.period}</span>
                          </>
                        )}
                      </p>
                    </div>
                    <p className="work-desc">{item.description}</p>
                    <p className="work-stack">
                      <span className="visually-hidden">{t.work.stackLabel}: </span>
                      {item.stack}
                    </p>
                  </li>
                ))}
              </ol>

              <article className="feature" aria-labelledby="feature-title">
                <a
                  className="feature-shot"
                  href={feature.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={feature.cta}
                >
                  <span className="browser-bar" aria-hidden="true">
                    <span className="browser-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className="browser-url">{feature.urlLabel}</span>
                  </span>
                  <Image
                    src={feature.image}
                    alt={feature.imageAlt}
                    width={1525}
                    height={893}
                    sizes="(max-width: 860px) 90vw, (max-width: 1312px) 65vw, 860px"
                  />
                </a>

                <div className="feature-body">
                  <h3 id="feature-title">{feature.title}</h3>
                  <p className="feature-intro">{feature.intro}</p>

                  <div className="feature-columns">
                    <div>
                      <h4>{feature.decisionsTitle}</h4>
                      <ul className="plain-list">
                        {feature.decisions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>{feature.stackTitle}</h4>
                      <p className="feature-stack">{feature.stack}</p>
                      <ExternalLink className="text-link" href={feature.url}>
                        {feature.cta}
                      </ExternalLink>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Fluig */}
        <section className="section section-tint" id="fluig" aria-labelledby="fluig-title">
          <div className="container section-grid">
            <header className="section-side">
              <h2 id="fluig-title">{t.fluig.title}</h2>
            </header>
            <div className="section-main">
              <p className="section-lead">{t.fluig.lead}</p>
              <LabeledList className="capabilities" items={t.fluig.capabilities} />
              <p className="fluig-engagement">{t.fluig.engagement}</p>
              <a className="text-link" href={mailLink(t.fluig.emailSubject)}>
                {t.fluig.cta}
              </a>
            </div>
          </div>
        </section>

        {/* Independent projects */}
        <section className="section" id="services" aria-labelledby="services-title">
          <div className="container section-grid">
            <header className="section-side">
              <h2 id="services-title">{t.services.title}</h2>
            </header>
            <div className="section-main">
              <p className="section-lead">{t.services.lead}</p>
              <LabeledList className="services" items={t.services.items} />
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section section-rule" id="about" aria-labelledby="about-title">
          <div className="container section-grid">
            <header className="section-side">
              <h2 id="about-title">{t.about.title}</h2>
            </header>
            <div className="section-main">
              <div className="about-text">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="about-columns">
                <div>
                  <h3 className="subhead">{t.about.careerTitle}</h3>
                  <ol className="career">
                    {t.about.career.map((job) => (
                      <li key={`${job.role}-${job.period}`}>
                        <span className="career-role">{job.role}</span>
                        <span className="career-company">{job.company}</span>
                        <span className="career-period nums">{job.period}</span>
                      </li>
                    ))}
                  </ol>
                  <h3 className="subhead">{t.about.educationTitle}</h3>
                  <p className="education">{t.about.education}</p>
                  {resume && (
                    <a className="text-link" href={resume} download>
                      {t.about.resumeCta}
                    </a>
                  )}
                </div>

                <div>
                  <h3 className="subhead">{t.about.skillsTitle}</h3>
                  <LabeledList className="skills" items={t.about.skills} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container section-grid">
            <header className="section-side">
              <h2 id="contact-title">{t.contact.title}</h2>
            </header>
            <div className="section-main">
              <p className="contact-text">{t.contact.text}</p>
              <a className="contact-email" href={mailLink(t.contact.emailSubject)}>
                {emailLocal}@
                <wbr />
                {emailDomain}
              </a>
              <ul className="contact-links">
                {site.whatsapp && (
                  <li>
                    <ExternalLink href={whatsappLink(t.contact.whatsappMessage)}>WhatsApp</ExternalLink>
                  </li>
                )}
                <li>
                  <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={site.github}>GitHub</ExternalLink>
                </li>
              </ul>
              <p className="contact-location">{t.contact.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{t.footer.note}</span>
        </div>
      </footer>
    </div>
  );
}

function LabeledList({ className, items }: { className: string; items: Labeled[] }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight />
    </a>
  );
}
