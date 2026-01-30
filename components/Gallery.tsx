import Image from "next/image";
import SectionTitle from "./SectionTitle";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nNDAwJyBoZWlnaHQ9JzI2MCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nNDAwJyBoZWlnaHQ9JzI2MCcgZmlsbD0nI0VFRERDQicgLz48L3N2Zz4=";

const items = [
  { title: "Wedding", image: "/images/wedding.png" },
  { title: "Mehndi", image: "/images/mehndi.png" },
  { title: "Events", image: "/images/events.png" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding py-12 bg-transparent">
      <div className="container-wide">
        <SectionTitle
          title="Our Gallery"
          subtitle="A glimpse into unforgettable celebrations hosted at Sindh Hall."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-xl bg-white p-3 shadow-card">
              <div className="relative h-[180px] overflow-hidden rounded-lg bg-gradient-to-br from-ivory via-amber-50 to-rose-100">
                <Image
                  src={item.image}
                  alt={`${item.title} setup`}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL={blurDataURL}
                />
              </div>
              <div className="mt-3 text-center">
                <p className="font-semibold text-maroon">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            className="focus-ring rounded-full bg-maroon px-6 py-2 text-sm font-semibold text-ivory shadow-soft"
            href="#gallery"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
