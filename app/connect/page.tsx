import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ConnectButtons } from "@/components/connect-buttons";
import { company } from "@/lib/site-data";
import { siteLogo } from "@/lib/logo";
import { SITE_URL } from "@/lib/site-url";

const pageTitle = "All-Star Custom Construction | Connect With Us";
const pageDescription =
  "The official digital contact hub for All-Star Custom Construction LLC — request a free estimate, see our work, call, text, or email us, serving Orlando and Central Florida.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: `${SITE_URL}/connect` },
  openGraph: {
    title: pageTitle,
    description:
      "Official digital business card and contact hub for All-Star Custom Construction LLC.",
    url: `${SITE_URL}/connect`,
    siteName: company.name,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${siteLogo.src}`,
        width: 1200,
        height: 630,
        alt: `${company.name} logo`,
      },
    ],
  },
};

export default function ConnectPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#0f1623] via-[#111827] to-[#17202f] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#f8f7f4] shadow-[0_28px_90px_-45px_rgba(0,0,0,0.8)]">
          {/* Soft branded accent glows */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#d4a017]/20 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-[#111827]/10 blur-3xl"
            aria-hidden
          />

          <div className="relative z-10 px-5 py-8 sm:px-8 sm:py-10">
            <header className="text-center">
              <div className="mx-auto inline-flex items-center justify-center rounded-[1.75rem] bg-white px-6 py-4 shadow-[0_18px_45px_-28px_rgba(17,24,39,0.6)]">
                <Image
                  src={siteLogo.src}
                  alt={`${company.name} logo`}
                  width={siteLogo.width}
                  height={siteLogo.height}
                  priority
                  className="h-[4.5rem] w-auto object-contain sm:h-20"
                />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#b8860b]">
                Official Digital Contact Hub
              </p>
              <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight text-[#111827] sm:text-4xl">
                {company.name}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#4b5563]">
                Custom concrete, pavers, masonry, pergolas, decks, fences, and
                outdoor living — built to last across Central Florida.
              </p>
              <p className="mt-3 text-sm font-semibold text-[#111827]">
                Serving Orlando &amp; Central Florida
              </p>
            </header>

            <ConnectButtons />
          </div>
        </section>

        <footer className="px-4 py-6 text-center text-xs leading-6 text-white/70">
          <p>
            &copy; {year} {company.name}
          </p>
          <Link
            href="/"
            className="font-semibold text-[#d4a017] underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a017]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
          >
            Visit Full Website
          </Link>
        </footer>
      </div>
    </div>
  );
}
