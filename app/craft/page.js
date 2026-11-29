import Link from "next/link";
import Image from "next/image";
import CraftTimeline from "@/components/craft/CraftTimeline";
import PageHydrated from "@/components/layout/PageHydrated";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const INDIGO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBRsgQYgPJEF2rDBixEovcTzwUjJMgSobjLjg5Lu-htplXPzE8thCcVNXM7tis0Rq2NVBLZwUUJwD0PlwgYEoU9pL2EZWRyR09d7r-FQ9mrCzBtDqYwee9XP8cyaxlzin4omYmoVD6eHhEh2VYaTL9WzKJoJvunNyzrj6TNgh4w00FP2tbKAlScrxequMvpkN3Qsk27DMp92Oa0ShrWsYd86Ciwr0EhwRMByi5Df6hNAw8gMlHrMeYgPtsVfxrlv33Qxb5lPRtKuh6O";

const STAGE_LINKS = [
  { href: "#stage-1", label: "01 · Wool & Dye" },
  { href: "#stage-2", label: "02 · Spinning" },
  { href: "#stage-3", label: "03 · Weaving" },
  { href: "#stage-4", label: "04 · Washing" },
  { href: "#stage-5", label: "05 · Inspection" },
];

export const metadata = {
  title: "The Craft Journey",
  description:
    "The journey of a Loom Rug — five stages from wool selection and natural dyeing to final inspection, made in our in-house atelier.",
  openGraph: {
    title: `${SITE_NAME} | The Craft Journey`,
    description:
      "The journey of a Loom Rug — five stages from wool selection and natural dyeing to final inspection, made in our in-house atelier.",
    url: `${SITE_URL}/craft`,
    siteName: SITE_NAME,
    images: [
      {
        url: INDIGO_IMG,
        width: 512,
        height: 512,
        alt: "Raw indigo-dyed wool on a wooden surface",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [INDIGO_IMG],
  },
};

export default function CraftPage() {
  return (
    <div className="selection:bg-secondary-container selection:text-on-secondary-container">
      <PageHydrated />
      <main id="main" className="pt-32 pb-section-gap">
        <div id="journey">
          {/* ═══════════ HERO ═══════════ */}
          <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter items-end">
              <div className="md:col-span-8 lg:col-span-7">
                <span className="kicker block mb-6" data-reveal>
                  Our In-House Production
                </span>
                <h1 className="display-xl mb-8" data-reveal style={{ "--d": "100ms" }}>
                  The Journey of
                  <br />
                  a Loom <em>Rug</em>
                </h1>
                <div className="rule mb-8" data-reveal style={{ "--d": "160ms" }} />
                <p className="lede" data-reveal style={{ "--d": "220ms" }}>
                  We reject the industrial pace of the modern world. Every thread is a
                  testament to heritage, meticulously guided through our in-house atelier to
                  ensure an heirloom that breathes with the soul of its maker.
                </p>
              </div>
              <div
                className="md:col-span-4 lg:col-start-10 lg:col-span-3 hidden md:block"
                data-reveal="clip"
                style={{ "--d": "300ms" }}
              >
                <div className="media aspect-[3/4]">
                  <Image
                    src={INDIGO_IMG}
                    alt="Raw indigo-dyed wool on a wooden surface"
                    width={512}
                    height={512}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* stage index strip */}
            <nav
              className="mt-20 border-y border-outline-variant/40 py-6 grid grid-cols-2 md:grid-cols-5 gap-4"
              aria-label="Craft stages"
              data-reveal="fade"
            >
              {STAGE_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="kicker hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </section>

          <CraftTimeline />

          {/* ═══════════ CLOSING STATEMENT ═══════════ */}
          <section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div
              className="max-w-4xl mx-auto text-center bg-surface-container-low border border-outline-variant/20 px-8 py-20 md:py-28"
              data-reveal
            >
              <span className="material-symbols-outlined text-4xl text-secondary mb-8">
                auto_awesome
              </span>
              <p className="quote-mark leading-none mb-6">“</p>
              <p className="display-md italic mb-8">
                A rug that takes six months to weave should last sixty years.
              </p>
              <p className="lede mx-auto mb-12 text-center">
                Discover how our heritage-driven production creates timeless beauty for the
                discerning collector.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link className="btn btn--ghost" href="/collections">
                  View Collections
                </Link>
                <Link className="btn btn--solid" href="/inquiry?type=portfolio">
                  Request Portfolio
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
