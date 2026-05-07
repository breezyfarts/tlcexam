// Replace CHECKOUT_URL with your Lemon Squeezy checkout link when ready
const CHECKOUT_URL = 'https://buy.stripe.com/14A00i24n83x6qpafFgbm00';

const INCLUDED_ITEMS = [
  'Full study guide — PDF, instant download',
  '150+ original practice questions',
  'Full answer explanations',
  'Map & geography module',
  'Updated for 2026 TLC rules',
  'Written at Grade 6 reading level',
];

// Returns the order summary page — static, no form, one outbound checkout link
export default function OrderPage() {
  return (
    <div className="bg-[#0f1117] min-h-screen text-[#f0f0f0]">
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight">
            TLC Exam <span className="text-[#f5c518]">Prep</span>
          </span>
          <span className="text-white/45 text-sm flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Secure checkout
          </span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back link */}
        <a
          href="/"
          className="text-white/45 text-sm inline-flex items-center gap-1 mb-7 hover:text-white/70 transition-colors"
        >
          ← Back to home
        </a>

        {/* Heading */}
        <h1 className="[font-family:var(--font-bebas)] text-[38px] leading-none mb-2">
          You&apos;re one step away
        </h1>
        <p className="text-white/45 text-sm mb-8">
          Review what&apos;s included, then complete your purchase below.
        </p>

        {/* Two-column card row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Left — What's included */}
          <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08]">
            <p className="text-white/45 text-[10px] uppercase tracking-widest mb-5">
              What&apos;s Included
            </p>
            <ul className="space-y-3.5">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f5c518"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Sample question */}
          <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08]">
            <p className="text-white/45 text-[10px] uppercase tracking-widest mb-5">
              Can you answer this?
            </p>
            <p className="text-sm leading-relaxed mb-5">
              A passenger asks you to take them to LaGuardia Airport. Which borough is
              LaGuardia Airport located in?
            </p>

            {/* Answer A — visible, incorrect */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-2 text-sm text-white/70">
              <span className="text-white/30 mr-3 text-xs">A</span>Brooklyn
            </div>

            {/* Answer B — visible, correct */}
            <div className="border border-[#f5c518]/60 bg-[#f5c518]/10 rounded-lg px-4 py-2.5 mb-2 text-sm text-[#f5c518]">
              <span className="mr-3 text-xs opacity-70">B</span>Queens ✓
            </div>

            {/* Answer C — blurred */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-2 text-sm blur-[5px] select-none pointer-events-none text-white/70">
              <span className="text-white/30 mr-3 text-xs">C</span>The Bronx
            </div>

            {/* Answer D — blurred */}
            <div className="border border-white/[0.08] rounded-lg px-4 py-2.5 mb-4 text-sm blur-[5px] select-none pointer-events-none text-white/70">
              <span className="text-white/30 mr-3 text-xs">D</span>Manhattan
            </div>

          </div>
        </div>

        {/* Price summary card */}
        <div className="bg-[#1a1d27] rounded-2xl p-6 border border-white/[0.08] mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium">TLC Exam Prep — Full Guide</p>
              <p className="text-white/45 text-xs mt-0.5">Instant PDF download</p>
            </div>
            <div className="text-right">
              <p className="text-sm">$24.99</p>
              <p className="text-white/45 text-xs mt-0.5">Included</p>
            </div>
          </div>
          <div className="border-t border-white/[0.08] pt-4 flex items-center justify-between">
            <p className="text-sm font-medium">Total today</p>
            <p className="text-2xl font-bold text-[#f5c518]">$24.99</p>
          </div>
        </div>

        {/* CTA button */}
        <a
          href={CHECKOUT_URL}
          className="flex items-center justify-center gap-2.5 w-full bg-[#f5c518] text-[#0f1117] font-bold text-base rounded-xl py-4 hover:bg-[#e6b800] transition-colors"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Complete Purchase — $24.99
        </a>

        {/* Trust row */}
        <div className="flex items-center justify-center flex-wrap gap-x-6 gap-y-2 mt-4 text-white/35 text-xs">
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Instant delivery
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Secure payment
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-3.45" />
            </svg>
            Full refund available
          </span>
        </div>
      </main>
    </div>
  );
}
