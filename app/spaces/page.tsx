export default function SpacesPage() {
  const spaces = [
    ["The Grand Hall", "Up to 800 guests", "A spacious setting for grand weddings, receptions and large celebrations."],
    ["The Courtyard", "Up to 300 guests", "An elegant open-air setting for celebrations, ceremonies and memorable evenings."],
    ["The Royal Lounge", "Up to 120 guests", "A refined space for private gatherings, corporate events and intimate occasions."],
  ];

  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="pb-16 pt-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Our Spaces
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
            Find the space
            <br />
            that feels <span className="italic text-[#9b8057]">right.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
            Thoughtfully designed spaces that can transform around your
            celebration.
          </p>
        </section>

        <section className="space-y-6">
          {spaces.map(([title, capacity, description], index) => (
            <article
              key={title}
              className="grid min-h-72 overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-[1fr_1.5fr]"
            >
              <div
                className={`min-h-64 ${
                  index === 0
                    ? "bg-[#c7b398]"
                    : index === 1
                      ? "bg-[#d7c8b3]"
                      : "bg-[#b9a489]"
                }`}
              />

              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs uppercase tracking-[0.3em] text-[#9b8057]">
                  {capacity}
                </p>

                <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                  {title}
                </h2>

                <p className="mt-5 max-w-lg leading-7 text-stone-600">
                  {description}
                </p>

                <a
                  href="/#enquiry"
                  className="mt-7 w-fit text-sm underline underline-offset-8"
                >
                  Enquire about this space →
                </a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}