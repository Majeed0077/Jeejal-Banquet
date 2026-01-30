import SectionTitle from "./SectionTitle";

const testimonials = [
  {
    quote: "A beautiful venue with excellent service!",
    name: "Aisha & Ahmed",
  },
  {
    quote: "Our wedding was perfect. Highly recommended!",
    name: "Farhan & Sana",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding py-12 bg-transparent">
      <div className="container-wide">
        <SectionTitle
          title="Client Testimonials"
          subtitle="Hear from families who celebrated their special moments with us."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-xl border border-gold/30 bg-white px-6 py-6 shadow-soft">
              <div className="mb-3 text-gold" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M7 7h4v6H7l2-6zm6 0h4v6h-4l2-6z" fill="currentColor" />
                </svg>
              </div>
              <p className="text-sm text-ink/80">“{item.quote}”</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-maroon">— {item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
