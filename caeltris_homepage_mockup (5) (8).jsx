export default function CaeltrisHomepageFinal() {
  const principles = [
    "Position before promotion.",
    "Judgment before action.",
    "Authority before noise.",
  ];

  const pathways = [
    {
      id: "auctra",
      name: "Caeltris Auctra",
      subtitle:
        "Market position for high-trust brands, private-market offerings, and exceptional experiences.",
      body: "Caeltris Auctra determines how a brand, offering, or experience enters the market, how it is read, and what it should be able to command. It is built for selective, high-trust contexts where position affects pricing power, audience quality, and standing.",
      close: "This is strategic market placement with consequence.",
      cta: "Enter Auctra",
      accent: "#E2C789",
      glow: "rgba(183,147,71,0.18)",
      bg: "from-[#101115] to-[#0B0C10]",
      border: "border-[#B79347]/20",
      hover: "hover:border-[#B79347]/45",
    },
    {
      id: "intelligence",
      name: "Caeltris Intelligence",
      subtitle: "AI-native strategic intelligence for consequential decisions.",
      body: "Caeltris Intelligence turns fragmented signals into decision-grade judgment for leadership teams operating in high-impact sectors. It supports consequential decisions across healthcare, advanced manufacturing, automotive, industrial technology, and institutional strategy.",
      close: "This is not information. It is usable judgment.",
      cta: "Enter Intelligence",
      accent: "#74D5EA",
      glow: "rgba(116,213,234,0.18)",
      bg: "from-[#0D1115] to-[#090C10]",
      border: "border-[#74D5EA]/20",
      hover: "hover:border-[#74D5EA]/45",
    },
  ];

  const consequences = [
    "Pricing power through stronger position",
    "Clearer strategic direction",
    "Higher trust and audience quality",
    "Better decisions through stronger intelligence",
  ];

  const model = [
    {
      title: "Position",
      body: "Establish the right market place, audience logic, and strategic frame.",
    },
    {
      title: "Perception",
      body: "Shape how a brand, offering, or initiative is understood, trusted, and differentiated.",
    },
    {
      title: "Intelligence",
      body: "Produce decision-grade insight for strategy, timing, and direction.",
    },
    {
      title: "Command",
      body: "Create the conditions for stronger standing, selective demand, and higher-value outcomes.",
    },
  ];

  const sectors = [
    "Healthcare",
    "Advanced Manufacturing",
    "Automotive & Mobility",
    "Industrial Technology",
    "Institutional Strategy",
    "Luxury Hospitality",
    "Private-Market Platforms",
    "Reputation-Sensitive Ventures",
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-white selection:bg-[#B79347] selection:text-black">
      <div className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(183,147,71,0.18),transparent_32%),radial-gradient(circle_at_84%_12%,rgba(116,213,234,0.14),transparent_26%),radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.05),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_12%,transparent_88%,rgba(255,255,255,0.03))]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <div className="text-sm font-semibold tracking-[0.38em] text-white/92">CAELTRIS</div>
          <nav className="hidden items-center gap-8 text-sm text-white/68 md:flex">
            <a href="#auctra" className="transition hover:text-white">Auctra</a>
            <a href="#intelligence" className="transition hover:text-white">Intelligence</a>
            <a href="#sectors" className="transition hover:text-white">Sectors</a>
            <a href="#about" className="transition hover:text-white">About</a>
          </nav>
          <button className="rounded-full border border-white/12 bg-white/6 px-5 py-2.5 text-sm font-medium text-white/92 backdrop-blur transition hover:border-[#B79347]/50 hover:bg-white/10">
            Request a Strategic Discussion
          </button>
        </header>

        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-18">
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div className="max-w-4xl">
              <div className="mb-6 text-[11px] uppercase tracking-[0.3em] text-[#B79347]">
                Strategic Positioning and AI-Native Intelligence for High-Trust Markets
              </div>
              <div className="text-sm tracking-[0.34em] text-white/54">CAELTRIS</div>
              <h1 className="mt-5 text-5xl font-semibold leading-[0.92] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
                Built for Consequence.
              </h1>
              <p className="mt-6 max-w-3xl text-2xl font-medium tracking-[-0.035em] text-white/92 sm:text-3xl lg:text-[2.2rem] lg:leading-[1.12]">
                Position decides access. Intelligence decides advantage.
              </p>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
                Caeltris establishes market position and decision-grade intelligence for brands, offerings, and leadership teams operating where trust, precision, and judgment materially affect value.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-[#B79347] px-6 py-3 text-sm font-medium text-black transition hover:opacity-90">
                  Request a Strategic Discussion
                </button>
                <button className="rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-medium text-white/92 backdrop-blur transition hover:border-[#74D5EA]/45 hover:bg-white/10">
                  Explore Caeltris
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl lg:p-8">
              <div className="mb-5 text-[11px] uppercase tracking-[0.3em] text-[#74D5EA]">Distinction</div>
              <div className="space-y-4">
                {principles.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-black/20 px-5 py-4 text-lg font-medium tracking-[-0.02em] text-white/92">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#B79347]">About Caeltris</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                For markets where trust, access, and consequence are inseparable.
              </h2>
            </div>
            <div className="max-w-4xl">
              <p className="text-base leading-8 text-white/70 sm:text-lg">
                Caeltris operates where position, perception, and intelligence shape the terms of value.
              </p>
              <p className="mt-5 text-base leading-8 text-white/64 sm:text-lg">
                We work with brands, offerings, and leadership teams whose markets do not reward generic placement, weak judgment, or undifferentiated presence.
              </p>
              <p className="mt-5 text-base leading-8 text-white/64 sm:text-lg">
                Caeltris exists to ensure serious work is correctly placed, correctly understood, and strategically advantaged.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/8 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm uppercase tracking-[0.24em] text-white/48">
              <span>Position before promotion</span>
              <span>Judgment before action</span>
              <span>Authority before noise</span>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.02] p-8 lg:p-12">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#74D5EA]">The Terms of Value</div>
            <div className="mt-8 space-y-3 lg:space-y-4">
              <div className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl">
                Position sets access.
              </div>
              <div className="text-4xl font-semibold tracking-[-0.06em] text-white/78 sm:text-5xl lg:text-7xl">
                Perception shapes value.
              </div>
              <div className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl">
                Judgment secures advantage.
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="mb-10">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#74D5EA]">Two Primary Pathways</div>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
              Designed to establish position, strengthen judgment, and support higher-value outcomes.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {pathways.map((item) => (
              <section
                key={item.id}
                id={item.id}
                className={`group relative overflow-hidden rounded-[2rem] border ${item.border} bg-gradient-to-br ${item.bg} p-7 transition ${item.hover} lg:p-9`}
              >
                <div
                  className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at top right, ${item.glow}, transparent 36%)`,
                  }}
                />
                <div className="relative z-10">
                  <div className="text-[11px] uppercase tracking-[0.3em]" style={{ color: item.accent }}>
                    {item.name}
                  </div>
                  <h3 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.04em] text-white">
                    {item.subtitle}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-8 text-white/64">{item.body}</p>
                  <p className="mt-6 max-w-xl text-base font-medium leading-8 text-white/90">{item.close}</p>
                  <div className="mt-10 inline-flex rounded-full border border-white/12 px-5 py-2.5 text-sm text-white/90 transition group-hover:bg-white/6">
                    {item.cta}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-10">
          <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] px-7 py-10 lg:px-10 lg:py-12">
            <div className="grid gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:items-center">
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-[#B79347]">Built for Consequence</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
                  Built for work where trust affects access, perception affects value, and decisions carry measurable downside.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/64">
                  We operate where market position influences pricing power, strategic clarity influences direction, and better intelligence improves the quality of action.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {consequences.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-black/20 px-5 py-5 text-base font-medium leading-7 text-white/88">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#74D5EA]">How Caeltris Works</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
                A visible operating model for stronger market authority and better decisions.
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {model.map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                  <div className="text-xs uppercase tracking-[0.28em] text-[#B79347]">{item.title}</div>
                  <div className="mt-4 text-xl font-semibold tracking-[-0.03em] text-white">{item.title}</div>
                  <p className="mt-4 text-sm leading-7 text-white/62">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sectors" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#B79347]">Sectors</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
                Focused on markets where trust, complexity, and strategic consequence intersect.
              </h2>
            </div>
            <div>
              <p className="max-w-3xl text-base leading-8 text-white/64">
                Caeltris works across healthcare, advanced manufacturing, automotive and mobility, industrial technology, institutional strategy, luxury hospitality, private-market platforms, and reputation-sensitive ventures operating in high-trust environments.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sectors.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 text-sm leading-7 text-white/80">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
          <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.03] p-7 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-[#74D5EA]">Why Caeltris</div>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-[2.8rem]">
                  Because markets do not reward quality first. They reward position first.
                </h2>
              </div>
              <div>
                <p className="text-base leading-8 text-white/68 sm:text-lg">
                  Because value is not only created. It is interpreted.
                </p>
                <p className="mt-5 text-base leading-8 text-white/62 sm:text-lg">
                  Because decisions do not fail only from lack of information. They fail from weak judgment.
                </p>
                <p className="mt-5 text-base leading-8 text-white/62 sm:text-lg">
                  Caeltris exists to correct those conditions through position, perception, and intelligence — so serious work enters the market with stronger authority and moves with better judgment.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
          <div className="rounded-[2.5rem] border border-[#B79347]/20 bg-[linear-gradient(180deg,rgba(183,147,71,0.09),rgba(255,255,255,0.03))] px-7 py-14 text-center lg:px-10 lg:py-16">
            <div className="mx-auto max-w-4xl">
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#E2C789]">Strategic Discussion</div>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                For brands, offerings, and decisions that cannot afford the wrong position.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/68">
                Selective discussions for clients operating where trust, consequence, and strategic judgment materially affect value.
              </p>
              <button className="mt-10 rounded-full bg-[#B79347] px-7 py-3 text-sm font-medium text-black transition hover:opacity-90">
                Request a Strategic Discussion
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 text-sm text-white/54 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="tracking-[0.28em] text-white/76">CAELTRIS</div>
          <div className="flex flex-wrap gap-6">
            <a href="#auctra" className="transition hover:text-white">Auctra</a>
            <a href="#intelligence" className="transition hover:text-white">Intelligence</a>
            <a href="#sectors" className="transition hover:text-white">Sectors</a>
            <a href="#about" className="transition hover:text-white">About</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
