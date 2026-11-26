import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2, Search, Check, Clock, Users, ArrowRight, Star,
  ShieldCheck, FileText, ChevronRight, Trophy, Download, Play
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import {
  TCSLogo, InfosysLogo, AccentureLogo, CognizantLogo, WiproLogo, AmazonLogo
} from "../components/CompanyLogos";

export const Route = createFileRoute("/companies")({
  head: () => ({
    meta: [
      { title: "Company Placement Hub – Shreevedha Solutions" },
      { name: "description", content: "Targeted placement preparation for TCS Prime, Infosys SP, Accenture, Cognizant, Wipro, and Amazon with real exam patterns and mock tests." },
    ],
  }),
  component: CompaniesPage,
});

// All cards now match the clean white home-page theme (no blue/yellow/purple mismatches)
const COMPANIES = [
  {
    id: "tcs",
    name: "TCS (Tata Consultancy Services)",
    roles: "Prime & Ninja Tracks",
    ctc: "₹3.6 - ₹9.0 LPA",
    difficulty: "Medium",
    hiringBatch: "2026 Batch Active",
    testPattern: [
      { section: "Cognitive Skills", time: "50 Mins", questions: "65 Questions" },
      { section: "Advanced Quantitative", time: "30 Mins", questions: "15 Questions" },
      { section: "Hands-on Coding", time: "45 Mins", questions: "2 Coding Questions" },
    ],
    pastPapersCount: "12 Real Question Papers",
    totalMocks: "45 Full Mocks",
    learnersCount: "5,200+ Students",
    LogoComponent: TCSLogo,
  },
  {
    id: "accenture",
    name: "Accenture",
    roles: "ASE & FSE Tracks",
    ctc: "₹4.5 - ₹8.5 LPA",
    difficulty: "Medium to High",
    hiringBatch: "Drive Ongoing",
    testPattern: [
      { section: "Cognitive Assessment", time: "90 Mins", questions: "50 Questions" },
      { section: "Technical & Pseudocode", time: "45 Mins", questions: "40 Questions" },
      { section: "Coding Round", time: "45 Mins", questions: "2 Questions" },
      { section: "Communication Assessment", time: "30 Mins", questions: "AI Voice Proctored" },
    ],
    pastPapersCount: "15 Real Question Papers",
    totalMocks: "38 Full Mocks",
    learnersCount: "4,600+ Students",
    LogoComponent: AccentureLogo,
  },
  {
    id: "infosys",
    name: "Infosys",
    roles: "Specialist Programmer (SP) & DSE",
    ctc: "₹3.6 - ₹9.5 LPA",
    difficulty: "Medium to High",
    hiringBatch: "HackWithInfy & Campus",
    testPattern: [
      { section: "Mathematical & Reasoning Ability", time: "45 Mins", questions: "30 Questions" },
      { section: "Verbal Ability", time: "35 Mins", questions: "40 Questions" },
      { section: "Pseudocode & Puzzles", time: "25 Mins", questions: "10 Questions" },
    ],
    pastPapersCount: "18 Real Question Papers",
    totalMocks: "40 Full Mocks",
    learnersCount: "3,800+ Students",
    LogoComponent: InfosysLogo,
  },
  {
    id: "cognizant",
    name: "Cognizant",
    roles: "GenC, GenC Elevate & Next",
    ctc: "₹4.0 - ₹9.0 LPA",
    difficulty: "Medium",
    hiringBatch: "Campus Drive Active",
    testPattern: [
      { section: "Analytical & Quantitative", time: "50 Mins", questions: "50 Questions" },
      { section: "Verbal Communication", time: "40 Mins", questions: "30 Questions" },
      { section: "Technical Assessment", time: "30 Mins", questions: "25 Questions" },
    ],
    pastPapersCount: "10 Real Question Papers",
    totalMocks: "32 Full Mocks",
    learnersCount: "3,100+ Students",
    LogoComponent: CognizantLogo,
  },
  {
    id: "wipro",
    name: "Wipro",
    roles: "Elite, Turbo & Star",
    ctc: "₹3.5 - ₹6.5 LPA",
    difficulty: "Medium",
    hiringBatch: "Annual Campus Hiring",
    testPattern: [
      { section: "Aptitude (Quant, Verbal, Logic)", time: "48 Mins", questions: "60 Questions" },
      { section: "Written Communication (Essay)", time: "20 Mins", questions: "1 Topic" },
      { section: "Coding Round", time: "60 Mins", questions: "2 Questions" },
    ],
    pastPapersCount: "14 Real Question Papers",
    totalMocks: "28 Full Mocks",
    learnersCount: "2,900+ Students",
    LogoComponent: WiproLogo,
  },
  {
    id: "amazon",
    name: "Amazon",
    roles: "SDE-1 & Cloud Associate",
    ctc: "₹28.0 - ₹44.0 LPA",
    difficulty: "High (Product Tier-1)",
    hiringBatch: "Amazon Wow & Off-Campus",
    testPattern: [
      { section: "Online Assessment 1 (DSA Coding)", time: "70 Mins", questions: "2 Hard Problems" },
      { section: "Work Style Assessment", time: "20 Mins", questions: "Leadership Principles" },
      { section: "Technical Video Rounds", time: "3 Rounds", questions: "System Design & DSA" },
    ],
    pastPapersCount: "22 Real Question Papers",
    totalMocks: "50 Full Mocks",
    learnersCount: "2,400+ Students",
    LogoComponent: AmazonLogo,
  },
];

