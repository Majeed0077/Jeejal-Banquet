export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="ajrak-strip-tight h-[32px] w-full" aria-hidden="true" />
      <div className="relative h-[56px] bg-ivory">
        <div className="container-wide flex h-full items-center justify-between px-6">
          <nav className="hidden items-center gap-6 text-sm font-semibold text-maroon md:flex" aria-label="Primary">
            <a className="focus-ring underline-offset-4 hover:underline" href="#home">Home</a>
            <a className="focus-ring underline-offset-4 hover:underline" href="#gallery">Gallery</a>
            <a className="focus-ring underline-offset-4 hover:underline" href="#packages">Packages</a>
            <a className="focus-ring underline-offset-4 hover:underline" href="#contact">Contact</a>
          </nav>

          <div className="absolute left-1/2 top-2 -translate-x-1/2">
            <div className="flex h-[44px] items-center rounded-full bg-maroon px-7 shadow-soft">
              <span className="logo-script text-2xl text-ivory">JEEJAL HALL</span>
            </div>
          </div>

          <a
            className="hidden items-center gap-2 text-sm font-semibold text-maroon md:flex"
            href="tel:03123456789"
            aria-label="Call JEEJAL HALL"
          >
            <span>Call: 0312-3456789</span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.6 10.8c1.2 2.3 3.1 4.2 5.4 5.4l1.8-1.8c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1v2.8c0 .6-.4 1-1 1C10.5 20.5 3.5 13.5 3.5 5.9c0-.6.4-1 1-1h2.8c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
                fill="#6B1D2A"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
