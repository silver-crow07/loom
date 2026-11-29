import Link from "next/link";
import PageHydrated from "@/components/layout/PageHydrated";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you were looking for is not part of the Loom Rugs archive.",
};

export default function NotFound() {
  return (
    <div className="text-body-md selection:bg-secondary-container selection:text-on-secondary-container">
      <PageHydrated />
      <main id="main" className="pt-32 pb-section-gap">
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="max-w-2xl" data-reveal>
            <span className="kicker block mb-6">404 — Not in the archive</span>
            <h1 className="display-xl mb-8">
              This thread <em>ends here</em>
            </h1>
            <div className="rule mb-8" />
            <p className="lede mb-10">
              The piece or page you were looking for is no longer part of the collection —
              but the full archive awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link className="btn btn--solid" href="/collections">
                View Collections
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <Link className="btn btn--ghost" href="/">
                Return Home
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
