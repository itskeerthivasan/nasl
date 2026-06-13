const YOUTUBE_CHANNEL = 'https://www.youtube.com/@Prakash.Natarajan'
// Set this to a YouTube embed URL (https://www.youtube.com/embed/VIDEO_ID) once a video is chosen
const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/_zLtV4bVDI0?rel=0&modestbranding=1'

export function YouTubeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-4 py-1.5 font-inter text-xs font-bold uppercase tracking-widest text-red-600">
            YouTube
          </span>
          <h2 className="mt-4 font-poppins text-3xl font-bold text-near-black md:text-4xl">
            Follow Prakash's Journey —{' '}
            <span className="text-orange">Real Insights from NZ</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-dark-grey md:text-base">
            Prakash shares honest videos about studying, working, and living in New Zealand.
            No sugar-coating — just the truth from someone who made the journey.
          </p>
        </div>

        {/* Video embed / placeholder */}
        <div className="mt-10">
          {YOUTUBE_EMBED_URL ? (
            <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.15)]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="Prakash Natarajan — Study in New Zealand"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            /* Placeholder — replace YOUTUBE_EMBED_URL with https://www.youtube.com/embed/VIDEO_ID */
            <a
              href={YOUTUBE_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-red-200 bg-white shadow-sm transition-colors hover:border-red-400 hover:bg-red-50"
            >
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-100 transition-transform duration-300 group-hover:scale-110">
                  <svg className="h-10 w-10 text-red-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
                <p className="font-poppins text-base font-semibold text-near-black">@Prakash.Natarajan</p>
                <p className="mt-1 text-sm text-mid-grey">Click to visit the channel · Featured video coming soon</p>
              </div>
            </a>
          )}
        </div>

        {/* Subscribe CTA */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-red-700 hover:shadow-lg"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </section>
  )
}
