/**
 * Pure-CSS 3D hardcover book mockup. No external image assets are used —
 * the cover, spine, and pages are all styled divs with a perspective transform.
 */
export default function BookCover() {
  return (
    <div className="[perspective:1600px]">
      <div className="group relative mx-auto w-[240px] transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateY(-22deg)_rotateX(6deg)] hover:[transform:rotateY(-12deg)_rotateX(3deg)] sm:w-[300px]">
        {/* Page block (right edge) */}
        <div className="absolute right-[-14px] top-[2%] h-[96%] w-[16px] rounded-r-sm bg-gradient-to-r from-slate-200 to-slate-400 [transform:rotateY(90deg)_translateZ(8px)]" />

        {/* Front cover */}
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-r-md rounded-l-sm bg-gradient-to-br from-ink-800 via-ink-900 to-black shadow-book ring-1 ring-white/10">
          {/* Spine highlight */}
          <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/60 to-transparent" />
          {/* Accent glow */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />

          <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-400">
                The Definitive Guide
              </p>
              <div className="mt-6 h-px w-12 bg-gold-400/70" />
              <h3 className="mt-6 font-serif text-3xl font-semibold leading-[1.05] text-white sm:text-4xl">
                The
                <br />
                AI-Native
                <br />
                CMO
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-white/60 sm:text-sm">
                A Guide for Marketing Leaders in the Post-AI World
              </p>
            </div>

            <div>
              <div className="h-px w-full bg-white/10" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/50">
                Al Sefati
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
