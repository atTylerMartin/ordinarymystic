import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/container";
import { HomeOnly } from "@/components/home-only";
import { WhileOpen } from "@/components/report-2027/while-open";
import { SiteNav } from "@/components/site-nav";
import { TrackedLink } from "@/components/tracked-link";
import { HOME } from "@/lib/content/home";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-[#151326] to-[#213752] backdrop-blur-sm">
      {/* The 2027 report strip. globals.css makes room for it on section jumps. */}
      <HomeOnly>
        <WhileOpen>
          <TrackedLink
            href={HOME.report2027.href}
            event={{ type: "link_tap", label: "home-2027" }}
            data-top-banner=""
            className="block border-b border-[#d8b26e]/50 bg-[#151326] px-4 py-2 text-center text-[13px] leading-snug text-slate-100 hover:bg-[#1a2742] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d8b26e] md:text-sm md:leading-snug"
          >
            {HOME.report2027.line}{" "}
            <span className="whitespace-nowrap font-semibold text-[#d8b26e] underline underline-offset-4">
              {HOME.report2027.cta}
            </span>
          </TrackedLink>
        </WhileOpen>
      </HomeOnly>
      <Container className="flex items-center justify-between gap-3 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/profile-img.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            Ordinary Mystic
          </span>
        </Link>

        <SiteNav />
      </Container>
    </header>
  );
}
