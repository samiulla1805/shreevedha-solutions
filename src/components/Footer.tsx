import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-blue-950/40 bg-[#0a192f] py-12 text-xs text-slate-300">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Company Bio with Clean High-Visibility Logo */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-1.5 shadow-sm border border-slate-200/50">
                <img
                  src="/shreevedha-logo-clean.png"
                  alt="Shreevedha Solutions India Pvt Ltd"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-300">
              Technology enterprise in Hyderabad operating across Software Engineering and Campus Placement Training.
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              📍 Hyderabad, Telangana, India
            </p>
          </div>

          {/* Placement Tracks */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Placement Hubs
            </h4>
            <ul className="mt-3 space-y-2 text-slate-300">
              <li><Link to="/companies" className="hover:text-orange-400 transition">TCS Prime & Ninja Track</Link></li>
              <li><Link to="/companies" className="hover:text-orange-400 transition">Infosys SP & DSE Modules</Link></li>
              <li><Link to="/companies" className="hover:text-orange-400 transition">Accenture Cognitive & Coding</Link></li>
              <li><Link to="/companies" className="hover:text-orange-400 transition">Cognizant GenC & Elevate</Link></li>
              <li><Link to="/dsa" className="hover:text-orange-400 transition">450+ Structured DSA Sheet</Link></li>
            </ul>
          </div>

          {/* Core Verticals & Enterprise */}
          <div className="md:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-slate-300">
              <li><a href="/#gallery" className="hover:text-orange-400 transition">Training Gallery</a></li>
              <li><Link to="/courses" className="hover:text-orange-400 transition">All Courses (17 Tracks)</Link></li>
              <li><Link to="/ai-copilot" className="hover:text-orange-400 transition">AI ATS Resume Check</Link></li>
              <li><Link to="/enterprise" className="hover:text-orange-400 transition">Enterprise Software</Link></li>
              <li><Link to="/enterprise" className="hover:text-orange-400 transition">College MoUs</Link></li>
            </ul>
          </div>

          {/* Quick Contact & Action */}
          <div className="md:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Get Started
            </h4>
            <p className="mt-3 text-[11px] text-slate-400">
              Join students and 50+ college partners across India.
            </p>
            <Link
              to="/courses"
              className="mt-3.5 block w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-2.5 text-center text-xs font-bold text-white shadow-md hover:brightness-110 transition"
            >
              Start Free
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Shreevedha Solutions India Private Limited.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition">Terms of Service</Link>
            <Link to="/enterprise" className="hover:text-white transition">Institutional Partnerships</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
