import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getAllGalleryItems, getGalleryCategories } from "@/lib/gallery-data";

/** Re-check for newly published job photos every 5 minutes. */
export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  title: "Project Gallery: Pavers, Pergolas & Concrete",
  description:
    "Pavers, concrete, masonry, pergolas, fire pits, decks, fences and retaining walls: the outdoor construction work All-Star Custom Construction does across Central Florida.",
};

export default async function GalleryPage() {
  const items = await getAllGalleryItems();
  const categories = getGalleryCategories(items);
  return (
    <>
      <PageHero
        title="Outdoor Projects We Build"
        description="From concrete and pavers to pergolas, decks, and fire pits, see the kinds of outdoor construction we build for Orlando-area homeowners and surrounding communities."
      />

      <section className="section-pad">
        <div className="container-main">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Built to Last"
              title="What We Build, by Service"
              description="Filter by service to see the hardscape, structural, and outdoor living work we do throughout Central Florida. Our newest jobs come first; photos marked Example show the type of work."
            />
          </Reveal>
          <div className="mt-8">
            <GalleryGrid
              items={items}
              categories={categories}
              enableFilters
              enableLightbox
              enableStagger
            />
          </div>
        </div>
      </section>

      <Reveal direction="up">
        <CtaBanner
          title="Ready to Start Your Project?"
          subtitle="Request a free quote or call now to plan your concrete, paver, masonry, pergola, deck, fence, or retaining wall project in Central Florida."
        />
      </Reveal>
    </>
  );
}
