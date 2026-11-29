import Link from "next/link";
import InquiryForm from "@/components/inquiry/InquiryForm";
import PortfolioCta from "@/components/inquiry/PortfolioCta";
import PageHydrated from "@/components/layout/PageHydrated";
import { getProducts, getCategories } from "@/lib/queries";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Inquire",
  description:
    "Inquire about a Loom Rugs masterpiece, commission a bespoke piece, or request our printed portfolio.",
  openGraph: {
    title: `${SITE_NAME} | Inquire`,
    description:
      "Inquire about a Loom Rugs masterpiece, commission a bespoke piece, or request our printed portfolio.",
    url: `${SITE_URL}/inquiry`,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
};

export default async function InquiryPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="text-body-md selection:bg-secondary-container selection:text-on-secondary-container">
      <PageHydrated />
      <main id="main" className="pt-32 pb-section-gap">
        {/* ═══════════ HERO ═══════════ */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16 md:mb-24">
          <div className="grid md:grid-cols-12 gap-gutter">
            <div className="md:col-start-2 md:col-span-9">
              <span className="kicker block mb-6" data-reveal>
                Correspondence
              </span>
              <h1 className="display-xl mb-8" data-reveal style={{ "--d": "100ms" }}>
                In<em>quire</em>
              </h1>
              <div className="rule mb-8" data-reveal style={{ "--d": "160ms" }} />
              <p className="lede" data-reveal style={{ "--d": "220ms" }}>
                Tell us about your space, your story, or the piece that caught your eye. Our
                curators respond to every inquiry within two working days.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════ FORM + INFO ═══════════ */}
        <section
          className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
          id="bespoke"
        >
          <InquiryForm products={products} categories={categories} />

          {/* Info column */}
          <div className="lg:col-span-5 space-y-8" data-reveal style={{ "--d": "150ms" }}>
            <div className="bg-primary text-on-primary p-10 on-dark">
              <span className="kicker kicker--light block mb-5">Atelier Desk</span>
              {/* `text-white` stays: there is no `.on-dark .display-sm`
                  override, so the utility wins here — as in the original. */}
              <h2 className="display-sm text-white mb-6">Speak with a Curator</h2>
              <p className="body-copy mb-8" style={{ color: "rgba(250,249,247,.75)" }}>
                Prefer to talk it through? Our atelier desk is open Monday–Saturday, and our
                curators know every piece in the archive by heart.
              </p>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined" style={{ color: "#b7c8dd" }}>
                    mail
                  </span>
                  <a
                    className="hover:text-on-primary transition-colors"
                    href="mailto:atelier@loomrugs.com"
                  >
                    atelier@loomrugs.com
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined" style={{ color: "#b7c8dd" }}>
                    call
                  </span>
                  <a
                    className="hover:text-on-primary transition-colors"
                    href="tel:+911140001984"
                  >
                    +91 11 4000 1984
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined" style={{ color: "#b7c8dd" }}>
                    schedule
                  </span>
                  <span style={{ color: "rgba(250,249,247,.75)" }}>
                    Mon – Sat, 10:00 – 18:00 IST
                  </span>
                </li>
              </ul>
            </div>

            <div className="border border-outline-variant/40 p-10" id="showrooms">
              <span className="kicker block mb-5">Visit</span>
              <h2 className="display-sm text-primary mb-8">Showrooms</h2>
              <div className="space-y-6">
                <div className="group">
                  <p className="kicker mb-1" style={{ color: "#041525" }}>
                    New Delhi
                  </p>
                  <p className="body-copy">Mehrauli Heritage Lane, New Delhi 110030</p>
                  <a
                    className="link-sweep mt-2"
                    href="https://maps.google.com/?q=Mehrauli+New+Delhi"
                    target="_blank"
                    rel="noopener"
                  >
                    Directions
                    <span className="material-symbols-outlined">north_east</span>
                  </a>
                </div>
                <div className="h-[1px] bg-outline-variant/30" />
                <div>
                  <p className="kicker mb-1" style={{ color: "#041525" }}>
                    Bhaktapur Atelier
                  </p>
                  <p className="body-copy">
                    Pottery Square, Bhaktapur, Nepal — by appointment
                  </p>
                </div>
                <div className="h-[1px] bg-outline-variant/30" />
                <div>
                  <p className="kicker mb-1" style={{ color: "#041525" }}>
                    Varanasi Weaving House
                  </p>
                  <p className="body-copy">
                    Loom District, Varanasi, UP 221001 — by appointment
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-secondary-container p-10" id="portfolio">
              <span className="kicker block mb-4" style={{ color: "#48667d" }}>
                The Portfolio
              </span>
              <p className="display-sm italic mb-4" style={{ color: "#48667d" }}>
                A printed archive, delivered to your door.
              </p>
              <p className="body-copy mb-8" style={{ color: "#384859" }}>
                Request our seasonal catalogue of masterpieces — hand-bound, illustrated, and
                posted anywhere in the world.
              </p>
              <PortfolioCta />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
