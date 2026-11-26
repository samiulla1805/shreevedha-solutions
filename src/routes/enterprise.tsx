import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Code2, Cloud, Smartphone, Cpu, ShieldCheck, Database,
  ArrowRight, Check, Users, Building2, GraduationCap, Mail
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/enterprise")({
  head: () => ({
    meta: [
      { title: "Enterprise IT & College MoUs – Shreevedha Solutions" },
      { name: "description", content: "Shreevedha Solutions India Private Limited: Custom software development, mobile apps, enterprise cloud deployments, and academic college MoUs." },
    ],
  }),
  component: EnterprisePage,
});

const SERVICES = [
  {
    title: "Web & SaaS Development",
    desc: "Corporate portals, business web applications, and React/Node.js platforms.",
    tech: "React.js, Next.js, Node.js, TypeScript, PostgreSQL",
  },
  {
    title: "Mobile App Development",
    desc: "iOS & Android apps engineered for performance and offline sync.",
    tech: "Flutter, React Native, Swift, Kotlin",
  },
  {
    title: "ERP & ServiceNow",
    desc: "Custom ERP systems, ServiceNow workflows, and IT process automation.",
    tech: "ServiceNow, SAP, Salesforce, RESTful APIs",
  },
  {
    title: "Cloud & DevOps",
    desc: "Cloud infrastructure on AWS/GCP, Docker containerization, and CI/CD pipelines.",
    tech: "AWS, GCP, Docker, Kubernetes, Terraform",
  },
  {
    title: "Industrial IoT & Automation",
    desc: "Smart telemetry, sensor integrations, and hardware predictive monitoring.",
    tech: "Embedded C, MQTT, Raspberry Pi, Industrial Sensors",
  },
  {
    title: "AI & ML Solutions",
    desc: "Predictive analytics models, AI chatbots, and generative AI integrations.",
    tech: "Python, PyTorch, LangChain, OpenAI APIs",
  },
];

function EnterprisePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
            B2B Technology Services
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-slate-900 md:text-5xl">
            Enterprise Software & College MoUs
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500 md:text-sm">
            Headquartered in Hyderabad: Building scalable corporate technology and collaborating with universities for talent development.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <a
              href="mailto:contact@shreevedhasolutions.com"
              className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:brightness-105 transition"
            >
              Request Consultation
            </a>
            <a
              href="#mou"
              className="rounded-full border border-slate-300 bg-white px-7 py-3 text-xs font-bold uppercase text-slate-800 shadow-xs hover:bg-slate-50 transition"
            >
              College MoUs
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Capabilities</span>
          <h2 className="mt-1 font-display text-2xl font-black text-slate-900">
            Custom Software Solutions
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-orange-300 hover:shadow-xs transition duration-200"
            >
              <h3 className="font-display text-base font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <span className="text-[10px] font-bold uppercase text-slate-400">Tech Stack:</span>
                <p className="mt-0.5 font-mono text-[11px] text-orange-600 font-semibold">{s.tech}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* College MoUs & Institutional Partnerships Section */}
      <section id="mou" className="border-t border-slate-200 bg-white py-14 md:py-18">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="rounded-full bg-emerald-100 border border-emerald-200 px-3 py-0.5 text-xs font-bold uppercase text-emerald-800">
                Institutional Partnerships
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-black text-slate-900 md:text-3xl">
                University & Engineering College MoUs
              </h2>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Formal Memorandums of Understanding with colleges across Telangana and Andhra Pradesh for technical training, bootcamps, and hiring drives.
              </p>

              <div className="mt-5 space-y-2.5 text-xs text-slate-700">
                {[
                  "On-Campus & Blended Technical CRT Training",
                  "Customized Industry-Integrated Curriculum",
                  "National & College Level Coding Hackathons",
                  "Faculty Development Programs (FDP)",
                  "Verified Internship Certification & Capstone Projects",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="mailto:contact@shreevedhasolutions.com?subject=College%20MoU%20Partnership%20Enquiry"
                  className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:brightness-105"
                >
                  Partner With Us (Deans & TPOs)
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-blue-950/20 bg-gradient-to-br from-[#0a192f] via-[#0f284d] to-[#0a192f] p-7 text-white shadow-xl">
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 text-orange-400">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">50+ Active College MoUs</h3>
                  <p className="text-xs text-slate-300">Empowering campus hiring outcomes</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-display text-2xl font-black text-white">100%</p>
                  <p className="mt-0.5 text-xs text-slate-300">Practical Curriculum</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="font-display text-2xl font-black text-orange-400">15,000+</p>
                  <p className="mt-0.5 text-xs text-slate-300">Students Trained</p>
                </div>
              </div>

              <p className="mt-5 text-xs text-slate-400 text-center">
                Hyderabad, Telangana, India • contact@shreevedhasolutions.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
