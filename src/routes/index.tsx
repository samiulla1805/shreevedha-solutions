import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Search, Sparkles, Building2, Terminal, Brain, CheckCircle2, Star,
  ArrowRight, Clock, Award, Users, BookOpen, Code2, ShieldCheck,
  ChevronRight, Play, Laptop, FileText, Bot, Trophy, Flame, User,
  Check, HelpCircle, ExternalLink, Briefcase, GraduationCap, X, Lock,
  ZoomIn, ChevronDown, ChevronLeft, Pause, LayoutGrid
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import {
  TCSLogo, InfosysLogo, AccentureLogo, CognizantLogo, WiproLogo, AmazonLogo
} from "../components/CompanyLogos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shreevedha Solutions India – Enterprise IT & Campus Placement Mastery" },
      { name: "description", content: "Hyderabad's dual-engine tech hub: Enterprise software engineering and campus placement training for TCS, Infosys, Accenture, and Amazon." },
      { property: "og:title", content: "Shreevedha Solutions India – Enterprise IT & Campus Placement Mastery" },
      { property: "og:description", content: "Company hiring sprints, structured DSA roadmap, AI mock interviews, and enterprise tech by Shreevedha Solutions." },
    ],
  }),
  component: BentoGridHomePage,
});

const IMG = "https://i0.wp.com/talentshineindia.com/wp-content/uploads/2025/12/";
// User's custom student photo with background removed:
const HERO_STUDENT = "/hero-student.png?v=2";
const PHOTO_ELEARNING = `${IMG}elearning-e1765464853995.jpg?fit=720%2C480&ssl=1`;
const PHOTO_INTERNSHIP = `${IMG}internship-e1765464109776.jpg?fit=1280%2C853&ssl=1`;
const PHOTO_CRT = `${IMG}crt-e1765464692878.jpg?fit=450%2C300&ssl=1`;
const PHOTO_LAB = `${IMG}2150038861-e1765463926288.jpg?fit=450%2C301&ssl=1`;

// Matching clean home-page theme: NO mismatched blue/yellow/purple colors
const COMPANY_TRACKS = [
  {
    name: "TCS (Prime & Ninja)",
    package: "₹3.6 - ₹9.0 LPA",
    badge: "High Intake",
    tests: "45 Mocks • 12 Past Papers",
    LogoComponent: TCSLogo,
  },
  {
    name: "Accenture (ASE & FSE)",
    package: "₹4.5 - ₹8.5 LPA",
    badge: "2026 Drive Active",
    tests: "38 Mocks • AI Voice Prep",
    LogoComponent: AccentureLogo,
  },
  {
    name: "Infosys (SE & SP)",
    package: "₹3.6 - ₹9.5 LPA",
    badge: "Specialist Roles",
    tests: "40 Mocks • Puzzles & Coding",
    LogoComponent: InfosysLogo,
  },
  {
    name: "Amazon (SDE-1)",
    package: "₹28.0 - ₹44.0 LPA",
    badge: "Product Tier-1",
    tests: "50 Mocks • DSA Masterclass",
    LogoComponent: AmazonLogo,
  },
];

interface GalleryItem {
  id: number;
  img: string;
}

// 27 Real Student Teaching & Classroom Training Photos from WhatsApp
const GALLERY_PHOTOS: GalleryItem[] = Array.from({ length: 27 }, (_, i) => ({
  id: i + 1,
  img: `/gallery/training-${i + 1}.jpg`,
}));

