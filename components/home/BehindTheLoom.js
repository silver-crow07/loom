import Link from "next/link";
import Image from "next/image";

const ATELIER_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCFTIeJ_wqWE__S8X8z20s24iI4qv2Ez1b3rMoRdZ2_3W1uDXXiK7z5dB2QVFDKHtEiBwpJxi39oPLI4Jlkd1lN0wPSbfvDYvOURCRQeqYTJcvblDuWUqwciYsUHhG8ab8DGsRO439myrjx4qY4QM2vDkqYk3stPXk2pE5dGZV2qSeleiYabpR25NiOzCnZS9nR_14tnUsAmOEcGWazP9pXtCZYKWqG5aagutMKSbaykKw96Bl2ZC2u_21H-fp2d2aLcfG7my-Rq6af";

/** Behind the Loom — dark atelier section, index.html lines 174–213. */
export default function BehindTheLoom() {
  return (
    <section className="py-section-gap bg-primary overflow-hidden on-dark">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="md:col-span-7" data-reveal="clip">
            <Link
              href="/craft"
              className="group block relative media aspect-video"
              aria-label="Explore the craft journey"
            >
              <Image
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                src={ATELIER_IMG}
                alt="Weavers at upright looms inside the atelier"
                width={512}
                height={512}
                loading="lazy"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-20 h-20 rounded-full bg-background/20 backdrop-blur-md flex items-center justify-center text-background group-hover:bg-background/40 transition-all duration-500 group-hover:scale-110">
                  <span
                    className="material-symbols-outlined text-4xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                </span>
              </span>
            </Link>
          </div>
          {/* `text-white` intentionally omitted: the `.on-dark` rule in the
              original stylesheet wins over the utility and renders cream. */}
          <div className="md:col-span-5" data-reveal style={{ "--d": "200ms" }}>
            <span className="kicker kicker--light block mb-6">05 — Process</span>
            <h2 className="display-lg mb-8">
              Behind the <em>Loom</em>
            </h2>
            <p className="lede lede--light mb-10">
              Step into our atelier, where time slows down. From the carding of raw wool to
              the final meticulous wash, every stage is guided by hands that learned the
              craft from their grandparents.
            </p>
            <Link className="link-sweep link-sweep--light" href="/craft">
              Explore Our Production
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>

            <div className="stat-row mt-14">
              <div className="stat">
                <div className="num">5</div>
                <div className="cap">Craft stages</div>
              </div>
              <div className="stat">
                <div className="num">
                  150<sup>/in²</sup>
                </div>
                <div className="cap">Knot density</div>
              </div>
              <div className="stat">
                <div className="num">
                  16<sup>wks</sup>
                </div>
                <div className="cap">Typical lead time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