function CompaniesPage() {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [searchFilter, setSearchFilter] = useState("");

  const filtered = COMPANIES.filter((c) =>
    c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    c.roles.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const SelectedLogo = selectedCompany.LogoComponent;

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* Header Banner - Concise & Clean */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="rounded-full bg-orange-100 border border-orange-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-600">
            Company Sprints
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-slate-900 md:text-5xl">
            Target Your Dream Recruiter
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500 md:text-sm">
            Company-wise solved questions, syllabi breakdowns, and timed sectional mock tests.
          </p>

          <div className="mt-6 flex justify-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by company (e.g. TCS, Accenture, Amazon)..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-xs text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none shadow-xs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Company Grid & Interactive Drawer */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Grid: Company Cards (7 Cols) */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Select Recruiter Track ({filtered.length})
            </h2>

            <div className="space-y-3.5">
              {filtered.map((c) => {
                const Logo = c.LogoComponent;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCompany(c)}
                    className={`group rounded-2xl border p-5 transition-all duration-200 cursor-pointer shadow-xs ${
                      selectedCompany.id === c.id
                        ? "border-orange-500 bg-white shadow-md ring-2 ring-orange-500/20"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="h-6 flex items-center mb-1">
                          <Logo className="h-5 w-auto" />
                        </div>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-900 group-hover:text-orange-600 transition">
                          {c.name}
                        </h3>
                        <p className="text-xs text-orange-600 font-semibold">{c.roles}</p>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="font-display text-sm font-extrabold text-slate-900">
                          {c.ctc}
                        </span>
                        <p className="text-[10px] text-slate-400">Expected CTC</p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-orange-600" /> {c.totalMocks}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-emerald-600" /> {c.pastPapersCount}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-blue-600" /> {c.learnersCount}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Detail Pane (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  Exam Syllabus
                </span>
                <div className="h-6 flex items-center">
                  <SelectedLogo className="h-5 w-auto" />
                </div>
              </div>

              <h3 className="mt-3 font-display text-xl font-black text-slate-900">
                {selectedCompany.name}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                {selectedCompany.roles} • <strong className="text-orange-600">{selectedCompany.ctc}</strong>
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Exam Sections:
                </h4>
                <div className="mt-2.5 space-y-2">
                  {selectedCompany.testPattern.map((p) => (
                    <div
                      key={p.section}
                      className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-xs"
                    >
                      <span className="font-semibold text-slate-800">{p.section}</span>
                      <span className="text-slate-500 font-medium">{p.time} • {p.questions}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <p className="font-bold flex items-center gap-1.5 text-emerald-800">
                  <ShieldCheck className="h-4 w-4" /> Ready for Practice:
                </p>
                <p className="mt-1 text-[11px] text-emerald-800">
                  Past 3-year solved papers, cognitive drills, pseudocode, and full proctored mocks.
                </p>
              </div>

              <Link
                to="/courses"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:brightness-105"
              >
                Start {selectedCompany.name.split(" ")[0]} Mock Test
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
