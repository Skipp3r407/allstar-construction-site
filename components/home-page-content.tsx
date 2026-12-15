import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { GoogleReviewCta } from "@/components/google-review-cta";
import { GalleryGrid } from "@/components/gallery-grid";
import { Reveal, StaggerReveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import type { GalleryItem } from "@/lib/gallery-data";
import { company, coreServices, serviceAreas, testimonials } from "@/lib/site-data";

type HomePageContentProps = {
  trustPoints: string[];
  featuredGallery: GalleryItem[];
};

export function HomePageContent({ trustPoints, featuredGallery }: HomePageContentProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#111827] py-20 text-white sm:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,160,23,0.28),_transparent_42%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
        <div className="animate-float-slow absolute right-8 top-20 hidden h-32 w-32 rounded-full bg-[#d4a017]/15 blur-3xl md:block" />
        <div className="container-main relative">
          <div className="max-w-3xl lg:max-w-4xl">
            <p className="hero-line hero-line-1 text-sm font-semibold uppercase tracking-[0.2em] text-[#d4a017]">
              Serving Central Florida Homeowners
            </p>
            <h1 className="hero-line hero-line-2 mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Outdoor Construction That Elevates Your Property
            </h1>
            <p className="hero-line hero-line-3 mt-5 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
              Pavers, pergolas, concrete, masonry, fire pits, decks, fences, and retaining walls —
              planned and built for Florida weather, done right the first time.
            </p>
            <p className="hero-line hero-line-4 mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-gray-200 sm:text-base">
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-[#d4a017] ring-1 ring-[#d4a017]/30">
                26+ Years Experience
              </span>
              <span className="text-gray-500" aria-hidden>
                •
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">
                12+ Years Serving Central Florida
              </span>
            </p>

            <div className="hero-line hero-line-5 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="btn-primary animate-pulse-soft min-h-[48px] justify-center text-center shadow-lg shadow-[#d4a017]/25"
              >
                Request a Free Quote
              </Link>
              <a
                href={company.phoneLink}
                className="btn-secondary min-h-[48px] justify-center !border-white/80 bg-white/10 !text-white ring-1 ring-white/25 transition-all duration-200 hover:!border-[#d4a017]/60 hover:!bg-[#d4a017]/15 hover:!text-[#d4a017] hover:ring-[#d4a017]/40"
              >
                Call Now
              </a>
            </div>

            <div className="hero-line hero-line-6 mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm font-semibold leading-snug">Site-specific planning for your property</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm font-semibold leading-snug">Clear quotes &amp; steady communication</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-sm font-semibold leading-snug">See our recent projects just below</p>
              </div>
            </div>

            <div className="hero-line hero-line-7 mt-10">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">
                Scroll
                <span className="flex h-7 w-4 items-start justify-center rounded-full border border-gray-300 p-1">
                  <span className="scroll-dot block h-1.5 w-1.5 rounded-full bg-[#d4a017]" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Top photos, right under the hero. Tony's starred job photos (or his newest ones), topped up with examples. */}
      <section className="bg-white section-pad">
        <div className="container-main">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal direction="up">
              <SectionHeading
                eyebrow="Featured Projects"
                title="Craftsmanship You Can See"
                description="A few of our favorite pavers, pergolas, concrete, fire pits, retaining walls, and more across Orlando and Central Florida."
              />
            </Reveal>
            <Reveal direction="up" className="shrink-0">
              <Link href="/gallery" className="btn-secondary">
                View Full Gallery
              </Link>
            </Reveal>
          </div>
          <Reveal direction="up-zoom" className="mt-10">
            <GalleryGrid items={featuredGallery} enableLightbox />
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Our Services"
              title="Concrete, Masonry, and Outdoor Living Solutions"
              description="From strong foundations to polished outdoor entertainment spaces, we deliver custom construction work designed for beauty and function."
              centered
            />
          </Reveal>
          <StaggerReveal
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            alternateSides
            staggerMs={68}
          >
            {coreServices.map((service) => (
              <div key={service.title} className="h-full">
                <ServiceCard title={service.title} summary={service.summary} />
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-main">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="Why Homeowners Choose Us"
              title="Trusted Craftsmanship With a Local Reputation"
              description="We bring a contractor mindset that values precision, transparency, and long-term durability on every project."
            />
          </Reveal>
          <StaggerReveal className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerMs={55}>
            {trustPoints.map((point) => (
              <div key={point} className="h-full">
                <div className="card-premium h-full">
                  <p className="font-semibold text-[#1f2937]">{point}</p>
                </div>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-main grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <div>
              <SectionHeading
                eyebrow="About All-Star"
                title="Custom Exterior Improvements Backed by Real Craftsmanship"
                description="All-Star Custom Construction LLC helps Central Florida homeowners transform underused yards and outdated hardscapes into high-value outdoor spaces. We combine practical planning with skilled installation so your project not only looks great, but lasts."
              />
              <Link href="/about" className="btn-secondary mt-6">
                Learn More About Our Company
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="rounded-2xl bg-gradient-to-br from-[#1f2937] to-[#111827] p-8 text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:ring-2 hover:ring-[#d4a017]/25">
              <h3 className="text-2xl font-bold">Built to Handle Florida Conditions</h3>
              <p className="mt-4 text-gray-200">
                Heat, rain, and heavy use demand smart material choices and proper installation.
                That is why our team focuses on preparation, drainage, structural integrity, and
                finishing details.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-100">
                <li>• Site-specific recommendations, not one-size-fits-all solutions</li>
                <li>• Clean job sites and respectful project management</li>
                <li>• Honest timelines with clear communication from start to finish</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white section-pad">
        <div className="container-main">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Client Reviews"
              title="What Homeowners Say About Working With Our Team"
              description="Local feedback from homeowners who trusted us with custom outdoor improvement projects."
            />
          </Reveal>
          <StaggerReveal className="mt-8 grid gap-5 md:grid-cols-3" staggerMs={80}>
            {testimonials.slice(0, 3).map((item) => (
              <div key={item.name}>
                <TestimonialCard name={item.name} city={item.city} quote={item.quote} />
              </div>
            ))}
          </StaggerReveal>
          <Reveal direction="up" className="mt-8 inline-block">
            <Link href="/testimonials" className="btn-secondary">
              Read More Testimonials
            </Link>
          </Reveal>
        </div>
      </section>

      <Reveal direction="up">
        <GoogleReviewCta />
      </Reveal>

      <section className="bg-white section-pad">
        <div className="container-main grid gap-10 lg:grid-cols-2">
          <Reveal direction="left">
            <div>
              <SectionHeading
                eyebrow="Service Areas"
                title="Proudly Serving Communities Across Central Florida"
                description="We regularly complete projects in Orlando, Kissimmee, Sanford, Winter Park, Altamonte Springs, Clermont, Oviedo, Apopka, Lakeland, and Davenport."
              />
              <p className="mt-4 text-[#4b5563]">
                Do not see your city listed? Reach out anyway. We may still be able to schedule your
                project based on scope and location.
              </p>
              <Link href="/service-areas" className="btn-secondary mt-6">
                Explore Service Areas
              </Link>
            </div>
          </Reveal>
          <StaggerReveal
            className="grid gap-3 sm:grid-cols-2"
            alternateSides
            staggerMs={42}
          >
            {serviceAreas.map((city) => (
              <div
                key={city}
                className="rounded-lg border border-gray-200 bg-white p-4 text-sm font-semibold text-[#1f2937] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4a017]/50 hover:text-[#d4a017] hover:shadow-md hover:shadow-[#d4a017]/10 motion-reduce:transform-none motion-reduce:hover:translate-y-0"
              >
                {city}, FL
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      <Reveal direction="up">
        <CtaBanner />
      </Reveal>

      <section className="section-pad pt-0">
        <div className="container-main">
          <Reveal direction="up">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <SectionHeading
                eyebrow="Contact"
                title="Start Your Project With a Clear, No-Pressure Estimate"
                description="Call us directly or send project details through our quote request form. We are ready to help you plan the right approach for your property."
              />
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <a href={company.phoneLink} className="card-premium">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#6b7280]">Phone</p>
                  <p className="mt-2 text-lg font-bold text-[#111827]">{company.phone}</p>
                </a>
                <a href={`mailto:${company.email}`} className="card-premium">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#6b7280]">Email</p>
                  <p className="mt-2 text-lg font-bold text-[#111827]">{company.email}</p>
                </a>
                <div className="card-premium">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#6b7280]">Area</p>
                  <p className="mt-2 text-lg font-bold text-[#111827]">{company.location}</p>
                </div>
              </div>
              <Link href="/contact" className="btn-primary mt-6">
                Request a Free Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
