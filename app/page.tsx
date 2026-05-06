export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For Tech Recruiters & Engineering Managers
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Vet Open Source Contributors<br />
          <span className="text-[#58a6ff]">Before You Hire</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Instantly analyze any GitHub profile for code quality, contribution patterns, and collaboration skills. Get a comprehensive report in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#238636] hover:bg-[#2ea043] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start Vetting Candidates — $19/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            ["Code Quality", "Analyze commit history & PR reviews"],
            ["Contribution Patterns", "Consistency, frequency & impact"],
            ["Collaboration Skills", "Issues, reviews & team dynamics"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited GitHub profile analyses",
              "Full code quality reports",
              "Contribution pattern insights",
              "Collaboration & review metrics",
              "Export reports as PDF",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "How does the GitHub analysis work?",
              "We use the GitHub API to analyze public repositories, commit history, pull requests, code reviews, and issue interactions. Our algorithm scores developers across multiple dimensions to give you an objective assessment."
            ],
            [
              "What if a candidate has a private GitHub profile?",
              "Our tool analyzes publicly available data. For private profiles, we provide a summary of what's visible and flag the limited data availability in the report so you can follow up directly with the candidate."
            ],
            [
              "Can I cancel my subscription anytime?",
              "Yes, absolutely. You can cancel your subscription at any time from your billing portal. You'll retain access until the end of your current billing period with no additional charges."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>© {new Date().getFullYear()} GitVet. Built for engineering teams who hire smart.</p>
      </footer>
    </main>
  );
}
