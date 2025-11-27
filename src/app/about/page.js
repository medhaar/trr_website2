// src/app/about/page.js

export const metadata = {
  title: "About – The Rupee Review",
  description:
    "Meet the founders of The Rupee Review and see how we cut through the market noise for Indian professionals.",
};

export default function AboutPage() {
  const WHATSAPP_CHANNEL =
    "https://whatsapp.com/channel/0029Vb6CqWN6LwHbc5zcyK3h";

  return (
    <main className="min-h-screen bg-pink-50 text-gray-900">
      {/* HERO */}
      <section id="about" className="px-4 bg-white">
        <div className="mx-auto max-w-6xl py-12 md:py-16 grid gap-10 md:grid-cols-[1.4fr,1fr] items-center">
          {/* Left: copy */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-pink-700">
              About The Rupee Review
            </p>
            <h1 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Two full-time traders, one simple mission:
              <span className="block text-pink-700">
                make finance feel less scary.
              </span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-700">
              We’re building a calm corner of the internet where Indian
              working professionals can learn about investing without noise, hype, or
              “get rich quick” drama.
            </p>

            {/* <div className="mt-5 flex flex-wrap gap-3 text-xs md:text-sm">
              <span className="rounded-full bg-pink-100 text-pink-800 px-3 py-1 border border-pink-200">
                Built in India, for India 🇮🇳
              </span>
              <span className="rounded-full bg-pink-100 text-pink-800 px-3 py-1 border border-pink-200">
                No stock tips. Ever.
              </span>
              <span className="rounded-full bg-pink-100 text-pink-800 px-3 py-1 border border-pink-200">
                Morning Bulletins · Deep Dives · Micro-courses
              </span>
            </div> */}
          </div>

          {/* Right: side-by-side photos */}
          <div className="relative max-w-3xl mx-auto grid gap-20 md:grid-cols-2">
            <div className="rounded-3xl overflow-hidden bg-pink-100 border-pink-200 shadow-sm border">
              <img
                src="/images/about/medha-arnal.jpg"
                alt="CA Medha Arnal"
                className="w-full h-64 md:h-80 object-cover"
                loading="lazy"
              />
              <div className="px-6 py-4 space-y-2">
                <p className="text-lg font-bold text-pink-800">
                  CA Medha Arnal
                </p>
                <p className="text-xs text-gray-600">
                  Chartered Accountant · Lawyer · Trader · Co-founder
                </p>
                {/* <span className="text-[15px] px-3 py-1 whitespace-nowrap rounded-full bg-pink-50 border border-pink-200 text-pink-700">
                  Co-founder
                </span> */}
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden bg-pink-100 border-pink-200 shadow-sm border">
              <img
                src="/images/about/rudra-rai.jpg"
                alt="Rudra Rai"
                className="w-full h-64 md:h-80 object-cover"
                loading="lazy"
              />
              <div className="px-6 py-4 space-y-2">
                <p className="text-lg font-bold text-pink-800">
                  Rudra Rai
                </p>
                <p className="text-xs text-gray-600">
                  Lawyer · Trader · Co-founder
                </p>
                {/* <span className="text-[13px] px-3 py-1 whitespace-nowrap rounded-full bg-pink-50 border border-pink-200 text-pink-700">
                  Co-founder
                </span> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO – CARDS */}
      <section className="px-4 bg-pink-50">
        <div className="mx-auto max-w-6xl py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                What we do, in plain language
              </h2>
              <p className="mt-2 text-gray-700 max-w-xl">
                We read the noisy stuff so you don’t have to, and send you what
                actually matters in a format your brain can handle on a busy day.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl bg-white border-pink-200 border p-5 flex flex-col gap-2">
              <span className="text-2xl">🌅</span>
              <h3 className="text-lg font-semibold text-pink-800">
                Morning Bulletin
              </h3>
              <p className="text-sm text-gray-700">
                A quick, calm brief before work. No drama, no overload. Just
                “here’s what you should know today.”
              </p>
            </div>

            <div className="rounded-2xl bg-white border-pink-200 border p-5 flex flex-col gap-2">
              <span className="text-2xl">📘</span>
              <h3 className="text-lg font-semibold text-pink-800">
                Deep Dives
              </h3>
              <p className="text-sm text-gray-700">
                In-depth explorations of what's currently hot in the 
                markets and finance world.
              </p>
            </div>

            <div className="rounded-2xl bg-white border-pink-200 border p-5 flex flex-col gap-2">
              <span className="text-2xl">🎓</span>
              <h3 className="text-lg font-semibold text-pink-800">
                Micro-courses
              </h3>
              <p className="text-sm text-gray-700">
                Bite-sized lessons to help you master financial concepts at your
                own pace, one step at a time.
              </p>
            </div>

            <div className="rounded-2xl bg-white border-pink-200 border p-5 flex flex-col gap-2">
              <span className="text-2xl">🌇</span>
              <h3 className="text-lg font-semibold text-pink-800">
                Market Round-Up
              </h3>
              <p className="text-sm text-gray-700">
                End-of-day highlights so you don’t have to scroll 10 apps to
                piece the story together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SHORT STORY STRIP */}
      <section className="px-4 bg-white border-t border-pink-100">
        <div className="mx-auto max-w-6xl py-12 md:py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center">
            How this all started
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-700 text-center max-w-2xl mx-auto">
            The short version: we were tired of noise, tired of paywalls, and
            tired of seeing smart people feel stupid about money.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-pink-50 border-pink-200 border p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-pink-700">
                Step 1
              </p>
              <h3 className="mt-2 text-l font-semibold">
                Drowning in “hot tips”
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                Every chat, channel, and group screamed the same thing:
                signals, tips, “inside” info. None of it built real literacy.
              </p>
            </div>

            <div className="rounded-2xl bg-pink-50 border-pink-200 border p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-pink-700">
                Step 2
              </p>
              <h3 className="mt-2 text-l font-semibold">
                There has to be a better way
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                We started summarising markets and concepts for friends. No ads,
                no agenda. Just “this is what’s going on, here’s why it matters.”
              </p>
            </div>

            <div className="rounded-2xl bg-pink-50 border-pink-200 border p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-pink-700">
                Step 3
              </p>
              <h3 className="mt-2 text-l font-semibold">
                The Rupee Review is born
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                The WhatsApp community grew, people started sharing it, and we
                realised this needs its own home on the internet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES / PROMISE */}
      {/* <section className="px-4 bg-white">
        <div className="mx-auto max-w-6xl pb-12 md:pb-16">
          <div className="rounded-2xl border-pink-200 bg-pink-50 p-6 md:p-8 grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                What we promise you
              </h2>
              <p className="mt-3 text-sm md:text-base text-gray-700">
                We respect your time, your attention, and your intelligence. So:
              </p>
            </div>
            <div className="space-y-2 text-sm md:text-base text-gray-800">
              <p>• No stock tips. We teach you how money works instead.</p>
              <p>• No spam or forwards. Only intentional messages.</p>
              <p>
                • No “get rich quick” pitches. We’d rather help you get smarter, take charge of your finances and build lasting wealth.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA */}
      <section className="px-4 pb-16 bg-pink-50">
        <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-2">
          {/* Section 1: Morning Bulletin, Market Round-Ups, and Deep Dives */}
          <div className="rounded-2xl border-pink-200 p-6 md:p-8 text-center">
            <h3 className="text-l font-bold">
              For Morning Bulletin, Market Round-Ups, and Deep Dives
            </h3>
            <p className="mt-2 text-gray-700 max-w-l mx-auto">
              Join our WhatsApp Group to stay updated with curated insights and actionable content tailored for Indian professionals.
            </p>
            <a
              href={WHATSAPP_CHANNEL}
              className="mt-4 inline-flex items-center rounded-full bg-pink-600 px-6 py-3 text-white text-base font-semibold hover:bg-pink-700"
            >
              Join WhatsApp Group
            </a>
          </div>

          {/* Section 2: Deep Dives and Micro-Courses */}
          <div className="rounded-2xl border-pink-200 p-6 md:p-8 text-center">
            <h3 className="text-l font-bold">
              For Deep Dives and Micro-Courses
            </h3>
            <p className="mt-2 text-gray-700 max-w-l mx-auto">
              Join our WhatsApp Channel to access exclusive content designed to help you master financial concepts at your own pace.
            </p>
            <a
              href={WHATSAPP_CHANNEL}
              className="mt-4 inline-flex items-center rounded-full bg-pink-600 px-6 py-3 text-white text-base font-semibold hover:bg-pink-700"
            >
              Join WhatsApp Channel
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
