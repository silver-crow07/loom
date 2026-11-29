import Link from "next/link";
import CategoryTile from "@/components/ui/CategoryTile";

/**
 * Category bento grid — index.html lines 142–155 + the `home-bento`
 * initPage block (categories[0] large, [1..3] supporting, [4] wide).
 */
export default function CategoryGrid({ categories }) {
  const spans = [
    "md:col-span-8 h-[380px] md:h-[560px]",
    "md:col-span-4 h-[380px] md:h-[268px]",
    "md:col-span-4 h-[380px] md:h-[268px]",
    "md:col-span-4 h-[380px] md:h-[268px]",
    "md:col-span-12 h-[300px] md:h-[380px]",
  ];

  const tiles = [];
  if (categories[0]) tiles.push({ cat: categories[0], i: 0 });
  categories.slice(1, 4).forEach((c, i) => tiles.push({ cat: c, i: i + 1 }));
  if (categories[4]) tiles.push({ cat: categories[4], i: 4 });

  return (
    <section
      className="py-section-gap px-margin-mobile md:px-margin-desktop bg-background"
      id="collections"
    >
      <div className="max-w-container-max mx-auto">
        <div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          data-reveal
        >
          <div>
            <span className="kicker block mb-6">03 — The Collections</span>
            <h2 className="display-lg">
              Curated <em>Weaves</em>
            </h2>
          </div>
          <Link className="link-sweep" href="/collections#categories">
            See All Categories
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
        <div id="home-bento" className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {tiles.map(({ cat, i }) => (
            <CategoryTile key={cat.id} category={cat} index={i} className={spans[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
