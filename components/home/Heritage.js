import Link from "next/link";
import Image from "next/image";

const WEAVER_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCz7xDL5wy4aSyXarqSkc4vkUB4uQc3mqjMZWqgvrW2jegSWxj8kykbK5hAAqaSjAT6o1IktRVabnBFmLHxJ-RG7eEsAcpQI3yCI1Mr9-T4iKg67KB3KpK_qVhbUffhBuLbMgodMnycIBic4s6kPBf3eO_9x9fY7FFLidO54CjCUtEt_gRuf17faFfptv9MAeRnIEyRyKEJX0pvNobKX3nRtTTyjNH1x4kxCiRkvbzVTXVJU_GNd4Rl5XGfdwKNBvRF-iogpKBjW9rw";

/** Heritage / provenance section — index.html lines 52–95 (incl. stats). */
export default function Heritage() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-background" id="about">
      <div className="max-w-container-max mx-auto">
        <div className="grid md:grid-cols-12 gap-gutter items-start">
          <div className="md:col-span-5" data-reveal>
            <span className="kicker block mb-6">01 — Provenance</span>
            <h2 className="display-lg mb-8">
              A Heritage of
              <br />
              <em>Weaving</em>
            </h2>
            <div className="rule mb-8" />
            <div className="body-copy max-w-lg">
              <p>
                For generations, Loom Rugs has stood as a bastion of traditional textile
                artistry. We believe a rug is more than a floor covering; it is a canvas of
                history, a testament to the weaver&apos;s soul.
              </p>
              <p>
                Our artisans employ centuries-old hand-knotting techniques, ensuring each
                piece carries the weight of excellence and the whisper of legacy.
              </p>
            </div>
            <div className="mt-10">
              <Link className="link-sweep" href="/craft">
                Our Journey
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div
            className="md:col-start-7 md:col-span-6 mt-14 md:mt-0 relative"
            data-reveal="clip"
            style={{ "--d": "150ms" }}
          >
            <div className="media aspect-[4/5]">
              <Image
                src={WEAVER_IMG}
                alt="Master weaver's hands at the handloom"
                width={512}
                height={512}
                loading="lazy"
              />
            </div>
            <blockquote
              className="absolute -bottom-10 -left-6 md:-left-12 bg-secondary-container p-8 md:p-10 max-w-sm hidden sm:block"
              data-reveal
              style={{ "--d": "400ms" }}
            >
              <p className="quote-mark leading-none mb-2">“</p>
              <p className="display-sm italic" style={{ color: "#48667d" }}>
                True luxury is found in the patience of the hand.
              </p>
            </blockquote>
          </div>
        </div>

        {/* Stats */}
        <div className="stat-row mt-28 md:mt-36" data-reveal>
          <div className="stat">
            <div className="num">
              40<sup>+</sup>
            </div>
            <div className="cap">Years of weaving</div>
          </div>
          <div className="stat">
            <div className="num">
              600<sup>hrs</sup>
            </div>
            <div className="cap">Per masterpiece</div>
          </div>
          <div className="stat">
            <div className="num">
              100<sup>%</sup>
            </div>
            <div className="cap">Natural fibres &amp; dyes</div>
          </div>
        </div>
      </div>
    </section>
  );
}
