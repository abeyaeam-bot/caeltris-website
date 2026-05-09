export default function CaeltrisAuctraPositioningLogicPage() {
  const logic = [
    {
      number: "01",
      title: "Altitude",
      question: "Where should the offering sit?",
      body:
        "Auctra defines the correct market altitude, category context, comparative frame, and audience level of the offering. The objective is to prevent entry into the market too broadly, too cheaply, too noisily, or in the wrong strategic language.",
    },
    {
      number: "02",
      title: "Reading",
      question: "How should the offering be interpreted?",
      body:
        "Auctra determines how the offering should be interpreted on first contact: its seriousness, selectivity, trustworthiness, distinctiveness, and strategic weight. This is the layer that shapes whether the market reads the offering as replaceable or as commanding.",
    },
    {
      number: "03",
      title: "Legibility",
      question: "What must the market be able to trust?",
      body:
        "Auctra identifies the signals that make the position believable: hierarchy, language discipline, offer logic, visual restraint, strategic coherence, selective access, and proof of seriousness. Authority is not asserted. It is made legible.",
    },
    {
      number: "04",
      title: "Command",
      question: "What should it be able to command?",
      body:
        "Auctra defines the commercial and strategic conditions the offering should be able to hold: stronger standing, better audience quality, greater pricing resilience, lower commodification risk, and a level of market permission consistent with its real value.",
    },
  ];

  const failures = [
    "The offering is too strong to be positioned generically.",
    "The wrong audience is being attracted.",
    "Visibility is outpacing trust.",
    "Premium signals are weak, inconsistent, or diluted.",
    "The category frame is unclear or structurally weak.",
    "Commercial value is being lost through perception failure.",
  ];

  const protects = [
    "Audience quality",
    "Perceived value",
    "Trust conditions",
    "Strategic pricing power",
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-white selection:bg-[#B79347] selection:text-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,147,71,0.14),transparent_26%),radial-gradient(circle_at_86%_8%,rgba(255,255,255,0.06),transparent_24%),linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_12%,transparent_88%,rgba(255,255,255,0.03))] pointer-events-none" />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#050608]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <div>
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Caeltris Auctra</div>
            <div className="mt-2 text-sm tracking-[0.28em] text-white/78">Positioning Logic</div>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex">
            <a href="#logic" className="transition hover:text-white">The Logic</a>
            <a href="#failures" className="transition hover:text-white">What It Corrects</a>
            <a href="#protects" className="transition hover:text-white">What It Protects</a>
          </nav>
          <button className="rounded-full border border-white/12 bg-white/6 px-5 py-2.5 text-sm font-medium text-white/92 backdrop-blur transition hover:border-[#B79347]/45 hover:bg-white/10">
            Request a Strategic Discussion
          </button>
        </div>
      </header>

      <main>
        <section className="relative mx-auto max-w-7xl px-6 pb-18 pt-16 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">The Positioning Logic</div>
              <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.92] tracking-[-0.065em] text-white sm:text-6xl lg:text-[6.15rem]">
                How Auctra determines position.
              </h1>
              <p className="mt-6 max-w-3xl text-2xl font-medium tracking-[-0.04em] text-white/90 sm:text-3xl lg:text-[2.15rem] lg:leading-[1.12]">
                Where an offering should sit. How it should be perceived. What it should be able to command.
              </p>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
                Auctra does not begin by asking how to market an offering. It begins by determining what the market should be allowed to believe about it.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl lg:p-8">
              <div className="text-[11px] uppercase tracking-[0.32em] text-white/46">Strategic Premise</div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-lg font-medium tracking-[-0.025em] text-white/92">
                  Markets do not reward quality first. They reward interpretation first.
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-lg font-medium tracking-[-0.025em] text-white/92">
                  Position precedes promotion.
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-lg font-medium tracking-[-0.025em] text-white/92">
                  Authority must be legible before visibility becomes useful.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/8 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">Why This Exists</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.8rem]">
                  Position is the condition that decides how the market is allowed to read value.
                </h2>
              </div>
              <div className="space-y-6 text-base leading-8 text-white/66 sm:text-lg">
                <p>
                  An offering is not judged only by what it is. It is judged by where it appears to belong, what signals surround it, what audience it attracts, and what level of trust it establishes before comparison even begins.
                </p>
                <p>
                  That is why Auctra begins with position before promotion, perception before communication, and authority before reach.
                </p>
                <p className="text-white/86">
                  The task is not to make the offering visible. The task is to regulate the conditions under which its value is believed.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="logic" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="mb-10">
            <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">The Auctra Sequence</div>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[3rem]">
              Altitude. Reading. Legibility. Command.
            </h2>
          </div>

          <div className="space-y-5">
            {logic.map((item) => (
              <div key={item.number} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 lg:p-8">
                <div className="grid gap-7 lg:grid-cols-[0.18fr_0.32fr_0.5fr] lg:items-start">
                  <div className="text-xs uppercase tracking-[0.3em] text-[#B79347]">{item.number}</div>
                  <div>
                    <div className="text-2xl font-semibold tracking-[-0.04em] text-white">{item.title}</div>
                    <div className="mt-3 text-base font-medium leading-7 text-white/82">{item.question}</div>
                  </div>
                  <p className="text-base leading-8 text-white/64">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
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

        <section id="failures" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.32em] text-[#B79347]">What It Corrects</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.85rem]">
                Most positioning failures are not creative failures. They are strategic placement failures.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {failures.map((item) => (
                <div key={item} className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/82">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="protects" className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-10">
          <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(183,147,71,0.08),rgba(255,255,255,0.03))] p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.32em] text-[#E2C789]">What It Protects</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.8rem]">
                  The Positioning Logic is designed to protect the conditions under which value can hold.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {protects.map((item) => (
                  <div key={item} className="rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-5 text-base leading-7 text-white/84">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pb-32 lg:pt-24">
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
                  Return to Auctra
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-white/54 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <div className="tracking-[0.3em] text-white/78">CAELTRIS AUCTRA</div>
            <div className="mt-3 text-xs uppercase tracking-[0.26em] text-white/34">Authority is established, not announced.</div>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#logic" className="transition hover:text-white">The Logic</a>
            <a href="#failures" className="transition hover:text-white">What It Corrects</a>
            <a href="#protects" className="transition hover:text-white">What It Protects</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
