import Image from "next/image";

const PRINCIPLES = [
  {
    n: "I",
    title: "Structural Integrity",
    text: "Every loom is calibrated to exacting standards, allowing a density of knots that ensures generational durability.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiIhy6tM0Ha-n2GLLroFdgfNvPCBFw5i-1iWTiCH9N_IHEMKEI6LtPHIKG62QCRjAXU49l6BDpO_P_NItgHW6wEshz4lgWwtBpO11fGs00xxuPGpovLH5SIfDeUQyrnQHocG6Qol9p6J9zQnaj_g5-zj_5Nd20eUyS4bbnKwtB6GLnLs6bBsKjpg3lO4W7aq0xwYM5XCWKQLZ8Z1j6SMxrohdaEqNY-dYfKpaBtF_7xEMtrGgsbCHdnbljX1nfOrvRpBi1mJO-YvsU",
    alt: "Hand-knotted wool weave detail",
    delay: null,
    offset: "",
  },
  {
    n: "II",
    title: "Material Provenance",
    text: "Only the finest highland wool and mulberry silk, dyed with organic pigments for vibrance that outlives fashion.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnjDz2fqqTZiF2j8CJtxZ4chK97MJIDAPiqAEhVMKHGUVCq3d06TPIPGVTcSy0t6pFaPMQ97WtRkSuoII3AdKHwZSA8utMjTYjwgRFcu70YjphbXcz-F-2gLLltK9SdiD3ZpKVizmqSVvXcGxrpBJDYV5E9oPwDARfBauWy4QYuqUfnppqFIEndScKGQ5iZ4y9O3jCXmfnRFAM21fGzc1U2mKJVGCo4AdQomOTlLikoYj-vleER45aK9crIL7oj7LqS3Ao3uUsLpmc",
    alt: "Silk and wool yarn in ombré blues",
    delay: "150ms",
    offset: "md:mt-16",
  },
  {
    n: "III",
    title: "Bespoke Curation",
    text: "Our designers work directly with you to translate personal narratives into woven masterpieces for any space.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEkAkXhz5D2IPvwSVJLIPgWmFLk2cJNE86SQ5ikfNu_KQPk4usqOAnj9BZ4s2BXQ2bBgfH9k2JrlldYkI3V_GG2f687khuG4lAKvvjv7P_Jw5cS8h7qpp1jxEDGIErCW-5tKqrh3utElbxqPyMiK3hSbsgDSkPlVHw3W3rMVZ-m-i25Y8pnewrruxVINj3WYfOoBZwBtZKzdn1pfAXqCF4jgtcBdzcslH_TCNqqtUqR2ay8NPcY9r2cM2IC-f1BXSzAqYIlp57Xt65",
    alt: "Hand-knotted rug styled in a modern interior",
    delay: "300ms",
    offset: "md:mt-32",
  },
];

/** Handloom Excellence — three principles, index.html lines 98–139. */
export default function HandloomExcellence() {
  return (
    <section className="py-section-gap bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid md:grid-cols-12 gap-gutter mb-20 items-end">
          <div className="md:col-span-7" data-reveal>
            <span className="kicker block mb-6">02 — Specialisation</span>
            <h2 className="display-lg">
              Handloom <em>Excellence</em>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9" data-reveal style={{ "--d": "150ms" }}>
            <p className="body-copy">
              Three principles govern every piece that leaves our ateliers — structure,
              provenance and curation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-gutter">
          {PRINCIPLES.map((p) => (
            <article
              key={p.n}
              className={"group " + p.offset}
              data-reveal
              style={p.delay ? { "--d": p.delay } : undefined}
            >
              <div className="media media--zoom media--veil aspect-[4/5] mb-8">
                <Image
                  className="mono"
                  src={p.img}
                  alt={p.alt}
                  width={512}
                  height={512}
                  loading="lazy"
                />
              </div>
              <span className="kicker block mb-4">{p.n}</span>
              <h3 className="display-sm mb-4">{p.title}</h3>
              <p className="body-copy">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
