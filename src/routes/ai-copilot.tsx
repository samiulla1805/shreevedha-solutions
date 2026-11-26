import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bot, FileText, CheckCircle2, Star, Sparkles, Mic, Play,
  ShieldCheck, AlertCircle, RefreshCw, ArrowRight
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Route = createFileRoute("/ai-copilot")({
  head: () => ({
    meta: [
      { title: "AI Career Copilot & ATS Resume Checker – Shreevedha Solutions" },
      { name: "description", content: "Optimize your resume for applicant tracking systems (ATS) and practice AI-powered video and voice mock interviews." },
    ],
  }),
  component: AICopilotPage,
});

function AICopilotPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [atsResult, setAtsResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [activeInterviewRole, setActiveInterviewRole] = useState("Software Engineer (Fresher)");

  const runAtsScan = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAtsResult({ score: 92, passed: true });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="rounded-full bg-purple-100 border border-purple-200 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-800">
            AI-Powered Career Intelligence
          </span>
          <h1 className="mt-4 font-display text-3xl font-black text-slate-900 md:text-5xl lg:text-6xl">
            AI ATS Resume Review & Mock Interviews
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-base">
            Get your resume passed through corporate ATS filters and simulate real placement interview pressure with real-time speech and technical scoring.
          </p>
        </div>
      </section>

      {/* Main Interactive Lab */}
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: ATS Resume Scanner (6 Cols) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs lg:col-span-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-black text-slate-900">
              Instant ATS Resume Evaluation
            </h2>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Recruiters at TCS, Infosys, and Accenture reject 75% of resumes due to unparsed formatting and missing keywords. Run our AI scan to check your ATS compatibility.
            </p>

            <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <FileText className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-xs font-bold text-slate-700">Uploaded: Candidate_Resume_2026.pdf</p>
              <p className="text-[11px] text-slate-500">File Size: 184 KB • Target: Software Engineer</p>

              <button
                onClick={runAtsScan}
                disabled={analyzing}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-orange-600 transition cursor-pointer"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Analyzing Formatting & Keywords...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" /> Run Instant AI ATS Scan
                  </>
                )}
              </button>
            </div>

            {atsResult && (
              <div className="mt-6 space-y-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-xs text-emerald-900">
                <div className="flex items-center justify-between">
                  <span className="font-bold flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> ATS Compatibility Score:
                  </span>
                  <span className="font-display text-xl font-black text-emerald-700">{atsResult.score}/100</span>
                </div>
                <div className="space-y-1 text-[11px] text-emerald-800">
                  <p>✓ Clean single-column structure parsed with 100% text accuracy.</p>
                  <p>✓ High match for Core Technical Skills: Python, SQL, REST APIs, Git.</p>
                  <p>✓ Quantified impact metrics detected across 3 project descriptions.</p>
                </div>
              </div>
            )}
          </div>

          {/* Right: AI Mock Interview Simulator (6 Cols) */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                <Bot className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-black text-slate-900">
                AI Voice & Video Technical Mock
              </h2>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Experience realistic technical and HR interview rounds powered by conversational AI. Evaluates speech clarity, eye contact telemetry, and technical response accuracy.
              </p>

              {/* Role selector */}
              <div className="mt-6">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Mock Interview Profile:
                </label>
                <div className="mt-2 space-y-2">
                  {[
                    "Software Engineer (Fresher / SDE-1)",
                    "Full Stack Developer (React & Node.js)",
                    "Data Analyst & Python Specialist",
                  ].map((role) => (
                    <button
                      key={role}
                      onClick={() => setActiveInterviewRole(role)}
                      className={`w-full rounded-2xl border p-3 text-left text-xs transition cursor-pointer ${
                        activeInterviewRole === role
                          ? "border-purple-600 bg-purple-50 text-purple-900 font-bold shadow-xs"
                          : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-800 flex items-center gap-2">
                  <Mic className="h-4 w-4 text-purple-600" /> Real-Time AI Metrics Tracked:
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div className="rounded-lg bg-white p-2 border border-slate-200">Confidence & Voice Cadence</div>
                  <div className="rounded-lg bg-white p-2 border border-slate-200">DSA & Complexity Explanations</div>
                  <div className="rounded-lg bg-white p-2 border border-slate-200">Behavioral STAR Framework</div>
                  <div className="rounded-lg bg-white p-2 border border-slate-200">Filler Word & Pause Analysis</div>
                </div>
              </div>
            </div>

            <Link
              to="/courses"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:brightness-105 transition"
            >
              <Play className="h-4 w-4 fill-white" /> Launch AI Mock Session
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
