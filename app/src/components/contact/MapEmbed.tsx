export function MapEmbed() {
  return (
    <section className="bg-surface-light">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <h3 className="mb-4 font-poppins text-lg font-bold text-near-black">Our Location</h3>
        <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
          <iframe
            title="NASL office — 6C Kaweka Street, New Lynn, Auckland"
            src="https://maps.google.com/maps?q=6C+Kaweka+Street,+New+Lynn,+Auckland+0600,+New+Zealand&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-3 text-xs text-mid-grey">
          6C Kaweka Street, New Lynn, Auckland 0600, New Zealand
        </p>
      </div>
    </section>
  )
}
