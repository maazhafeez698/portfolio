import { features } from "@/config/features";
import { enabledSections } from "@/config/sections";
import { site } from "@/content/site";
import { socialLinks } from "@/content/social-links";
import { Header } from "@/components/layout/header";
import { Interactions } from "@/components/layout/interactions";
import { SectionNav } from "@/components/layout/section-nav";
import { Intro } from "@/components/sections/intro";
import { Section } from "@/components/ui/section";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  image: `${site.url}${site.avatar.src}`,
  description: site.description,
  sameAs: socialLinks.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="col" id="top">
        <Header />
        <main id="main">
          <Intro />
          {enabledSections.map(({ id, title, subtitle, component: Content }) => (
            <Section key={id} id={id} title={title} subtitle={subtitle}>
              <Content />
            </Section>
          ))}
        </main>
        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <blockquote className="footer-quote">
            <p>“{site.footerNote}”</p>
            <cite>— Michael Jordan</cite>
          </blockquote>
        </footer>
      </div>
      <SectionNav items={enabledSections.map((s) => ({ id: s.id, label: s.nav }))} />
      <Interactions progress={features.scrollProgress} />
    </>
  );
}
