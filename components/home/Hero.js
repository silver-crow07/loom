import Link from "next/link";
import Image from "next/image";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB97MPZoOEyV-OnYZ3AXio9ffpvuc8WAm4KNX4lMJ5zMaX__fZ8ccNNMT-gbR2tCYDkaUOmSDolnUcN1NFLwndj6Op8ef4FjVLTPrm13RQ1Vg8C8T-b-7naZguAoa4FtdqmVl3urUzFZL04c0dEnNtAoIgjgEXEwYziQv9E_PKYQweFMszV2cqF2Rr22xR-by5IFmzhe-QHCuUCv6_jn6mi_4wKcYjpgB4Ea7chBpsVp3jpE2H4mMkBzPC-vrUt0mXK1hOHYCUaC3Ep";

/** Home hero — migrated 1:1 from index.html lines 19–49. */
export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[620px] flex items-end overflow-hidden">
      <div className="absolute inset-0 z-0 hero-media">
        <Image
          className="w-full h-full object-cover"
          src={HERO_IMG}
          alt="Macro detail of a hand-knotted rug in deep navy and cream silk"
          width={512}
          height={512}
          loading="eager"
        />
        <div className="absolute inset-0 hero-scrim" />
      </div>

      <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
          <div className="md:col-span-8">
            <span className="block kicker kicker--light mb-6" data-reveal>
              The Masterpiece Collection · Est. 1984
            </span>
            <h1 className="display-xl text-white mb-8" data-reveal style={{ "--d": "120ms" }}>
              Artisanship in<br />
              <em>Every Thread</em>
            </h1>
            <p className="lede lede--light mb-10 max-w-xl" data-reveal style={{ "--d": "240ms" }}>
              Hand-knotted rugs born on traditional looms — six months of patient craft,
              heirloom quality for the discerning interior.
            </p>
            <div className="flex flex-col sm:flex-row gap-4" data-reveal style={{ "--d": "360ms" }}>
              <a className="btn btn--light" href="#about">
                Discover the Heritage
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <Link className="btn btn--outline-light" href="/collections">
                View Collections
              </Link>
            </div>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-end" data-reveal style={{ "--d": "480ms" }}>
            <a className="scroll-cue" href="#about" aria-label="Scroll to heritage section">
              <span>Scroll</span>
              <span className="line" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
