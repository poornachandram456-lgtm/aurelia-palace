export default function ServicesPage() {
  const services = [
    ["Event Planning", "From the first conversation to the final guest, our team helps bring your vision together."],
    ["Catering", "Thoughtfully curated menus and dining experiences designed around your celebration."],
    ["Décor & Styling", "Create an atmosphere that reflects your personality, occasion and sense of style."],
    ["Hospitality", "A dedicated team focused on making every guest feel welcomed and cared for."],
    ["Audio & Visual", "Reliable event technology for presentations, entertainment, speeches and celebrations."],
    ["Guest Experience", "Thoughtful details that turn a beautiful venue into an unforgettable experience."],
  ];

  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="pb-16 pt-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Services
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
            Everything you need
            <br />
            for a <span className="italic text-[#9b8057]">beautiful day.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
            From planning to hospitality, our services are designed to make
            your celebration feel effortless.
          </p>
        </section>

        <section className="grid gap-px overflow-hidden rounded-3xl bg-stone-300 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, description], index) => (
            <article
              key={title}
              className="min-h-72 bg-white p-8 transition hover:bg-[#faf7f1] sm:p-10"
            >
              <p className="text-sm text-[#9b8057]">
                0{index + 1}
              </p>

              <h2 className="mt-16 font-serif text-3xl">
                {title}
              </h2>

              <p className="mt-4 leading-7 text-stone-600">
                {description}
              </p>
            </article>
          ))}
        </section>

        <section className="my-20 rounded-3xl bg-[#201d19] p-10 text-white sm:p-16">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8aa7a]">
            Let's create something memorable
          </p>

          <h2 className="mt-4 max-w-3xl font-serif text-4xl sm:text-5xl">
            Your occasion. Your vision. Our experience.
          </h2>

          <a
            href="/#enquiry"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-sm font-medium text-[#201d19]"
          >
            Start Planning
          </a>
        </section>
      </div>
    </main>
  );
}