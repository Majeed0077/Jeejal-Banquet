const items = [
  {
    title: "Capacity",
    detail: "500+ Guests",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20h16v-2H4v2zm1-4h14l-1-7H6l-1 7zM7 6h10v2H7V6z" fill="#6B1D2A" />
      </svg>
    ),
  },
  {
    title: "Location",
    detail: "Town, Sindh",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" fill="#6B1D2A" />
      </svg>
    ),
  },
  {
    title: "Catering",
    detail: "Available",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 2h2v8a3 3 0 0 1-6 0V2h2v8a1 1 0 0 0 2 0V2zm8 0h2v6a3 3 0 1 1-6 0V2h2v6a1 1 0 1 0 2 0V2zm5 0h2v9a4 4 0 0 1-4 4h-1v7h-2v-7h-1a4 4 0 0 1-4-4v-1h10v1a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V2z" fill="#6B1D2A" />
      </svg>
    ),
  },
  {
    title: "Parking",
    detail: "Free",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 3h9a5 5 0 0 1 0 10H8v8H5V3zm3 3v4h6a2 2 0 1 0 0-4H8z" fill="#6B1D2A" />
      </svg>
    ),
  },
];

export default function InfoBar() {
  return (
    <section className="section-padding">
      <div className="container-wide mt-6 rounded-xl bg-white/90 px-6 py-4 shadow-soft">
        <div className="grid gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div key={item.title} className="relative flex items-center justify-center gap-3">
              <div className="rounded-full bg-ivory p-2 shadow-soft" aria-hidden="true">
                {item.icon}
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">{item.title}</p>
                <p className="text-sm font-semibold text-maroon">{item.detail}</p>
              </div>
              {index < items.length - 1 && (
                <span className="absolute right-0 hidden h-8 w-px bg-gold/40 lg:block" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
