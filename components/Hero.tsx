import Image from "next/image";
import { HeroCorner } from "./ornaments/HeroCorner";
import { HeroCornerRight } from "./ornaments/HeroCornerRight";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nNjAwJyBoZWlnaHQ9JzM2MCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nNjAwJyBoZWlnaHQ9JzM2MCcgZmlsbD0nI0VFRERDQicgLz48L3N2Zz4=";

export default function Hero() {
  return (
    <section id="home" className="section-padding pt-4">
      <div className="container-wide">
        <div className="relative h-[240px] overflow-hidden rounded-2xl border border-maroon/15 shadow-soft md:h-[360px]">
          <HeroCorner className="absolute left-3 top-3 hidden w-[180px] drop-shadow-sm md:block" />
          <HeroCornerRight className="absolute right-3 top-3 hidden w-[180px] drop-shadow-sm md:block" />

          <Image
            src="/images/hero.png"
            alt="Jeejal Hall interior"
            fill
            className="object-cover"
            priority
            placeholder="blur"
            blurDataURL={blurDataURL}
          />
          <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

          <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
            <div className="max-w-[720px] rounded-xl bg-white/75 px-6 py-6 shadow-lg backdrop-blur-md sm:px-8 sm:py-8">
              <h1 className="font-display text-2xl text-maroon sm:text-3xl md:text-5xl">
                Welcome to Sindh’s Premier Wedding & Event Venue
              </h1>
              <p className="mt-2 text-xs text-ink/80 sm:text-sm">
                Celebrate timeless Sindhi traditions with elegant décor, spacious halls, and warm hospitality.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  className="focus-ring rounded-full bg-maroon px-6 py-2 text-sm font-semibold text-ivory shadow-soft"
                  href="#contact"
                >
                  Book Now
                </a>
                <a
                  className="focus-ring rounded-full bg-green px-6 py-2 text-sm font-semibold text-ivory shadow-soft"
                  href="https://wa.me/923123456789"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open WhatsApp inquiry"
                >
                  WhatsApp Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
