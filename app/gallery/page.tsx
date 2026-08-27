export default function GalleryPage() {
  const images = [
    "The Grand Hall",
    "The Courtyard",
    "Wedding Celebrations",
    "Evening Reception",
    "Royal Lounge",
    "Aurelia Evenings",
  ];

  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="pb-16 pt-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Gallery
          </p>

          <h1 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-8xl">
            Moments worth
            <br />
            <span className="italic text-[#9b8057]">remembering.</span>
          </h1>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((title, index) => (
            <div
              key={title}
              className={`group relative overflow-hidden rounded-3xl ${
                index % 3 === 0 ? "h-[520px]" : "h-[400px]"
              } bg-[#cbb99e]`}
            >
              <div
                className={`absolute inset-0 ${
                  index % 3 === 0
                    ? "bg-[#b9a489]"
                    : index % 3 === 1
                      ? "bg-[#d7c8b3]"
                      : "bg-[#c4ae91]"
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                  Aurelia Palace
                </p>
                <h2 className="mt-2 font-serif text-2xl text-white">
                  {title}
                </h2>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}