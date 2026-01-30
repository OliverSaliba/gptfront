// src/pages/Home.js
import React, { useMemo } from "react"
import Company from "../components/Company"
import ContactForm from "../components/ContactForm"
import Hero from "../components/Hero"
import ServiceSection from "../components/services/ServiceSection"
import ProjectsOverview from "../components/projects/ProjectsOverview"
import WhyChoseUs from "../components/WhyChoseUs"
import Clients from "../components/Clients"
import Testimonials from "../components/Testimonials"
import BlogSection from "../components/BlogSection"
import SectorsBar from "../components/SectorsBar"
import SEO from "../components/SEO"
import SmartLink from "../seo/SmartLink"
import AeoIntroBlock from "../components/AeoIntroBlock"
import AeoFaqSection from "../components/AeoFaqSection"
import AeoJsonLd from "../components/AeoJsonLd"
import { useTranslation } from "react-i18next"
import styles from "./Home.module.css"

const Home = ({ showMenu, setshowMenu, direction, userLang }) => {
  const ASSET = process.env.PUBLIC_URL || ""
  const { t } = useTranslation()
  const baseUrl = "https://achiscaffolding.com"

  const organizationSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: t("home.schema.org.name"),
      alternateName: t("home.schema.org.alternateName"),
      url: baseUrl,
      logo: `${baseUrl}/assets/ArchiScaffoldinglogo.png`,
      description: t("home.schema.org.description"),
      telephone: t("home.schema.org.telephone"),
      email: t("home.schema.org.email"),
      address: {
        "@type": "PostalAddress",
        addressCountry: t("home.schema.org.address.countryCode"),
        addressRegion: t("home.schema.org.address.region")
      },
      areaServed: [
        { "@type": "City", name: t("common.locations.beirut") },
        { "@type": "City", name: t("common.locations.mountLebanon") },
        { "@type": "City", name: t("common.locations.northLebanon") },
        { "@type": "City", name: t("common.locations.southLebanon") },
        { "@type": "City", name: t("common.locations.bekaa") }
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: t("home.schema.org.telephone"),
          contactType: t("home.schema.org.contactType"),
          areaServed: t("home.schema.org.address.countryCode"),
          availableLanguage: ["en", "fr", "ar"]
        }
      ],
      sameAs: [
        "https://www.facebook.com/ACHISCAFF",
        "https://www.instagram.com/achiscaffoldinglb",
        "https://x.com/AchiScaffolding",
        "https://www.linkedin.com/company/achi-scaffolding/",
        "https://www.tiktok.com/@achiscaffolding"
      ]
    }),
    [t]
  )

  const localBusinessSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#organization`,
      name: t("home.schema.lb.name"),
      alternateName: t("home.schema.lb.alternateName"),
      url: baseUrl,
      logo: `${baseUrl}/assets/ArchiScaffoldinglogo.png`,
      description: t("home.schema.lb.description"),
      telephone: t("home.schema.lb.telephone"),
      email: t("home.schema.lb.email"),
      address: {
        "@type": "PostalAddress",
        addressCountry: t("home.schema.lb.address.countryCode"),
        addressRegion: t("home.schema.lb.address.region"),
        addressLocality: t("home.schema.lb.address.locality")
      },
      areaServed: [
        { "@type": "City", name: t("common.locations.beirut") },
        { "@type": "City", name: t("common.locations.mountLebanon") },
        { "@type": "City", name: t("common.locations.northLebanon") },
        { "@type": "City", name: t("common.locations.southLebanon") },
        { "@type": "City", name: t("common.locations.bekaa") }
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: t("home.schema.lb.telephone"),
          contactType: t("home.schema.lb.contactType"),
          areaServed: t("home.schema.lb.address.countryCode"),
          availableLanguage: ["en", "fr", "ar"]
        }
      ],
      sameAs: [
        "https://www.facebook.com/ACHISCAFF",
        "https://www.instagram.com/achiscaffoldinglb",
        "https://x.com/AchiScaffolding",
        "https://www.linkedin.com/company/achi-scaffolding/",
        "https://www.tiktok.com/@achiscaffolding"
      ]
    }),
    [t]
  )

  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: t("aeoFaq.q1.question"), acceptedAnswer: { "@type": "Answer", text: t("aeoFaq.q1.answer") } },
        { "@type": "Question", name: t("aeoFaq.q2.question"), acceptedAnswer: { "@type": "Answer", text: t("aeoFaq.q2.answer") } },
        { "@type": "Question", name: t("aeoFaq.q3.question"), acceptedAnswer: { "@type": "Answer", text: t("aeoFaq.q3.answer") } },
        { "@type": "Question", name: t("aeoFaq.q4.question"), acceptedAnswer: { "@type": "Answer", text: t("aeoFaq.q4.answer") } },
        { "@type": "Question", name: t("aeoFaq.q5.question"), acceptedAnswer: { "@type": "Answer", text: t("aeoFaq.q5.answer") } }
      ]
    }),
    [t]
  )

  return (
    <main>
      <SEO title={t("home.seo.title")} description={t("home.seo.description")} canonical="https://achiscaffolding.com/" />

      <AeoJsonLd schema={organizationSchema} id="home-organization-schema" />
      <AeoJsonLd schema={localBusinessSchema} id="home-localbusiness-schema" />
      <AeoJsonLd schema={faqSchema} id="home-faq-schema" />

      {/* SEO-only hidden block (SR content + internal links), but NOT Company Snapshot */}
      <div className="sr-only">
        <h1>{t("home.sr.h1")}</h1>

        <p>{t("home.sr.intro.p1")}</p>
        <p>{t("home.sr.intro.p2")}</p>

        <section aria-label={t("home.sr.servicesSnapshot.ariaLabel")}>
          <h2>{t("home.sr.servicesSnapshot.title")}</h2>
          <ul>
            <li>{t("home.sr.servicesSnapshot.items.0")}</li>
            <li>{t("home.sr.servicesSnapshot.items.1")}</li>
            <li>{t("home.sr.servicesSnapshot.items.2")}</li>
            <li>{t("home.sr.servicesSnapshot.items.3")}</li>
          </ul>
          <p>{t("home.sr.servicesSnapshot.cta")}</p>
        </section>

        <section aria-label={t("home.sr.why.ariaLabel")}>
          <h2>{t("home.sr.why.title")}</h2>
          <ul>
            <li>{t("home.sr.why.items.0")}</li>
            <li>{t("home.sr.why.items.1")}</li>
            <li>{t("home.sr.why.items.2")}</li>
            <li>{t("home.sr.why.items.3")}</li>
          </ul>
        </section>

        <section aria-label={t("home.sr.industries.ariaLabel")}>
          <h2>{t("home.sr.industries.title")}</h2>
          <ul>
            <li>{t("home.sr.industries.items.0")}</li>
            <li>{t("home.sr.industries.items.1")}</li>
            <li>{t("home.sr.industries.items.2")}</li>
            <li>{t("home.sr.industries.items.3")}</li>
          </ul>
        </section>

        <nav aria-label={t("home.sr.internalLinks.ariaLabel")}>
          <h2>{t("home.sr.internalLinks.title")}</h2>
          <ul>
            <li>
              <SmartLink to="/products">{t("home.sr.internalLinks.products")}</SmartLink>
            </li>
            <li>
              <SmartLink to="/projects/">{t("home.sr.internalLinks.projects")}</SmartLink>
            </li>
            <li>
              <SmartLink to="/services/">{t("home.sr.internalLinks.services")}</SmartLink>
            </li>
          </ul>
        </nav>
      </div>

      {/* Floating actions */}
      <a
        href={`tel:${t("home.floating.phoneE164")}`}
        className="fixed right-[40px] bottom-[120px] md:bottom-[140px] z-[999999] rounded-full bg-[#28509E] hover:bg-[#214f9b] transition-colors duration-300 flex items-center justify-center shadow-lg w-[50px] h-[50px] md:w-[60px] md:h-[60px] border-4 border-white callbutton"
        aria-label={t("home.floating.callAria")}
      >
        <svg className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ transform: "scaleX(-1)" }}>
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      </a>

      <a
        href={t("home.floating.whatsappHref")}
        target="_blank"
        rel="noreferrer"
        className="fixed right-[40px] bottom-[40px] z-[999999] rounded-full whatsapplogo"
        aria-label={t("home.floating.whatsappAria")}
      >
        <img className="w-[50px] h-[50px] md:w-[60px] md:h-[60px]" src={`${ASSET}/assets/logos_whatsapp-icon.png`} alt={t("home.floating.whatsappAlt")} />
      </a>

      {/* Visible page content */}
      <Hero showMenu={showMenu} setshowMenu={setshowMenu} direction={direction} userLang={userLang} />
      <ProjectsOverview />
      <ServiceSection />
      <Company />
      <Clients direction={direction} />
      <WhyChoseUs direction={direction} />
      <SectorsBar />
      <Testimonials direction={direction} />
      <BlogSection />

      {/* ✅ KEEP COMPANY SNAPSHOT VISIBLE */}
      <section className={styles.homeSnapshotSection} aria-label={t("home.aeoSnapshot.ariaLabel")}>
        <AeoIntroBlock />
      </section>

      {/* ✅ HIDE FAQ FROM USERS, KEEP FOR SEO */}
      <section
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden"
        }}
      >
        <AeoFaqSection />
      </section>

      <ContactForm decreaseMargin />
    </main>
  )
}

export default Home
