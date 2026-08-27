"use client"
import { FormEvent, useState } from "react";
const navItems = [
  ["Venue", "/venue"],
  ["Events", "/events"],
  ["Spaces", "/spaces"],
  ["Gallery", "/gallery"],
  ["Services", "/services"],
  ["Stories", "/stories"],
["Contact", "/contact"],
];
export default function Home() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          eventType: formData.get("eventType"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setStatus("Thank you. Your enquiry has been received.");
      form.reset();
    } catch {
      setStatus("Unable to submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }		
  return (
    <main className="min-h-screen bg-[#f6f2eb] text-[#201d19]">
      {/* Navigation */}
      <header className="absolute left-0 right-0 top-0 z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
          <a
            href="#"
            className="font-serif text-2xl tracking-wide"
          >
            Aurelia
            <span className="ml-1 text-[#9b8057]">Palace</span>
          </a>

          <div className="flex items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-stone-600 transition hover:text-[#9b8057]"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="/contact"
            className="rounded-full bg-[#201d19] px-6 py-3 text-sm text-white transition hover:bg-[#3d3730]"
          >
            Enquire
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/images/hero.jpg')" }}
  />
  <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/50 to-transparent" />
</div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pt-28 lg:grid-cols-2 lg:px-10">
          <div className="flex flex-col justify-center">
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#201d19]">
              A destination for unforgettable occasions
            </p>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
              Moments made
              <br />
              <span className="italic text-[#9b8057]">magnificent.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-stone-600 sm:text-lg">
              A refined celebration destination where grand spaces,
              thoughtful hospitality and timeless elegance come together.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#enquiry"
                className="rounded-full bg-[#201d19] px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#3d3730]"
              >
                Plan Your Celebration
              </a>

              <a
                href="#spaces"
                className="rounded-full border border-stone-400 px-8 py-4 text-sm font-medium transition hover:bg-white"
              >
                Discover the Palace
              </a>
            </div>
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <div className="relative h-[560px] w-[430px] overflow-hidden rounded-[220px_220px_24px_24px] bg-[#cbb99e] shadow-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.45),transparent_45%,rgba(60,45,30,.18))]" />

              <div className="absolute bottom-10 left-10 right-10 rounded-2xl border border-white/40 bg-white/20 p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.3em] text-white/80">
                  Bengaluru
                </p>
                <p className="mt-2 font-serif text-2xl text-white">
                  Your celebration begins here.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-stone-400 md:block">
          Scroll to explore
        </div>
      </section>

      {/* Introduction */}
      <section
        id="venue"
        className="mx-auto max-w-5xl px-6 py-28 text-center lg:py-36"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
          The Aurelia experience
        </p>

        <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
          More than a venue.
          <br />
          <span className="italic text-stone-500">
            A setting for your story.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-stone-600">
          From intimate gatherings to grand celebrations, every detail at
          Aurelia Palace is designed to make your occasion feel effortless,
          elegant and entirely yours.
        </p>
      </section>

      {/* Spaces preview */}
      <section id="spaces" className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
                Spaces
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
                Find your perfect setting
              </h2>
            </div>

            <a
              href="#enquiry"
              className="hidden text-sm text-stone-500 underline underline-offset-8 md:block"
            >
              Enquire about a space
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["The Grand Hall", "Weddings · Receptions"],
              ["The Courtyard", "Celebrations · Gatherings"],
              ["The Royal Lounge", "Private · Corporate"],
            ].map(([title, subtitle], index) => (
              <article
                key={title}
                className={`group relative overflow-hidden rounded-3xl ${
                  index === 0 ? "md:h-[520px]" : "md:h-[420px]"
                } h-[380px] bg-[#d7c8b3] p-7`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,24,18,.65),transparent_60%)]" />

                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                    {subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl">{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="bg-[#201d19] px-6 py-28 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8aa7a]">
            Celebrate beautifully
          </p>

          <div className="mt-5 grid gap-12 lg:grid-cols-2">
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Every occasion
              <br />
              deserves its moment.
            </h2>

            <div className="space-y-6 text-stone-300">
              <p className="text-lg leading-8">
                Weddings, receptions, milestone celebrations, corporate
                evenings and private gatherings — our spaces adapt to the
                occasion you imagine.
              </p>

              <a
                href="#enquiry"
                className="inline-block border-b border-[#c8aa7a] pb-2 text-sm text-white"
              >
                Start planning →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 shadow-sm sm:p-12">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b8057]">
            Begin your celebration
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
            Tell us what you're planning.
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-stone-600">
            Share a few details and our team can help you find the right
            space and experience.
          </p>

       <form
  onSubmit={handleSubmit}
  className="mt-10 grid gap-5 sm:grid-cols-2"
>
            <input
              className="rounded-xl border border-stone-200 bg-[#faf9f7] px-5 py-4 outline-none transition focus:border-[#9b8057]"
              placeholder="Your name"
              name="name"
            />

            <input
              className="rounded-xl border border-stone-200 bg-[#faf9f7] px-5 py-4 outline-none transition focus:border-[#9b8057]"
              placeholder="Email address"
              name="email"
              type="email"
            />

            <input
              className="rounded-xl border border-stone-200 bg-[#faf9f7] px-5 py-4 outline-none transition focus:border-[#9b8057]"
              placeholder="Phone number"
              name="phone"
            />

            <select
              className="rounded-xl border border-stone-200 bg-[#faf9f7] px-5 py-4 outline-none transition focus:border-[#9b8057]"
              name="eventType"
              defaultValue=""
            >
              <option value="" disabled>
                Event type
              </option>
              <option>Wedding</option>
              <option>Reception</option>
              <option>Corporate Event</option>
              <option>Private Celebration</option>
            </select>

            <textarea
              className="min-h-32 rounded-xl border border-stone-200 bg-[#faf9f7] px-5 py-4 outline-none transition focus:border-[#9b8057] sm:col-span-2"
              placeholder="Tell us about your event..."
              name="message"
            />

            <button
              type="submit"
              className="rounded-full bg-[#201d19] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#3d3730] sm:col-span-2"
            >
              {loading ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
{status && (
  <p className="mt-5 text-sm text-stone-600">
    {status}
  </p>
)}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-stone-500 sm:flex-row">
          <p>© 2026 Aurelia Palace</p>
          <p>Bengaluru · Karnataka</p>
        </div>
      </footer>
    </main>
  );
}