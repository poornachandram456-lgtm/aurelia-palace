export default function EventsPage() {
  const events = [
    ["Weddings", "Grand celebrations filled with elegance, warmth and unforgettable moments."],
    ["Receptions", "Beautiful evenings designed around your people, your style and your story."],
    ["Corporate Events", "Sophisticated spaces for conferences, launches, meetings and celebrations."],
    ["Private Celebrations", "Birthdays, anniversaries and milestones made truly memorable."],
  ];

  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="pb-20 pt-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Events
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
            Every occasion deserves
            <br />
            its <span className="italic text-[#9b8057]">moment.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
            From intimate gatherings to grand celebrations, Aurelia Palace
            gives every occasion the setting it deserves.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          {events.map(([title, description], index) => (
            <article
              key={title}
              className="min-h-80 rounded-3xl bg-white p-8 shadow-sm sm:p-10"
            >
              <p className="text-sm text-[#9b8057]">
                0{index + 1}
              </p>

              <h2 className="mt-16 font-serif text-4xl">
                {title}
              </h2>

              <p className="mt-4 max-w-md leading-7 text-stone-600">
                {description}
              </p>

              <a
                href="/#enquiry"
                className="mt-8 inline-block text-sm underline underline-offset-8"
              >
                Plan this event →
              </a>
            </article>
          ))}
        </section>

        <section className="my-20 rounded-3xl bg-[#201d19] p-10 text-white sm:p-16">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8aa7a]">
            Your occasion
          </p>

          <h2 className="mt-4 max-w-2xl font-serif text-4xl sm:text-5xl">
            Tell us what you're celebrating.
          </h2>

          <a
            href="/#enquiry"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-sm font-medium text-[#201d19]"
          >
            Make an Enquiry
          </a>
        </section>
      </div>
    </main>
  );
}