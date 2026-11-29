import Link from "next/link";

/** Closing quote + CTA — index.html lines 216–230. */
export default function QuoteCTA() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-background">
      <div className="max-w-4xl mx-auto text-center" data-reveal>
        <p className="quote-mark leading-none mb-6">“</p>
        <p className="display-md italic">
          A rug that takes six months to weave should last sixty years.
        </p>
        <div className="rule mx-auto mt-10 mb-12" />
        <p className="lede mx-auto mb-12 text-center">
          Allow us to guide you through our collection or collaborate on a bespoke
          commission that reflects your unique vision.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link className="btn btn--solid" href="/inquiry">
            Inquire Now
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <Link className="btn btn--ghost" href="/inquiry?type=portfolio">
            Request Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
