import SectionTitle from "./SectionTitle";

const packages = [
  {
    name: "Basic Package",
    price: "Rs. 80,000",
    features: ["300 Guests", "Standard Catering", "Basic Decor"],
  },
  {
    name: "Standard Package",
    price: "Rs. 1,20,000",
    features: ["400 Guests", "Deluxe Catering", "Elegant Decor"],
    popular: true,
  },
  {
    name: "Premium Package",
    price: "Rs. 1,80,000",
    features: ["500 Guests", "Premium Catering", "Luxury Decor"],
  },
];

export default function Packages() {
  return (
    <section id="packages" className="section-padding py-12 bg-transparent">
      <div className="container-wide">
        <SectionTitle
          title="Our Packages"
          subtitle="Choose the perfect celebration experience for your special day."
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {packages.map((item) => (
            <div
              key={item.name}
              className="relative flex h-full flex-col overflow-hidden rounded-xl border border-maroon/20 bg-ivory/70 shadow-card"
            >
              <div className="ajrak-strip-png h-[34px]" aria-hidden="true" />
              
              <div className="flex h-full flex-col px-6 pb-6 pt-5 text-center">
                <h3 className="font-display text-xl text-maroon">{item.name}</h3>
                <div className="mt-2 flex items-center justify-center gap-2 text-gold/70" aria-hidden="true">
                  <span className="h-px w-8 bg-gold/50" />
                  <span className="h-2 w-2 rotate-45 bg-gold" />
                  <span className="h-px w-8 bg-gold/50" />
                </div>

                <ul className="mt-4 space-y-2 text-left text-sm text-ink/80">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-gold">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 h-px w-full bg-gold/40" aria-hidden="true" />

                <p className="mt-4 text-2xl font-semibold text-maroon">{item.price}</p>

                <div className="mt-auto pt-4">
                  <a
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-2 text-xs font-semibold uppercase tracking-wide text-ivory shadow-soft"
                    href="#packages"
                  >
                    View Details
                    <span aria-hidden="true">›</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
