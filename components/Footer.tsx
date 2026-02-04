export default function Footer() {
  return (
    <footer className="mt-8 md:mt-12">
      <div className="static">
        <div className="ajrak-strip-png h-7 w-full" aria-hidden="true" />
        <div className="bg-maroon py-6">
          <div className="mx-auto flex max-w-md items-center justify-center gap-8">
            <a
              className="focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft"
              href="tel:03123456789"
              aria-label="Call"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6.6 10.8c1.2 2.3 3.1 4.2 5.4 5.4l1.8-1.8c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1v2.8c0 .6-.4 1-1 1C10.5 20.5 3.5 13.5 3.5 5.9c0-.6.4-1 1-1h2.8c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              className="focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft"
              href="https://wa.me/923123456789"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2a10 10 0 0 0-8.4 15.4L2 22l4.8-1.4A10 10 0 1 0 12 2zm5.6 14.5c-.2.5-1.3 1-1.8 1-.5.1-1.2.2-2-.1-.5-.2-1.1-.4-1.9-.9-3.3-1.9-5.4-4.7-5.6-5-.2-.3-1.3-1.7-1.3-3.2 0-1.5.8-2.2 1.1-2.5.3-.3.7-.4 1-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.5 1.1 2.7.1.2.1.5 0 .8-.1.3-.2.5-.4.8-.2.2-.4.5-.2.8.2.3.9 1.5 1.9 2.4 1.3 1.2 2.3 1.6 2.6 1.8.3.2.6.1.8-.1.2-.2.9-1.1 1.1-1.4.2-.3.5-.2.8-.1.3.1 1.9.9 2.2 1.1.3.1.5.2.6.4.1.2.1.5 0 .9z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              className="focus-ring flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-maroon shadow-soft"
              href="#contact"
              aria-label="Inquiry"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 4h16v10H7l-3 3V4zm4 5h8v2H8V9z" fill="currentColor" />
              </svg>
            </a>
          </div>
          <p className="mt-4 text-center text-[11px] text-ivory/80">© 2026 Sindh Hall. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
