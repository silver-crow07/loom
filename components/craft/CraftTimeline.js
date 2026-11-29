import Image from "next/image";
import { getCraftStages } from "@/lib/queries";

/**
 * Craft journey timeline — migrated 1:1 from the `steps` renderer in
 * craft.html's initPage (alternating text/image columns, centre node,
 * pull-quote with mirrored borders).
 */
export default async function CraftTimeline() {
  const steps = await getCraftStages();

  return (
    <section
      className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative mt-28"
      id="journey-stages"
    >
      <div
        className="absolute left-1/2 top-0 bottom-0 timeline-line hidden md:block opacity-60"
        aria-hidden="true"
      />
      <div className="space-y-32 md:space-y-section-gap" id="timeline">
        {steps.map((s, i) => {
          const leftFirst = i % 2 === 0; // even: text left, image right

          const quoteStyle = {
            fontFamily: "var(--font-playfair, 'Playfair Display'), serif",
            fontSize: "19px",
            lineHeight: 1.6,
            color: "#446279",
            borderLeft: leftFirst ? "none" : "2px solid #446279",
            borderRight: leftFirst ? "2px solid #446279" : "none",
            padding: leftFirst ? "4px 0 4px 16px" : "4px 16px 4px 0",
          };

          return (
            <article
              key={s.id}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center"
              id={s.id}
            >
              <div
                className={
                  "md:col-span-5 " +
                  (leftFirst ? "md:col-start-1 md:text-right md:order-1" : "md:col-start-7 md:order-2")
                }
                data-reveal
              >
                <span className="stage-num block mb-2" aria-hidden="true">
                  {s.n}
                </span>
                <span className="kicker block mb-4">
                  Stage {s.n} · {s.meta}
                </span>
                <h2 className="display-lg mb-6">{s.title}</h2>
                <p className={"body-copy max-w-md " + (leftFirst ? "md:ml-auto" : "")}>
                  {s.text}
                </p>
                <p
                  className={"mt-8 italic max-w-md " + (leftFirst ? "md:ml-auto" : "")}
                  style={quoteStyle}
                >
                  {s.quote}
                </p>
              </div>

              <div
                className={
                  "md:col-span-5 " +
                  (leftFirst ? "md:col-start-7 md:order-2" : "md:col-start-1 md:order-1")
                }
                data-reveal="clip"
              >
                <div className="media media--zoom process-card aspect-[4/5]">
                  <Image src={s.img} alt={s.alt} width={512} height={512} loading="lazy" />
                </div>
              </div>

              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block"
                aria-hidden="true"
              >
                <span className="timeline-node block" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
