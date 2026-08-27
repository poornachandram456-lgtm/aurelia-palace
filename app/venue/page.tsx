export default function VenuePage() {
  return (
    <main className="min-h-screen bg-[#f6f2eb] text-[#201d19]">
      <section className="px-6 pb-20 pt-32 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <a
            href="/"
            className="text-sm text-stone-500 hover:text-[#9b8057]"
          >
            ← Back to Aurelia Palace
          </a>

          <div className="mt-16 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
              The Venue
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
              A setting worthy
              <br />
              of your <span className="italic text-[#9b8057]">story.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
              Aurelia Palace brings elegant architecture, versatile spaces
              and thoughtful hospitality together under one roof.
            </p>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-3">
            <div className="h-96 rounded-3xl bg-[#d5c3aa] p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-stone-600">
                01
              </p>
              <h2 className="mt-6 font-serif text-3xl">
                Grand Architecture
              </h2>
              <p className="mt-4 leading-7 text-stone-600">
                Elegant surroundings designed to make every arrival and
                celebration memorable.
              </p>
            </div>

            <div className="h-96 rounded-3xl bg-[#c8b49a] p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-stone-600">
                02
              </p>
              <h2 className="mt-6 font-serif text-3xl">
                Flexible Spaces
              </h2>
              <p className="mt-4 leading-7 text-stone-600">
                Spaces that adapt effortlessly from intimate gatherings to
                grand celebrations.
              </p>
            </div>

            <div className="h-96 rounded-3xl bg-[#b9a489] p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-stone-600">
                03
              </p>
              <h2 className="mt-6 font-serif text-3xl">
                Thoughtful Hospitality
              </h2>
              <p className="mt-4 leading-7 text-stone-600">
                A dedicated experience focused on making your event feel
                effortless from beginning to end.
              </p>
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-[#201d19] px-8 py-16 text-white sm:px-12">
            <p className="text-xs uppercase tracking-[0.35em] text-[#c8aa7a]">
              Plan your visit
            </p>

            <h2 className="mt-4 max-w-3xl font-serif text-4xl sm:text-5xl">
              Come discover a place made for extraordinary occasions.
            </h2>

            <a
              href="/#enquiry"
              className="mt-8 inline-block rounded-full bg-white px-7 py-4 text-sm font-medium text-[#201d19]"
            >
              Make an Enquiry
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}