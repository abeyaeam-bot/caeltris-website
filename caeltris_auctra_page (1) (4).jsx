export default function CaeltrisAuctraPage() {
  const thesis = [
    "Not luxury marketing.",
    "Not branding decoration.",
    "Not communications.",
    "Market authority for high-trust offerings.",
  ];

  const forWhom = [
    "High-trust brands that cannot afford generic positioning",
    "Private-market offerings that need authority before visibility",
    "Luxury hospitality and wellness platforms competing on trust and pricing power",
    "Principal-led ventures and selective-market services operating in reputation-sensitive contexts",
  ];

  const problems = [
    "A premium offering entering the market with the wrong signals",
    "Strong product quality with weak perceived authority",
    "Attracting visibility without attracting the right audience",
    "Undifferentiated positioning in a market that rewards trust and standing",
    "Pricing pressure caused by generic market perception",
    "A category presence that feels decorative rather than decisive",
  ];

  const deliverables = [
    {
      title: "Position Strategy",
      body: "Define where the offering should sit, what strategic frame it should hold, and what level of market gravity it should command.",
    },
    {
      title: "Perception Architecture",
      body: "Structure how the market should read the offering, which authority signals matter, and what trust conditions must be established.",
    },
    {
      title: "Audience Logic",
      body: "Clarify who the offering should attract, who it should exclude, and what level of audience quality is required for long-term value.",
    },
    {
      title: "Value Command",
      body: "Align category framing, value logic, and premium justification so the offering can support stronger pricing power and standing.",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Define the Position",
      body: "Determine the correct market place, category logic, comparative context, and strategic altitude of the offering.",
    },
    {
      step: "02",
      title: "Structure Perception",
      body: "Design how the offering should be interpreted, what must be trusted, and which signals must be visible to the right audience.",
    },
    {
      step: "03",
      title: "Align the Signals",
      body: "Translate position into language, hierarchy, offer logic, authority markers, and market-facing coherence.",
    },
    {
      step: "04",
      title: "Establish Command",
      body: "Create the conditions for stronger standing, better audience fit, and a level of demand that supports strategic value rather than noise.",
    },
  ];

  const outcomes = [
    "Stronger market authority",
    "Better audience quality",
    "Higher perceived value",
    "Greater pricing resilience",
    "Sharper premium standing",
    "Reduced commodification",
    "Clearer category ownership",
    "More disciplined market entry",
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-white selection:bg-[#B79347] selection:text-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,147,71,0.16),transparent_28%),radial-gradient(circle_at_84%_10%,rgba(255,255,255,0.06),transparent_22%),linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_12%,transparent_88%,rgba(255,255,255,0.03))] pointer-events-none" />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#050608]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Caeltris</div>
            <div className="mt-2 text-sm tracking-[0.28em] text-white/78">AUCTRA</div>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-white/62 lg:flex">
            <a href="#thesis" className="transition hover:text-white">Positioning</a>
            <a href="#for-whom" className="transition hover:text-white">Who It Is For</a>
            <a href="#deliverables" className="transition hover:text-white">What It Delivers</a>
            <a href="#process" className="transition hover:text-white">How It Works</a>
            <a href="#outcomes" className="transition hover:text-white">Outcomes</a>
          </nav>
          <button className="rounded-full border border-white/12 bg-white/6 px-5 py-2.5 text-sm font-medium text-white/92 backdrop-blur transition hover:border-[#B79347]/45 hover:bg-white/10">
            Request a Strategic Discussion
          </button>
        </div>
      </header>

      <main>
        <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">
                Market Authority for High-Trust Offerings
              </div>
              <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-white sm:text-6xl lg:text-[6.5rem]">
                Caeltris Auctra.
              </h1>
              <p className="mt-6 max-w-3xl text-2xl font-medium tracking-[-0.04em] text-white/90 sm:text-3xl lg:text-[2.35rem] lg:leading-[1.12]">
                We determine where an offering should sit, how it should be perceived, and what it should be able to command.
              </p>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
                Caeltris Auctra is built for brands, offerings, and experiences operating in selective, high-trust markets where position affects audience quality, pricing power, perceived value, and long-term standing.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-[#B79347] px-6 py-3 text-sm font-medium text-black transition hover:opacity-90">
                  Request a Strategic Discussion
                </button>
                <button className="rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-medium text-white/92 backdrop-blur transition hover:border-white/20 hover:bg-white/10">
                  View the Positioning Logic
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl lg:p-8">
              <div className="text-[11px] uppercase tracking-[0.32em] text-white/48">Strategic Separation</div>
              <div className="mt-6 space-y-4">
                {thesis.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-lg font-medium tracking-[-0.025em] text-white/92">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="thesis" className="border-y border-white/8 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">The Thesis</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.06em] text-white sm:text-4xl lg:text-[3rem]">
                  Luxury marketing pursues reach. Auctra secures recognition from the few who matter.
                </h2>
              </div>
              <div className="space-y-6 text-base leading-8 text-white/66 sm:text-lg">
                <p>
                  Auctra sits upstream of campaigns, decoration, and communications. It determines the position those functions should later serve.
                </p>
                <p>
                  Its task is to establish market standing: where an offering belongs, how it should be read, and what level of trust, access, and value it should command.
                </p>
                <p className="text-white/86">
                  Not a visibility function. A market authority function.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] p-8 lg:p-12">
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Signature Principle</div>
            <div className="mt-8 space-y-3 lg:space-y-4">
              <div className="text-4xl font-semibold tracking-[-0.065em] text-white sm:text-5xl lg:text-7xl">
                Position sets access.
              </div>
              <div className="text-4xl font-semibold tracking-[-0.065em] text-white/76 sm:text-5xl lg:text-7xl">
                Perception shapes value.
              </div>
              <div className="text-4xl font-semibold tracking-[-0.065em] text-white sm:text-5xl lg:text-7xl">
                Authority decides what the market permits.
              </div>
            </div>
          </div>
        </section>

        <section id="for-whom" className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
          <div className="grid gap-12 lg:grid-cols-[0.84fr_1.16fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Who It Is For</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.9rem]">
                Built for offerings where the wrong position becomes an expensive liability.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {forWhom.map((item) => (
                <div key={item} className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] px-5 py-5 text-base leading-7 text-white/82">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.84fr_1.16fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">What It Solves</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                Expensive positioning problems disguised as marketing problems.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {problems.map((item) => (
                <div key={item} className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="deliverables" className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
          <div className="mb-10">
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">What Auctra Delivers</div>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[3rem]">
              Strategic market placement with authority, not decorative premium language.
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {deliverables.map((item) => (
              <div key={item.title} className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-7">
                <div className="text-xs uppercase tracking-[0.28em] text-[#B79347]">{item.title}</div>
                <div className="mt-4 text-2xl font-semibold tracking-[-0.035em] text-white">{item.title}</div>
                <p className="mt-4 max-w-xl text-base leading-8 text-white/64">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">How It Works</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                Auctra is a disciplined positioning sequence, not a styling exercise.
              </h2>
            </div>
            <div className="space-y-4">
              {process.map((item) => (
                <div key={item.step} className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-6 lg:p-7">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="text-xs uppercase tracking-[0.3em] text-[#B79347]">{item.step}</div>
                    <div className="max-w-2xl">
                      <div className="text-2xl font-semibold tracking-[-0.035em] text-white">{item.title}</div>
                      <p className="mt-3 text-base leading-8 text-white/64">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
          <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(183,147,71,0.08),rgba(255,255,255,0.03))] p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#E2C789]">Why It Is Not an Agency</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                  If Auctra sounds like branding, marketing, or communications, it becomes replaceable.
                </h2>
              </div>
              <div className="space-y-6 text-base leading-8 text-white/66 sm:text-lg">
                <p>
                  Marketing pushes visibility. Branding shapes expression. Communications manages narrative. Auctra determines the strategic market position those functions should later serve.
                </p>
                <p>
                  That is the separation: not surface, not noise, not downstream execution — but the authority layer that decides where an offering belongs, how it should be read, and what it should be able to command.
                </p>
                <p className="text-white/88">
                  Harder to compare. Harder to commodify. Harder to dismiss.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="outcomes" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Outcomes</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                The objective is not more attention. It is stronger standing.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {outcomes.map((item) => (
                <div key={item} className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] px-5 py-5 text-base leading-7 text-white/84">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
          <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.03] p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Engagement Standard</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.9rem]">
                  Auctra is engaged when authority matters more than attention.
                </h2>
                <p className="mt-5 max-w-md text-base leading-8 text-white/60 sm:text-lg">
                  Not built for visibility-first mandates or mass-market positioning exercises.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/82">
                  The offering cannot afford to be interpreted generically.
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/82">
                  Audience quality matters more than raw reach.
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/82">
                  Trust, standing, and premium command materially affect value.
                </div>
                <div className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/82">
                  Visibility without authority would weaken the market position.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-6 lg:px-10 lg:pb-32 lg:pt-10">
          <div className="rounded-[2.6rem] border border-[#B79347]/20 bg-[linear-gradient(180deg,rgba(183,147,71,0.1),rgba(255,255,255,0.03))] px-7 py-14 lg:px-12 lg:py-16">
            <div className="mx-auto max-w-4xl text-center">
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#E2C789]">Strategic Discussion</div>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-[4rem]">
                For offerings where the right position changes the quality of everything that follows.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                Selective discussions for brands, ventures, and experiences operating where trust, standing, and strategic interpretation materially affect value.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button className="rounded-full bg-[#B79347] px-7 py-3 text-sm font-medium text-black transition hover:opacity-90">
                  Request a Strategic Discussion
                </button>
                <button className="rounded-full border border-white/12 bg-white/6 px-7 py-3 text-sm font-medium text-white/92 transition hover:border-white/20 hover:bg-white/10">
                  Discuss a Selective-Market Offering
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-white/54 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <div className="tracking-[0.3em] text-white/78">CAELTRIS</div>
            <div className="mt-2 text-white/46">Auctra</div>
            <div className="mt-3 text-xs uppercase tracking-[0.26em] text-white/34">Authority is established, not announced.</div>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#thesis" className="transition hover:text-white">Positioning</a>
            <a href="#for-whom" className="transition hover:text-white">Who It Is For</a>
            <a href="#deliverables" className="transition hover:text-white">What It Delivers</a>
            <a href="#process" className="transition hover:text-white">How It Works</a>
            <a href="#outcomes" className="transition hover:text-white">Outcomes</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
