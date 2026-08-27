const stories = [
  {
    title: "A Celebration to Remember",
    category: "Weddings",
    text: "A beautifully planned celebration where every detail came together to create an unforgettable day.",
  },
  {
    title: "An Evening of Elegance",
    category: "Receptions",
    text: "From the first arrival to the final toast, a memorable evening surrounded by friends and family.",
  },
  {
    title: "Ideas Into Experiences",
    category: "Corporate",
    text: "A sophisticated gathering designed to bring people together and turn an occasion into an experience.",
  },
];

export default function StoriesPage() {
  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="pb-16 pt-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Stories
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
            Moments become
            <br />
            <span className="italic text-[#9b8057]">memories.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-stone-600">
            Every celebration has a story. Here are a few of the moments
            created at Aurelia Palace.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {stories.map((story, index) => (
            <article
              key={story.title}
              className="overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              <div
                className={`h-72 ${
                  index === 0
                    ? "bg-[#c7b398]"
                    : index === 1
                      ? "bg-[#d7c8b3]"
                      : "bg-[#b9a489]"
                }`}
              />

              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.25em] text-[#9b8057]">
                  {story.category}
                </p>

                <h2 className="mt-4 font-serif text-3xl">
                  {story.title}
                </h2>

                <p className="mt-4 leading-7 text-stone-600">
                  {story.text}
                </p>

                <a
                  href="/#enquiry"
                  className="mt-7 inline-block text-sm underline underline-offset-8"
                >
                  Create your story →
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="my-20 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Your story could be next
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl sm:text-5xl">
            Let's make your celebration unforgettable.
          </h2>

          <a
            href="/#enquiry"
            className="mt-8 inline-block rounded-full bg-[#201d19] px-8 py-4 text-sm text-white"
          >
            Plan Your Event
          </a>
        </section>
      </div>
    </main>
  );
}