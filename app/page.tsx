import EmailForm from "../components/EmailForm";

export default function Home() {
  return (
    <main className="bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(124,92,255,0.22),transparent_40%),linear-gradient(180deg,#0b1020_0%,#06070c_100%)]">
        <div className="mx-auto max-w-6xl px-6">
          <header className="flex items-center justify-between py-6">
            <h1 className="text-2xl font-bold">Shortforge.Ai</h1>
            <div className="hidden gap-8 text-sm text-gray-300 md:flex">
              <span>TikTok</span>
              <span>Instagram Reels</span>
              <span>YouTube Shorts</span>
            </div>
          </header>

          <div className="grid items-center gap-14 py-16 md:grid-cols-2 md:py-24">
            <div>
              <h1 className="fade-up max-w-xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                Turn Ideas Into Viral Short Videos in Minutes
              </h1>

              <p className="fade-up mt-5 max-w-xl text-lg text-gray-300">
                Generate TikToks, Reels & Shorts with AI. No editing. No hassle.
              </p>

              <div className="fade-up mt-8 max-w-xl">
                <EmailForm />
              </div>

              <ul className="fade-up mt-8 space-y-3 text-gray-200">
                <li>✓ AI-generated ideas</li>
                <li>✓ Viral-style scripts</li>
                <li>✓ Ready-to-post workflow</li>
              </ul>
            </div>

            <div className="relative float-slow">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
                <div className="mb-4 flex flex-wrap items-center justify-center gap-3 text-sm">
                  <span className="rounded-xl bg-white px-4 py-2 font-medium text-black">
                    Idea
                  </span>
                  <span className="text-white/70">→</span>
                  <span className="rounded-xl bg-white px-4 py-2 font-medium text-black">
                    Script
                  </span>
                  <span className="text-white/70">→</span>
                  <span className="rounded-xl bg-white px-4 py-2 font-medium text-black">
                    Video
                  </span>
                  <span className="text-white/70">→</span>
                  <span className="rounded-xl bg-white px-4 py-2 font-medium text-black">
                    Publish
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-2xl border border-white/10 bg-[#11131a] p-4">
                    <div className="mb-4 h-3 w-40 rounded bg-violet-500/70" />
                    <div className="space-y-3">
                      <div className="h-3 w-full rounded bg-white/10" />
                      <div className="h-3 w-11/12 rounded bg-white/10" />
                      <div className="h-3 w-10/12 rounded bg-white/10" />
                      <div className="h-3 w-8/12 rounded bg-white/10" />
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-gray-300">
                      <span>Hook + captions ready</span>
                      <span className="rounded-lg bg-violet-500 px-3 py-1 text-xs text-white">
                        Export
                      </span>
                    </div>
                  </div>

                  <div className="rounded-[2rem] border-4 border-white/90 bg-black p-3 shadow-2xl">
                    <div className="aspect-[9/16] rounded-[1.4rem] bg-[linear-gradient(180deg,#1f2a44_0%,#0a0b12_100%)] p-4">
                      <div className="flex h-full flex-col justify-between">
                        <div className="rounded-xl bg-black/40 px-3 py-2 text-center text-sm font-medium">
                          Publish
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                          <div className="aspect-[9/14] rounded-xl bg-[linear-gradient(180deg,#6b7280_0%,#111827_100%)]" />
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                          <div className="h-2 rounded bg-white/30" />
                          <div className="h-2 rounded bg-white/20" />
                          <div className="h-2 rounded bg-white/20" />
                          <div className="h-2 rounded bg-white/20" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS - LIGHT */}
      <section className="bg-[#f5f7fb] text-[#111827]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Creating short videos is time consuming
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Coming up with ideas, writing scripts and structuring content takes
              hours.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 text-5xl">💡</div>
              <h3 className="text-2xl font-semibold">Endless Ideas</h3>
              <p className="mt-3 text-gray-600">
                Staring at a blank page wastes momentum.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 text-5xl">✍️</div>
              <h3 className="text-2xl font-semibold">Script Writing</h3>
              <p className="mt-3 text-gray-600">
                Turning rough thoughts into hooks and flow takes time.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 text-5xl">✅</div>
              <h3 className="text-2xl font-semibold">Posting Consistently</h3>
              <p className="mt-3 text-gray-600">
                Without a system, consistency becomes difficult.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - DARK */}
      <section className="bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.18),transparent_35%),linear-gradient(180deg,#0b1020_0%,#08090f_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold">Create Shorts 10x Faster with AI</h2>
            <p className="mt-4 text-lg text-gray-300">
              From idea to ready-to-publish content in minutes.
            </p>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">Enter an idea</h3>
                  <p className="mt-1 text-gray-300">
                    Start from a topic, thought, product or script draft.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">Generate script</h3>
                  <p className="mt-1 text-gray-300">
                    Get a stronger hook, cleaner flow and short-form structure.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">Produce faster</h3>
                  <p className="mt-1 text-gray-300">
                    Move from draft to publish-ready content with less friction.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
              <div className="rounded-2xl border border-white/10 bg-[#12141c] p-4">
                <div className="mb-4 h-3 w-44 rounded bg-violet-500/70" />
                <div className="grid gap-4 md:grid-cols-[1.3fr_0.7fr]">
                  <div className="rounded-xl bg-white p-4 text-black">
                    <p className="text-sm font-semibold">
                      “3 habits that make remote workers more productive”
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="h-2 w-full rounded bg-gray-200" />
                      <div className="h-2 w-11/12 rounded bg-gray-200" />
                      <div className="h-2 w-9/12 rounded bg-gray-200" />
                    </div>
                  </div>

                  <div className="rounded-xl bg-[linear-gradient(180deg,#374151_0%,#111827_100%)] p-3">
                    <div className="aspect-[9/14] rounded-lg bg-black/20" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE - LIGHT */}
      <section className="bg-[#f5f7fb] text-[#111827]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-4xl font-bold">Perfect for TikTok, Reels & Shorts</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-2xl font-semibold">Content Creators</h3>
              <p className="mt-4 text-gray-600">
                Grow your audience with faster content production.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-2xl font-semibold">Social Media Managers</h3>
              <p className="mt-4 text-gray-600">
                Scale short-form output without a heavier workflow.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-2xl font-semibold">Agencies</h3>
              <p className="mt-4 text-gray-600">
                Deliver more short-form concepts for clients in less time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - LIGHT */}
      <section className="bg-[#eef2f7] text-[#111827]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-4xl font-bold">What early users are saying</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-lg font-medium">
                “Huge time saver for my content creation process.”
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-lg font-medium">
                “Makes short video production so much easier.”
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-lg font-medium">
                “A game changer for our agency workflow.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA - DARK */}
      <section
        id="cta"
        className="bg-[radial-gradient(circle_at_bottom,rgba(124,92,255,0.18),transparent_35%),linear-gradient(180deg,#0b1020_0%,#06070c_100%)]"
      >
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="text-4xl font-bold">Join the Waitlist for Early Access</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Be the first to try Shortforge.AI and create viral videos with ease.
          </p>

          <div className="mt-8 flex justify-center">
            <EmailForm />
          </div>

          <p className="mt-4 text-sm text-gray-400">
            No spam. Just launch updates.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0a0c12]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-gray-400 md:flex-row">
          <div className="font-semibold text-white">Shortforge.AI</div>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </main>
  );
}