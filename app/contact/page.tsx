export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f6f2eb] px-6 py-12 text-[#201d19] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="text-sm text-stone-500">
          ← Back to Aurelia Palace
        </a>

        <section className="grid gap-16 pb-20 pt-24 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
              Contact
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl lg:text-8xl">
              Let's plan
              <br />
              something <span className="italic text-[#9b8057]">beautiful.</span>
            </h1>
          </div>

          <p className="max-w-xl text-lg leading-8 text-stone-600">
            Have an event in mind? Tell us what you're planning and our team
            will help you find the right space and experience.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8057]">
              Visit
            </p>
            <h2 className="mt-5 font-serif text-2xl">Aurelia Palace</h2>
            <p className="mt-3 leading-7 text-stone-600">
              Bengaluru, Karnataka
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8057]">
              Email
            </p>
            <h2 className="mt-5 font-serif text-2xl">Write to us</h2>
            <p className="mt-3 leading-7 text-stone-600">
              hello@aureliapalace.com
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9b8057]">
              Enquiries
            </p>
            <h2 className="mt-5 font-serif text-2xl">Let's talk</h2>
            <p className="mt-3 leading-7 text-stone-600">
              Event planning & venue enquiries
            </p>
          </div>
        </section>

        <section className="my-20 rounded-3xl bg-[#201d19] p-10 text-white sm:p-16">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8aa7a]">
            Ready when you are
          </p>

          <h2 className="mt-4 max-w-3xl font-serif text-4xl sm:text-5xl">
            Start planning your celebration today.
          </h2>

          <a
            href="/#enquiry"
            className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-sm font-medium text-[#201d19]"
          >
            Send an Enquiry
          </a>
        </section>
      </div>
    </main>
  );
}