function BentoGridHomePage() {
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<"student" | "college">("student");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [galleryViewMode, setGalleryViewMode] = useState<"dynamic" | "all">("dynamic");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Dynamic auto-advancing slideshow effect (changes photos every 3.2s)
  useEffect(() => {
    if (!isAutoPlaying || galleryViewMode !== "dynamic") return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isAutoPlaying, galleryViewMode]);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  const handleSimulateResume = () => {
    setIsScanning(true);
    setTimeout(() => {
      setResumeScore(92);
      setIsScanning(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
      {/* Shared Navigation Bar with Official Company Logo */}
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />

      {/* Hero Section - Clean background with NO orange blur, previous text gradient restored */}
      <section className="relative overflow-hidden bg-white pt-10 pb-14 md:pt-14 md:pb-18 border-b border-slate-200">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          {/* Left Hero Text */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>HYDERABAD TECH HUB</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600">Enterprise IT & Placements</span>
            </div>

            {/* Headline with previous color restored on Placement Mastery */}
            <h1 className="mt-4 font-display text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Where Live Enterprise Code Powers{" "}
              <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                Placement Mastery.
              </span>
            </h1>

            {/* Shortened concise text */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
              Developing corporate enterprise software while preparing students with company-specific recruitment tracks, structured DSA roadmaps, and verified internships.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                to="/companies"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-orange-500/20 transition hover:brightness-105 active:scale-95"
              >
                <span>Company Recruitment Tracks</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/enterprise"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:bg-slate-50"
              >
                <span>Enterprise IT & MoUs</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-slate-200 pt-6 lg:justify-start">
              <div>
                <p className="font-display text-xl font-black text-slate-900">15,000+</p>
                <p className="text-[11px] font-semibold text-slate-500">Students Placed</p>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <p className="font-display text-xl font-black text-orange-600">50+</p>
                <p className="text-[11px] font-semibold text-slate-500">Partner Colleges</p>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div>
                <p className="font-display text-xl font-black text-emerald-600">₹28 LPA</p>
                <p className="text-[11px] font-semibold text-slate-500">Highest Package</p>
              </div>
            </div>
          </div>

          {/* Right Hero Student Standing Container with User's Uploaded Student Image */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="relative mx-auto w-72 md:w-80">
              <div className="absolute inset-x-0 bottom-0 top-14 rounded-t-full bg-slate-50 border-2 border-slate-200 shadow-sm" />

              {/* User's Uploaded Student Image (Background Removed) */}
              <img
                src={HERO_STUDENT}
                alt="Student placed through Shreevedha Solutions"
                className="relative z-10 w-full drop-shadow-md"
              />

              {/* Clean bottom badge near rating */}
              <div className="absolute -right-4 bottom-6 z-20 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-md">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Star className="h-4.5 w-4.5 fill-orange-500 text-orange-500" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-[11px] font-bold text-slate-900">4.9/5 Certified Rating</p>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.2 text-[9px] font-extrabold text-emerald-800">
                      ₹8.5L Accenture
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium">15,000+ Alumni Across Top Tech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter Marquee with Real Company Logos */}
      <section className="border-b border-slate-200 bg-slate-50/60 py-6">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Students Placed in Leading Tech Enterprises
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-8 md:gap-14">
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <TCSLogo className="h-6 w-auto" />
            </div>
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <InfosysLogo className="h-6 w-auto" />
            </div>
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <AccentureLogo className="h-6 w-auto" />
            </div>
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <CognizantLogo className="h-6 w-auto" />
            </div>
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <WiproLogo className="h-6 w-auto" />
            </div>
            <div className="flex items-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
              <AmazonLogo className="h-6 w-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* MASTER BENTO GRID (TEMPLATE TWO) in Clean Light Theme - Speed Drill Removed */}
      <section id="bento" className="py-14 md:py-20 bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
              Framework
            </span>
            <h2 className="mt-2 font-display text-2xl font-black text-slate-900 md:text-4xl">
              Academic Potential Meets Enterprise Standards
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500 md:text-sm">
              Recruiter-grade practice, structured algorithms, and production software craft.
            </p>
          </div>

          {/* THE BENTO GRID */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* BENTO CARD 1: Company Placement Hub (8 Cols) - Clean Match with Home Page */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 md:col-span-8 shadow-xs hover:shadow-sm transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                    Recruiter Intelligence
                  </span>
                  <h3 className="mt-2 font-display text-xl font-black text-slate-900">
                    Company-Specific Recruitment Sprints
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Past papers, exact hiring exam syllabi, and timed full-length mocks.
                  </p>
                </div>
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:underline"
                >
                  View All Companies <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              {/* 4 Company Mini Cards - Matching Home Page Clean White Theme */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_TRACKS.map((c) => {
                  const Logo = c.LogoComponent;
                  return (
                    <div
                      key={c.name}
                      className="rounded-2xl border border-slate-200 bg-white p-4.5 transition hover:border-orange-300 hover:shadow-xs shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="h-6 flex items-center">
                          <Logo className="h-5 w-auto" />
                        </div>
                        <span className="font-display text-xs font-extrabold text-slate-900">{c.package}</span>
                      </div>
                      <h4 className="mt-3 font-display text-sm font-bold text-slate-900">{c.name}</h4>
                      <p className="mt-1 text-[11px] text-slate-500">{c.tests}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          {c.badge}
                        </span>
                        <Link
                          to="/companies"
                          className="text-[11px] font-bold text-orange-600 hover:underline"
                        >
                          Start Mock →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BENTO CARD 2: Real Photo Card - Blended Learning (4 Cols) */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 md:col-span-4 group shadow-xs min-h-[260px]">
              <img
                src={PHOTO_ELEARNING}
                alt="Students learning in classroom"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="inline-block w-fit rounded-full bg-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Blended Learning
                </span>
                <h4 className="mt-2 font-display text-base font-bold leading-snug">
                  Interactive Offline + Online Placement Training
                </h4>
                <p className="mt-1 text-xs text-slate-300">
                  Simulated company drives and live aptitude bootcamps.
                </p>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:underline"
                >
                  <Play className="h-3.5 w-3.5 fill-orange-400" /> Watch Tour
                </a>
              </div>
            </div>

            {/* BENTO CARD 3: Interactive DSA Sheet & Roadmap (7 Cols) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 md:col-span-7 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                    Algorithms
                  </span>
                  <h3 className="mt-2 font-display text-xl font-black text-slate-900">
                    Structured 450+ Problem Roadmap
                  </h3>
                  <p className="text-xs text-slate-500">
                    Step-by-step ladder with recruiter frequency tags.
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-mono font-bold text-slate-800">
                  68% Solved
                </span>
              </div>

              {/* Step progression */}
              <div className="mt-5 space-y-2">
                {[
                  { title: "01. Logic Building & Math Foundations", tag: "100% Solved", color: "text-emerald-700", bg: "bg-emerald-50 border border-emerald-200" },
                  { title: "02. Arrays, Two Pointers & Sliding Window", tag: "In Progress (32/45)", color: "text-orange-700", bg: "bg-orange-50 border border-orange-200" },
                  { title: "03. Binary Search & Recursion Ladder", tag: "Next Up (35 Problems)", color: "text-slate-600", bg: "bg-slate-50 border border-slate-200" },
                  { title: "04. Trees, BST & Dynamic Programming", tag: "Upcoming (130 Problems)", color: "text-slate-600", bg: "bg-slate-50 border border-slate-200" },
                ].map((s) => (
                  <div key={s.title} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs">
                    <span className="font-semibold text-slate-800">{s.title}</span>
                    <span className={`rounded-lg px-2.5 py-0.5 text-[10px] font-bold ${s.color} ${s.bg}`}>
                      {s.tag}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/dsa"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase text-orange-600 hover:underline"
              >
                Open Full DSA Sheet <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* BENTO CARD 4: AI Career Copilot & ATS Resume Scanner (5 Cols) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 md:col-span-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  AI Career Copilot
                </span>
                <h3 className="mt-2 font-display text-xl font-black text-slate-900">
                  ATS Resume & Mock Simulator
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Check your resume compatibility before applying.
                </p>

                <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
                  <p className="text-xs text-slate-600">
                    Sample: <span className="text-slate-900 font-bold">Candidate_Resume.pdf</span>
                  </p>
                  <button
                    onClick={handleSimulateResume}
                    disabled={isScanning}
                    className="mt-2.5 rounded-full bg-orange-500 px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-orange-600 transition cursor-pointer"
                  >
                    {isScanning ? "Scanning..." : "Run AI Resume Scan"}
                  </button>
                </div>

                {resumeScore && (
                  <div className="mt-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900">
                    <div className="flex items-center justify-between font-bold">
                      <span>ATS Match:</span>
                      <span className="text-sm text-emerald-700 font-extrabold">{resumeScore}/100</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-emerald-800">
                      Matches TCS & Accenture criteria with clear single-column formatting.
                    </p>
                  </div>
                )}
              </div>

              <Link
                to="/ai-copilot"
                className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3 text-xs font-bold uppercase text-white hover:bg-slate-800"
              >
                <Bot className="h-4 w-4" /> Practice AI Video Mock
              </Link>
            </div>

            {/* BENTO CARD 5: Real Photo Card - Labs & Coding Cohorts (6 Cols - Expanded) */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 md:col-span-6 group min-h-[260px] shadow-xs">
              <img
                src={PHOTO_LAB}
                alt="Students coding in technical lab"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="rounded-full bg-emerald-600 w-fit px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  Hands-on Labs
                </span>
                <h4 className="mt-2 font-display text-base font-bold">
                  Python, Full Stack & IoT Capstone Projects
                </h4>
                <p className="text-xs text-slate-300">
                  Building industry capstone software to prove real technical competencies to recruiters.
                </p>
              </div>
            </div>

            {/* BENTO CARD 6: Real Photo Card - College MoUs & CRT Drives (6 Cols - Expanded) */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 md:col-span-6 group min-h-[260px] shadow-xs">
              <img
                src={PHOTO_CRT}
                alt="College campus training hall"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="rounded-full bg-blue-600 w-fit px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  MoU Collaborations
                </span>
                <h4 className="mt-2 font-display text-base font-bold">
                  50+ College MoUs Signed Across Telangana & AP
                </h4>
                <p className="text-xs text-slate-300">
                  On-campus placement training and Faculty Development Programs across engineering institutions.
                </p>
              </div>
            </div>

            {/* BENTO CARD 7: Enterprise IT Software Division (12 Cols Full Width) */}
            <div className="rounded-3xl border border-blue-950/20 bg-gradient-to-r from-[#0a192f] via-[#0f284d] to-[#0a192f] p-8 md:p-9 md:col-span-12 text-white shadow-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div>
                  <span className="rounded-full bg-orange-500/20 border border-orange-400/30 px-3 py-1 text-xs font-bold text-orange-400">
                    B2B Technology Services
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-black text-white">
                    Shreevedha Solutions Enterprise Software Division
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 max-w-xl leading-relaxed">
                    Headquartered in Hyderabad: Web development, mobile apps, enterprise cloud, IoT, and SAP/ServiceNow integration.
                  </p>
                </div>
                <Link
                  to="/enterprise"
                  className="rounded-full bg-white px-7 py-3 text-xs font-bold uppercase tracking-wider text-slate-900 transition hover:bg-slate-100 shadow-md shrink-0"
                >
                  Consultation
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 text-center text-xs">
                {["Web Applications", "Mobile iOS/Android", "Enterprise Cloud", "ERP & ServiceNow", "Industrial IoT", "AI & ML Solutions"].map((s) => (
                  <div key={s} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 font-semibold backdrop-blur-sm">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT TRAINING & CLASSROOM PHOTO GALLERY SECTION - DYNAMIC SLIDESHOW & ALL VIEW */}
      <section id="gallery" className="py-16 md:py-24 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="rounded-full bg-orange-100 border border-orange-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-600">
              Campus Moments ({GALLERY_PHOTOS.length} Photos)
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-black text-slate-900 md:text-4xl">
              Student Training & Classroom Gallery
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-xs text-slate-500 md:text-sm">
              Authentic classroom teaching sessions, hands-on computer labs, and campus placement drives conducted by Shreevedha Solutions.
            </p>

            {/* View Mode Toggle: Dynamic Slideshow vs All (Categories removed per request) */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 p-1 shadow-xs">
              <button
                onClick={() => setGalleryViewMode("dynamic")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition cursor-pointer ${
                  galleryViewMode === "dynamic"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                <span>Dynamic Slideshow</span>
                {galleryViewMode === "dynamic" && isAutoPlaying && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                )}
              </button>

              <button
                onClick={() => setGalleryViewMode("all")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition cursor-pointer ${
                  galleryViewMode === "all"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>All ({GALLERY_PHOTOS.length} Photos)</span>
              </button>
            </div>
          </div>

          {/* DYNAMIC AUTO-CHANGING SHOWCASE */}
          {galleryViewMode === "dynamic" ? (
            <div className="mt-10">
              <div className="relative">
                {/* 3 Dynamic Changing Photos visible simultaneously */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {[0, 1, 2].map((offset) => {
                    const idx = (currentSlideIndex + offset) % GALLERY_PHOTOS.length;
                    const item = GALLERY_PHOTOS[idx];
                    return (
                      <div
                        key={`${item.id}-${idx}`}
                        onClick={() => setActivePhotoIndex(idx)}
                        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm cursor-pointer hover:shadow-lg transition duration-500"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                          <img
                            src={item.img}
                            alt="Classroom Training Session"
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                        </div>

                        {/* Minimal subtle hover zoom icon only, zero text */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300 flex items-center justify-center pointer-events-none">
                          <div className="opacity-0 group-hover:opacity-100 transition duration-300 h-11 w-11 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg">
                            <ZoomIn className="h-5 w-5" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Slideshow Controls Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/90 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevSlide}
                      aria-label="Previous Photo"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-100 hover:border-slate-300 transition cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                      aria-label={isAutoPlaying ? "Pause Slideshow" : "Play Slideshow"}
                      className="flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-100 hover:border-slate-300 transition cursor-pointer"
                    >
                      {isAutoPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5 text-orange-500" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500" />
                          <span>Auto Play</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleNextSlide}
                      aria-label="Next Photo"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-100 hover:border-slate-300 transition cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Slide Indicators / Counter & All Button */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-600">
                      Photo {currentSlideIndex + 1} to {((currentSlideIndex + 2) % GALLERY_PHOTOS.length) + 1} of {GALLERY_PHOTOS.length}
                    </span>
                    <button
                      onClick={() => setGalleryViewMode("all")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-orange-700 transition cursor-pointer"
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span>View All ({GALLERY_PHOTOS.length})</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ALL PHOTOS GRID VIEW (Zero text overlays, pure photos only) */
            <div className="mt-10">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Showing all {GALLERY_PHOTOS.length} training photos
                </p>
                <button
                  onClick={() => setGalleryViewMode("dynamic")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:underline cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Switch to Dynamic Slideshow</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_PHOTOS.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => setActivePhotoIndex(idx)}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs cursor-pointer hover:shadow-md transition duration-300"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.img}
                        alt="Classroom Training Session"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Minimal subtle hover zoom icon only, zero text */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300 flex items-center justify-center pointer-events-none">
                      <div className="opacity-0 group-hover:opacity-100 transition duration-300 h-11 w-11 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg">
                        <ZoomIn className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Verified Student Testimonials */}
      <section className="border-t border-slate-200 bg-[#f8fafc] py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Alumni Feedback</span>
            <h2 className="mt-1.5 font-display text-2xl font-black text-slate-900 md:text-3xl">
              Student Experiences
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <figure className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <blockquote className="text-xs leading-relaxed text-slate-700">
                "The hands-on projects, company-specific mock tests, and personalized feedback gave me the confidence to clear technical rounds."
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3.5">
                {/* Empty circular profile photo as requested */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-400 shadow-xs">
                  <User className="h-5 w-5 opacity-40" />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-900 text-sm">SAMIULLA</p>
                  <p className="text-xs font-semibold text-orange-600">2nd Year BE • Technical Training Cohort</p>
                </div>
              </figcaption>
            </figure>

            <figure className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <blockquote className="text-xs leading-relaxed text-slate-700">
                "The training, practice tests, and coding ladder helped me improve my problem-solving speed and achieve my dream placement."
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3.5">
                {/* Empty circular profile photo as requested */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-400 shadow-xs">
                  <User className="h-5 w-5 opacity-40" />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-900 text-sm">MOHAMMED ZAHID</p>
                  <p className="text-xs font-semibold text-orange-600">2nd Year BE • Campus Placement Track</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Leadership Profile: OBUL REDDY (CEO, Founder) with Empty Profile Avatar */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-7 md:p-8 shadow-xs flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            {/* Empty profile of the CEO as requested */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-slate-400 shadow-sm">
              <User className="h-8 w-8 opacity-40" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">Leadership</span>
              <h3 className="mt-0.5 font-display text-xl font-black text-slate-900">OBUL REDDY</h3>
              <p className="text-xs font-semibold text-slate-500">CEO, Founder • Shreevedha Solutions India Private Limited</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Guiding Shreevedha's enterprise software development and university placement partnerships across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Unified Footer */}
      <Footer />

      {/* Clean Lightbox Photo Modal with Next/Prev and zero text */}
      {activePhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md cursor-pointer"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-black text-white shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Counter and Close */}
            <div className="w-full flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent absolute top-0 inset-x-0 z-20">
              <span className="text-xs font-semibold text-white/80 bg-black/50 px-3 py-1 rounded-full backdrop-blur-xs">
                Photo {activePhotoIndex + 1} of {GALLERY_PHOTOS.length}
              </span>
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="rounded-full bg-black/70 p-2 text-white hover:bg-black cursor-pointer shadow-md transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Prev / Next Floating Arrows */}
            <button
              onClick={() => setActivePhotoIndex((prev) => (prev! - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black hover:scale-105 transition cursor-pointer shadow-lg backdrop-blur-xs"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={() => setActivePhotoIndex((prev) => (prev! + 1) % GALLERY_PHOTOS.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black hover:scale-105 transition cursor-pointer shadow-lg backdrop-blur-xs"
              aria-label="Next Photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Photo */}
            <div className="max-h-[85vh] w-full overflow-hidden flex items-center justify-center bg-black p-2 pt-12 pb-6">
              <img
                src={GALLERY_PHOTOS[activePhotoIndex].img}
                alt="Classroom Training Full Photo"
                className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* Interactive Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                Welcome to Shreevedha Portal
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Sign in to access your modules, tests, and certificates.
              </p>
            </div>

            {/* Role Tabs */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
              <button
                onClick={() => setLoginRole("student")}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  loginRole === "student"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Student Login
              </button>
              <button
                onClick={() => setLoginRole("college")}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  loginRole === "college"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                College Partner
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Logged in as ${loginRole}! Welcome to Shreevedha Solutions.`);
                setIsLoginModalOpen(false);
              }}
              className="mt-5 space-y-3.5"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {loginRole === "student" ? "College Roll Number / Email" : "Institutional Email ID"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={loginRole === "student" ? "e.g. 21BE045 or student@domain.com" : "e.g. principal@college.ac.in"}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <label className="flex items-center gap-1.5 text-slate-600">
                  <input type="checkbox" className="rounded border-slate-300 text-orange-600" />
                  Remember me
                </label>
                <a href="#forgot" className="font-semibold text-orange-600 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:brightness-105 active:scale-95 transition"
              >
                Sign In to Dashboard
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
