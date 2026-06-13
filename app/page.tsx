export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="rounded-[2rem] border border-slate-700 bg-slate-900/80 p-10 shadow-2xl shadow-black/30 backdrop-blur-lg">
          <h1 className="text-5xl font-semibold tracking-tight text-cyan-300 sm:text-6xl">
            Event Engagement App
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            Deliver better event experiences with live polling, attendee feedback, and real-time results.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore features
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-600 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400"
            >
              Get started
            </a>
          </div>
        </div>

        <section id="features" className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Live polling",
              description: "Run quizzes and polls that update instantly during your event.",
            },
            {
              title: "Attendee feedback",
              description: "Collect reactions, ratings, and comments in real time.",
            },
            {
              title: "Analytics",
              description: "View event engagement metrics and performance at a glance.",
            },
          ].map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
              <h2 className="text-2xl font-semibold text-white">{feature.title}</h2>
              <p className="mt-4 text-slate-300">{feature.description}</p>
            </div>
          ))}
        </section>

        <section id="contact" className="mt-16 rounded-3xl border border-slate-700 bg-slate-900/70 p-8 shadow-xl shadow-black/20">
          <h2 className="text-3xl font-semibold text-white">Ready to launch?</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Your current deployment is serving the default starter page. Push this update and Vercel will show your custom event engagement homepage instead.
          </p>
        </section>
      </div>
    </main>
  );
}
